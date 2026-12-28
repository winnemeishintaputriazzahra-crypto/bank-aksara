import { formatIDR } from '../utils/currency.js';
import { openLoanForm } from './credit.js';

const CREDIT_PRODUCTS_CONFIG = {
  'kredit-konsumtif': {
    id: 'kredit-konsumtif',
    name: 'KTA Aksara Flexi',
    rateType: 'flat',
    monthlyFlatRate: 0.88,
    annualDisplay: '0,88% flat / bln (10,56% p.a.)',
    minPlafon: 3000000,
    maxPlafon: 100000000,
    defaultPlafon: 25000000,
    adminFeeRate: 0.015,
    adminFeeLabel: '1,5% dari plafon',
    tenors: [6, 12, 18, 24, 36]
  },
  'kredit-umkm': {
    id: 'kredit-umkm',
    name: 'Aksara Modal Usaha UMKM',
    rateType: 'effective',
    annualEffectiveRate: 6.0,
    annualDisplay: '6,00% efektif / tahun',
    minPlafon: 10000000,
    maxPlafon: 500000000,
    defaultPlafon: 100000000,
    adminFeeRate: 0,
    adminFeeLabel: 'Bebas biaya provisi',
    tenors: [12, 18, 24, 36, 48, 60]
  }
};

/**
 * Menghitung estimasi angsuran kredit (Flat untuk KTA, Anuitas/Efektif untuk UMKM).
 * @param {'kredit-konsumtif'|'kredit-umkm'} productId
 * @param {number} principal
 * @param {number} tenorMonths
 */
export function calculateCreditInstallment(productId, principal, tenorMonths) {
  const cfg = CREDIT_PRODUCTS_CONFIG[productId] || CREDIT_PRODUCTS_CONFIG['kredit-konsumtif'];

  if (principal <= 0 || tenorMonths <= 0) {
    return {
      monthlyInstallment: 0,
      monthlyPrincipal: 0,
      monthlyInterest: 0,
      totalInterest: 0,
      totalPayment: 0,
      adminFee: 0
    };
  }

  let monthlyInstallment = 0;
  let totalPayment = 0;
  let totalInterest = 0;
  let monthlyPrincipal = principal / tenorMonths;
  let monthlyInterest = 0;

  if (cfg.rateType === 'flat') {
    monthlyInterest = principal * (cfg.monthlyFlatRate / 100);
    monthlyInstallment = monthlyPrincipal + monthlyInterest;
    totalInterest = monthlyInterest * tenorMonths;
    totalPayment = principal + totalInterest;
  } else {
    const r = cfg.annualEffectiveRate / 100 / 12;
    const factor = Math.pow(1 + r, tenorMonths);
    monthlyInstallment = (principal * (r * factor)) / (factor - 1);
    totalPayment = monthlyInstallment * tenorMonths;
    totalInterest = totalPayment - principal;
    monthlyInterest = totalInterest / tenorMonths;
  }

  const adminFee = principal * cfg.adminFeeRate;

  return {
    monthlyInstallment,
    monthlyPrincipal,
    monthlyInterest,
    totalInterest,
    totalPayment,
    adminFee
  };
}

/**
 * Menginisialisasi Kalkulator Angsuran Kredit pada halaman Produk Kredit.
 */
export function initCreditCalculator() {
  const productSelect = document.getElementById('calc-credit-product');
  const amountInput = document.getElementById('calc-credit-amount');
  const tenorSelect = document.getElementById('calc-credit-tenor');
  const rateInput = document.getElementById('calc-credit-rate');
  const errorEl = document.getElementById('calc-credit-error');
  const rangeHintEl = document.getElementById('calc-credit-range-hint');
  const applyBtn = document.getElementById('btn-apply-calc-credit');

  if (!productSelect || !amountInput || !tenorSelect || !rateInput) return;

  const populateTenors = (cfg, preferredTenor) => {
    tenorSelect.innerHTML = cfg.tenors
      .map((t) => `<option value="${t}" ${t === preferredTenor ? 'selected' : ''}>${t} Bulan</option>`)
      .join('');
  };

  const updateCalculation = () => {
    const productId = productSelect.value;
    const cfg = CREDIT_PRODUCTS_CONFIG[productId] || CREDIT_PRODUCTS_CONFIG['kredit-konsumtif'];
    const rawAmount = parseFloat(amountInput.value);
    const tenorMonths = parseInt(tenorSelect.value, 10) || cfg.tenors[1] || 12;

    rateInput.value = cfg.annualDisplay;
    amountInput.min = String(cfg.minPlafon);
    amountInput.max = String(cfg.maxPlafon);

    if (rangeHintEl) {
      rangeHintEl.textContent = `Plafon: ${formatIDR(cfg.minPlafon)} s.d ${formatIDR(cfg.maxPlafon)}`;
    }

    const isInvalid = Number.isNaN(rawAmount) || rawAmount < cfg.minPlafon || rawAmount > cfg.maxPlafon;
    if (errorEl) {
      errorEl.textContent = `Nominal plafon ${cfg.name} harus antara ${formatIDR(cfg.minPlafon)} hingga ${formatIDR(cfg.maxPlafon)}.`;
      errorEl.classList.toggle('hidden', !isInvalid);
    }

    const effectivePrincipal = isInvalid ? 0 : rawAmount;
    const res = calculateCreditInstallment(productId, effectivePrincipal, tenorMonths);

    document.getElementById('calc-credit-res-badge').textContent = `${cfg.name} • ${tenorMonths} Bln`;
    document.getElementById('calc-credit-res-monthly').textContent = formatIDR(Math.round(res.monthlyInstallment));
    document.getElementById('calc-credit-res-principal').textContent = formatIDR(effectivePrincipal);
    document.getElementById('calc-credit-res-rate').textContent = cfg.annualDisplay;
    document.getElementById('calc-credit-res-admin').textContent =
      res.adminFee > 0 ? `${formatIDR(Math.round(res.adminFee))} (${cfg.adminFeeLabel})` : cfg.adminFeeLabel;
    document.getElementById('calc-credit-res-interest').textContent = formatIDR(Math.round(res.totalInterest));
    document.getElementById('calc-credit-res-total').textContent = formatIDR(Math.round(res.totalPayment));
  };

  productSelect.addEventListener('change', () => {
    const cfg = CREDIT_PRODUCTS_CONFIG[productSelect.value] || CREDIT_PRODUCTS_CONFIG['kredit-konsumtif'];
    amountInput.value = String(cfg.defaultPlafon);
    populateTenors(cfg, cfg.tenors.includes(12) ? 12 : cfg.tenors[0]);
    updateCalculation();
  });

  amountInput.addEventListener('input', updateCalculation);
  tenorSelect.addEventListener('change', updateCalculation);

  document.querySelectorAll('[data-credit-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      amountInput.value = btn.getAttribute('data-credit-preset');
      updateCalculation();
    });
  });

  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      const productId = productSelect.value;
      const cfg = CREDIT_PRODUCTS_CONFIG[productId] || CREDIT_PRODUCTS_CONFIG['kredit-konsumtif'];
      openLoanForm(productId);

      const loanAmountInput = document.getElementById('loan-amount-input');
      const loanTenorSelect = document.getElementById('loan-tenor-select');
      const val = parseFloat(amountInput.value);
      if (loanAmountInput) {
        loanAmountInput.value = !Number.isNaN(val) && val >= cfg.minPlafon ? val : cfg.defaultPlafon;
      }
      if (loanTenorSelect && [...loanTenorSelect.options].some((o) => o.value === tenorSelect.value)) {
        loanTenorSelect.value = tenorSelect.value;
      }
    });
  }

  populateTenors(CREDIT_PRODUCTS_CONFIG['kredit-konsumtif'], 12);
  updateCalculation();
}
