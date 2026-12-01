import { formatIDR } from '../utils/currency.js';
import { formatTransactionDate, isValidAmount } from '../utils/validation.js';
import { ensureAccountExists } from './authentication.js';
import { closeModal, openModal, showToast } from './navigation.js';
import { openPinModal, showReceiptModal } from './transactions.js';

/**
 * Membuka QRIS Hub pada mode Terima Pembayaran.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 */
export function openQRISHub(app) {
  if (!ensureAccountExists(app)) return;
  switchQRISMode('receive');
  openModal('modal-qris-hub');
}

/**
 * Berpindah tab mode QRIS (Terima vs Bayar).
 * @param {'receive'|'pay'} mode
 */
export function switchQRISMode(mode) {
  const tabReceive = document.getElementById('qris-tab-receive');
  const tabPay = document.getElementById('qris-tab-pay');
  const paneReceive = document.getElementById('qris-pane-receive');
  const panePay = document.getElementById('qris-pane-pay');

  if (mode === 'receive') {
    if (tabReceive) {
      tabReceive.className = 'w-1/2 py-2.5 rounded-xl font-bold text-xs bg-[#202B78] text-white shadow transition cursor-pointer';
    }
    if (tabPay) {
      tabPay.className = 'w-1/2 py-2.5 rounded-xl font-bold text-xs text-slate-600 hover:bg-[#DCD5FF]/50 transition cursor-pointer';
    }
    if (paneReceive) paneReceive.classList.remove('hidden');
    if (panePay) panePay.classList.add('hidden');
  } else {
    if (tabPay) {
      tabPay.className = 'w-1/2 py-2.5 rounded-xl font-bold text-xs bg-[#202B78] text-white shadow transition cursor-pointer';
    }
    if (tabReceive) {
      tabReceive.className = 'w-1/2 py-2.5 rounded-xl font-bold text-xs text-slate-600 hover:bg-[#DCD5FF]/50 transition cursor-pointer';
    }
    if (panePay) panePay.classList.remove('hidden');
    if (paneReceive) paneReceive.classList.add('hidden');
  }
}

/**
 * Simulasi pembeli memindai QRIS dan mengirim pembayaran ke saldo nasabah.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 */
export function handleSimulateBuyerPayment(app) {
  if (!app.state.currentUser) return;

  const nominalInput = document.getElementById('qris-receive-amount');
  const amount = parseFloat(nominalInput?.value) || 50000;
  const buyerName = document.getElementById('qris-buyer-name')?.value.trim() || 'Pembeli QRIS (Customer)';

  if (!isValidAmount(amount, 1)) {
    showToast('Masukkan nominal penerimaan QRIS yang valid!', 'error');
    return;
  }

  app.state.currentUser.balance += amount;

  const now = new Date();
  const formattedDate = formatTransactionDate(now);
  const txId = `QRIS-IN-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

  const newRecord = {
    id: txId,
    date: formattedDate,
    type: 'KREDIT',
    category: 'QRIS',
    title: `Penerimaan QRIS dari ${buyerName}`,
    account: `Aksara Pay QRIS ID10200889912 - ${app.state.currentUser.fullName}`,
    amount,
    fee: 0,
    total: amount,
    status: 'Berhasil',
    notes: `Pembayaran QRIS berhasil diterima dari ${buyerName}`
  };

  app.state.transactions.unshift(newRecord);
  app.saveState();

  closeModal('modal-qris-hub');
  showToast(
    `Sukses! Pembeli telah membayar ${formatIDR(amount)} melalui QRIS. Saldo simulasi Anda bertambah!`,
    'success'
  );
  showReceiptModal(app, newRecord);
}

/**
 * Menangani pembayaran QRIS ke merchant.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 * @param {SubmitEvent} e
 */
export function handleQRISPaySubmit(app, e) {
  e.preventDefault();
  if (!ensureAccountExists(app)) return;

  const merchant = document.getElementById('qris-merchant-select').value;
  const amount = parseFloat(document.getElementById('qris-pay-amount').value);
  const tip = parseFloat(document.getElementById('qris-pay-tip')?.value || 0);

  if (!isValidAmount(amount, 1)) {
    showToast('Masukkan nominal transaksi QRIS yang valid!', 'error');
    return;
  }

  const totalDeduction = amount + (Number.isNaN(tip) ? 0 : tip);
  if (app.state.currentUser.balance < totalDeduction) {
    showToast('Saldo rekening Anda tidak mencukupi untuk pembayaran QRIS ini.', 'error');
    return;
  }

  app.currentPendingTx = {
    type: 'DEBET',
    category: 'QRIS',
    title: `QRIS di ${merchant}`,
    account: `NMID: ID1020098765 - ${merchant}`,
    amount,
    fee: Number.isNaN(tip) ? 0 : tip,
    totalDeduction,
    notes: 'Pembayaran QRIS Aksara Pay'
  };

  closeModal('modal-qris-hub');
  openPinModal();
}
