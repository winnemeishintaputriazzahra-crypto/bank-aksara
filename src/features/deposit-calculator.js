import { INITIAL_BANK_DATA } from '../data/bank-data.js';
import { formatIDR, formatPercent } from '../utils/currency.js';
import { openModal } from './navigation.js';

const MIN_DEPOSIT = 1000000;

/**
 * Mengambil opsi tenor deposito dari data produk resmi di bank-data.js.
 * @returns {Array<{tenor: number, rate: number, label: string}>}
 */
function getDepositTenorOptions() {
  const depositProduct = INITIAL_BANK_DATA.fundingProducts.find((p) => p.id === 'deposito');
  return depositProduct?.tenorOptions || [
    { tenor: 1, rate: 5.25, label: '1 Bulan' },
    { tenor: 3, rate: 5.75, label: '3 Bulan' },
    { tenor: 6, rate: 6.25, label: '6 Bulan' },
    { tenor: 12, rate: 6.75, label: '12 Bulan' },
    { tenor: 24, rate: 6.50, label: '24 Bulan' }
  ];
}

/**
 * Menghitung simulasi bunga deposito sesuai rumus resmi proyek.
 * @param {number} principal
 * @param {number} tenorMonths
 * @param {number} annualRate
 * @param {number} taxPercent
 */
export function calculateDepositYield(principal, tenorMonths, annualRate, taxPercent) {
  const days = tenorMonths * 30;
  const grossInterest = principal * (annualRate / 100) * (days / 365);
  const taxAmount = grossInterest * (taxPercent / 100);
  const netInterest = grossInterest - taxAmount;
  const totalPayout = principal + netInterest;

  return {
    principal,
    tenorMonths,
    days,
    annualRate,
    taxPercent,
    grossInterest,
    taxAmount,
    netInterest,
    totalPayout
  };
}

/**
 * Menginisialisasi Kalkulator Bunga Deposito pada halaman Produk Simpanan.
 */
export function initDepositCalculator() {
  const amountInput = document.getElementById('calc-depo-amount');
  const tenorSelect = document.getElementById('calc-depo-tenor');
  const rateInput = document.getElementById('calc-depo-rate');
  const taxInput = document.getElementById('calc-depo-tax');
  const rolloverSelect = document.getElementById('calc-depo-rollover');
  const errorEl = document.getElementById('calc-depo-error');
  const applyBtn = document.getElementById('btn-apply-calc-deposito');

  if (!amountInput || !tenorSelect || !rateInput || !taxInput) return;

  const tenorOptions = getDepositTenorOptions();

  const updateCalculation = () => {
    const rawAmount = parseFloat(amountInput.value);
    const tenorMonths = parseInt(tenorSelect.value, 10) || 12;
    const rawTax = parseFloat(taxInput.value);
    const taxPercent = Number.isNaN(rawTax) ? 20 : Math.min(100, Math.max(0, rawTax));

    const matchedTenor = tenorOptions.find((t) => t.tenor === tenorMonths) || tenorOptions[3];
    const annualRate = matchedTenor.rate;

    rateInput.value = `${formatPercent(annualRate)} / tahun`;

    const isBelowMin = Number.isNaN(rawAmount) || rawAmount < MIN_DEPOSIT;
    if (errorEl) {
      errorEl.classList.toggle('hidden', !isBelowMin);
    }

    const effectivePrincipal = isBelowMin ? 0 : rawAmount;
    const result = calculateDepositYield(effectivePrincipal, tenorMonths, annualRate, taxPercent);

    document.getElementById('calc-res-tenor-badge').textContent = `${matchedTenor.label} (${result.days} Hari)`;
    document.getElementById('calc-res-principal').textContent = formatIDR(result.principal);
    document.getElementById('calc-res-tenor').textContent = matchedTenor.label;
    document.getElementById('calc-res-rate').textContent = `${formatPercent(result.annualRate)} p.a.`;
    document.getElementById('calc-res-gross').textContent = formatIDR(Math.round(result.grossInterest));
    document.getElementById('calc-res-tax-pct').textContent = String(taxPercent);
    document.getElementById('calc-res-tax').textContent = `- ${formatIDR(Math.round(result.taxAmount))}`;
    document.getElementById('calc-res-net').textContent = formatIDR(Math.round(result.netInterest));
    document.getElementById('calc-res-total').textContent = formatIDR(Math.round(result.totalPayout));

    const rolloverResEl = document.getElementById('calc-res-rollover');
    if (rolloverResEl && rolloverSelect) {
      rolloverResEl.textContent = rolloverSelect.value;
    }
  };

  amountInput.addEventListener('input', updateCalculation);
  tenorSelect.addEventListener('change', updateCalculation);
  taxInput.addEventListener('input', updateCalculation);
  if (rolloverSelect) {
    rolloverSelect.addEventListener('change', updateCalculation);
  }

  document.querySelectorAll('[data-calc-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      amountInput.value = btn.getAttribute('data-calc-preset');
      updateCalculation();
    });
  });

  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      const modalAmount = document.getElementById('depo-reg-amount');
      const modalTenor = document.getElementById('depo-reg-tenor');
      const modalRollover = document.getElementById('depo-reg-rollover');
      const val = parseFloat(amountInput.value);
      if (modalAmount) modalAmount.value = !Number.isNaN(val) && val >= MIN_DEPOSIT ? val : MIN_DEPOSIT;
      if (modalTenor) modalTenor.value = tenorSelect.value;
      if (modalRollover && rolloverSelect) modalRollover.value = rolloverSelect.value;
      openModal('modal-buka-deposito');
    });
  }

  updateCalculation();
}
