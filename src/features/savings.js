import { bindProductAccordions, createSavingsProductCard } from '../components/product-card.js';
import { formatIDR } from '../utils/currency.js';
import { formatTransactionDate, isValidAmount } from '../utils/validation.js';
import { ensureAccountExists } from './authentication.js';
import { closeModal, showToast } from './navigation.js';

/**
 * Merender katalog produk simpanan beserta accordion persyaratan masing-masing produk.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 */
export function renderSavingsProducts(app) {
  const container = document.getElementById('simpanan-products-grid');
  if (!container) return;

  const products = app.state.fundingProducts || [];
  container.innerHTML = products.map((prod) => createSavingsProductCard(prod)).join('');
  bindProductAccordions(container);
}

/**
 * Menangani pengiriman formulir pembukaan Giro Bisnis.
 * @param {SubmitEvent} e
 */
export function handleOpenGiroSubmit(e) {
  e.preventDefault();
  const company = document.getElementById('giro-reg-company').value.trim();
  const nib = document.getElementById('giro-reg-nib').value.trim();

  if (!company || !nib) {
    showToast('Harap lengkapi nama badan usaha dan nomor NIB!', 'error');
    return;
  }

  closeModal('modal-buka-giro');
  showToast(
    `Pengajuan Giro Bisnis untuk ${company} telah diterima dan dicatat.`,
    'success'
  );
}

/**
 * Menangani penempatan Deposito Aksara Maxima dari saldo rekening.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 * @param {SubmitEvent} e
 */
export function handleOpenDepositoSubmit(app, e) {
  e.preventDefault();
  if (!ensureAccountExists(app)) return;

  const amount = parseFloat(document.getElementById('depo-reg-amount').value);
  const tenor = document.getElementById('depo-reg-tenor').value;
  const rollover = document.getElementById('depo-reg-rollover')?.value || 'ARO Pokok';

  if (!isValidAmount(amount, 1000000)) {
    showToast('Penempatan deposito minimal Rp 1.000.000.', 'error');
    return;
  }

  if (app.state.currentUser.balance < amount) {
    showToast('Saldo rekening Anda tidak mencukupi untuk membuka Deposito ini.', 'error');
    return;
  }

  app.state.currentUser.balance -= amount;
  const now = new Date();
  const formattedDate = formatTransactionDate(now);

  app.state.transactions.unshift({
    id: `DEP-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`,
    date: formattedDate,
    type: 'DEBET',
    category: 'Deposito',
    title: `Pembukaan Deposito Aksara Maxima ${tenor} Bulan`,
    account: `Bilyet Digital Deposito No. DEP-${Math.floor(100000 + Math.random() * 900000)}`,
    amount,
    fee: 0,
    total: amount,
    status: 'Berhasil',
    notes: `Penempatan deposito berjangka ${tenor} bulan (${rollover}) dialokasikan`
  });

  app.saveState();
  closeModal('modal-buka-deposito');
  showToast(`Penempatan Deposito sebesar ${formatIDR(amount)} berhasil dialokasikan!`, 'success');
}
