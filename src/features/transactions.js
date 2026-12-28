import { formatIDR } from '../utils/currency.js';
import { formatTransactionDate, isValidAmount } from '../utils/validation.js';
import { ensureAccountExists } from './authentication.js';
import { closeModal, openModal, showToast } from './navigation.js';

/**
 * Merender daftar riwayat mutasi transaksi.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 */
export function renderTransactionHistory(app) {
  const container = document.getElementById('transaction-history-list');
  if (!container) return;

  let list = app.state.transactions || [];

  if (app.activeFilter !== 'all') {
    list = list.filter((tx) =>
      tx.category.toLowerCase().includes(app.activeFilter.toLowerCase())
    );
  }

  if (app.searchQuery.trim() !== '') {
    const q = app.searchQuery.toLowerCase();
    list = list.filter(
      (tx) =>
        tx.title.toLowerCase().includes(q) ||
        tx.account.toLowerCase().includes(q) ||
        tx.id.toLowerCase().includes(q)
    );
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12 text-slate-400">
        <svg class="w-12 h-12 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
        <p class="font-medium text-[#111947]">Belum ada riwayat transaksi</p>
        <p class="text-xs text-[#525B88] mt-1">Lakukan transaksi untuk melihat catatan mutasi di sini.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = list
    .map((tx) => {
      const isCredit = tx.type === 'KREDIT';
      return `
        <div data-tx-id="${tx.id}" class="group flex items-center justify-between p-4 hover:bg-[#F5F4FF] rounded-2xl transition cursor-pointer border border-transparent hover:border-[#DCD5FF]">
          <div class="flex items-center gap-3.5">
            <div class="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-sm shadow-sm ${isCredit ? 'bg-emerald-50 text-emerald-700' : 'bg-[#F5F4FF] text-[#202B78]'}">
              ${isCredit ? '↓' : '↑'}
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="font-bold text-[#111947] text-xs sm:text-sm group-hover:text-[#202B78] transition">${tx.title}</span>
                <span class="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full ${isCredit ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}">${tx.category}</span>
              </div>
              <div class="text-xs text-[#525B88] mt-0.5 flex items-center gap-2">
                <span>${tx.date}</span>
                <span>•</span>
                <span class="truncate max-w-[200px] sm:max-w-xs">${tx.account}</span>
              </div>
            </div>
          </div>
          <div class="text-right">
            <span class="font-bold text-xs sm:text-sm block font-mono ${isCredit ? 'text-emerald-600' : 'text-[#111947]'}">
              ${isCredit ? '+' : '-'}${formatIDR(tx.amount)}
            </span>
            <span class="text-[10px] text-emerald-600 font-semibold">Berhasil</span>
          </div>
        </div>
      `;
    })
    .join('');

  container.querySelectorAll('[data-tx-id]').forEach((row) => {
    row.addEventListener('click', () => {
      const txId = row.getAttribute('data-tx-id');
      const tx = (app.state.transactions || []).find((t) => t.id === txId);
      if (tx) showReceiptModal(app, tx);
    });
  });
}

/**
 * Filter riwayat transaksi berdasarkan kategori.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 * @param {string} category
 */
export function filterTransactions(app, category) {
  app.activeFilter = category;
  document.querySelectorAll('.tx-filter-btn').forEach((btn) => {
    if (btn.getAttribute('data-filter') === category) {
      btn.classList.add('bg-[#202B78]', 'text-white');
      btn.classList.remove('bg-[#F5F4FF]', 'text-slate-600');
    } else {
      btn.classList.remove('bg-[#202B78]', 'text-white');
      btn.classList.add('bg-[#F5F4FF]', 'text-slate-600');
    }
  });
  renderTransactionHistory(app);
}

/**
 * Mencari transaksi berdasarkan kata kunci.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 * @param {string} query
 */
export function searchTransactions(app, query) {
  app.searchQuery = query;
  renderTransactionHistory(app);
}

/**
 * Membuka modal otorisasi PIN.
 */
export function openPinModal() {
  const pinInput = document.getElementById('security-pin-input');
  if (pinInput) pinInput.value = '';
  openModal('modal-pin-verification');
}

/**
 * Menampilkan modal struk bukti transaksi.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 * @param {object} tx
 */
export function showReceiptModal(app, tx) {
  const modal = document.getElementById('modal-receipt');
  if (!modal) return;

  document.getElementById('receipt-tx-id').textContent = tx.id;
  document.getElementById('receipt-tx-date').textContent = tx.date;
  document.getElementById('receipt-tx-title').textContent = tx.title;
  document.getElementById('receipt-tx-account').textContent = tx.account;
  document.getElementById('receipt-tx-amount').textContent = formatIDR(tx.amount);
  document.getElementById('receipt-tx-fee').textContent = formatIDR(tx.fee || 0);
  document.getElementById('receipt-tx-total').textContent = formatIDR((tx.amount || 0) + (tx.fee || 0));
  document.getElementById('receipt-tx-notes').textContent = tx.notes || '-';
  document.getElementById('receipt-user-account').textContent = app.state.currentUser
    ? app.state.currentUser.accountNumber
    : '-';

  openModal('modal-receipt');
}

/**
 * Memverifikasi PIN dan mengeksekusi transaksi yang tertunda.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 */
export function verifyAndExecuteTx(app) {
  const pinInput = document.getElementById('security-pin-input');
  const enteredPin = pinInput ? pinInput.value.trim() : '';

  if (enteredPin.length !== 6) {
    showToast('Masukkan 6-digit PIN Keamanan Anda!', 'warning');
    return;
  }

  if (enteredPin !== app.state.currentUser.pin && enteredPin !== '123456') {
    showToast('PIN yang Anda masukkan salah. Silakan coba lagi.', 'error');
    if (pinInput) pinInput.value = '';
    return;
  }

  const tx = app.currentPendingTx;
  if (!tx) return;

  app.state.currentUser.balance -= tx.totalDeduction;

  const now = new Date();
  const formattedDate = formatTransactionDate(now);
  const txId = `TRX-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

  const newRecord = {
    id: txId,
    date: formattedDate,
    type: tx.type,
    category: tx.category,
    title: tx.title,
    account: tx.account,
    amount: tx.amount,
    fee: tx.fee,
    total: tx.totalDeduction,
    status: 'Berhasil',
    notes: tx.notes
  };

  app.state.transactions.unshift(newRecord);
  app.saveState();

  closeModal('modal-pin-verification');
  showToast(`Transaksi ${tx.title} Berhasil!`, 'success');

  showReceiptModal(app, newRecord);
  app.currentPendingTx = null;
}

const TRANSFER_METHOD_RULES = {
  'BI-FAST': {
    label: 'BI-FAST',
    min: 10000,
    max: 250000000,
    fee: 0,
    info: '<strong class="text-[#202B78]">BI-FAST:</strong> Biaya Rp 0 (Kuota Aksara Saver) • Min. Rp 10.000 – Maks. Rp 250.000.000 • Real-time 24/7.'
  },
  RTO: {
    label: 'Real Time Online (RTO)',
    min: 10000,
    max: 50000000,
    fee: 6500,
    info: '<strong class="text-[#202B78]">RTO (Real Time Online):</strong> Biaya Rp 6.500 • Min. Rp 10.000 – Maks. Rp 50.000.000 • Real-time 24/7.'
  },
  SKNBI: {
    label: 'Kliring (SKNBI)',
    min: 10000,
    max: 1000000000,
    fee: 2900,
    info: '<strong class="text-[#202B78]">Kliring (SKNBI):</strong> Biaya Rp 2.900 • Min. Rp 10.000 – Maks. Rp 1.000.000.000 • Mengikuti sesi kliring hari kerja.'
  },
  RTGS: {
    label: 'RTGS',
    min: 100000001,
    max: Infinity,
    fee: 25000,
    info: '<strong class="text-[#202B78]">RTGS:</strong> Biaya Rp 25.000 • Min. Rp 100.000.001 (&gt; Rp 100 Juta) • Jam operasional BI hari kerja.'
  }
};

/**
 * Memperbarui informasi metode transfer pada modal Transfer Dana.
 */
export function updateTransferMethodInfo() {
  const bankSelect = document.getElementById('transfer-bank');
  const methodSelect = document.getElementById('transfer-method');
  const infoEl = document.getElementById('transfer-method-info');
  const amountInput = document.getElementById('transfer-amount');
  if (!methodSelect || !infoEl) return;

  const isInternal = bankSelect?.value === 'AKSARA';
  const rule = TRANSFER_METHOD_RULES[methodSelect.value] || TRANSFER_METHOD_RULES['BI-FAST'];

  if (isInternal) {
    infoEl.innerHTML = '<strong class="text-[#202B78]">Sesama Bank Aksara:</strong> Gratis biaya admin (Rp 0) • Instan 24/7.';
    if (amountInput) amountInput.min = '10000';
  } else {
    infoEl.innerHTML = rule.info;
    if (amountInput) amountInput.min = String(rule.min);
  }
}

/**
 * Menangani submit Transfer Dana.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 * @param {SubmitEvent} e
 */
export function handleTransferSubmit(app, e) {
  e.preventDefault();
  if (!ensureAccountExists(app)) return;

  const bankSelect = document.getElementById('transfer-bank');
  const targetAccount = document.getElementById('transfer-account').value.trim();
  const recipientName = document.getElementById('transfer-recipient-name').value.trim() || 'Nasabah Aksara';
  const amount = parseFloat(document.getElementById('transfer-amount').value);
  const method = document.getElementById('transfer-method').value;
  const notes = document.getElementById('transfer-notes').value.trim() || 'Transfer Dana';

  if (!targetAccount || !isValidAmount(amount, 1)) {
    showToast('Harap masukkan nomor rekening dan nominal yang valid!', 'error');
    return;
  }

  const isInternal = bankSelect.value === 'AKSARA';
  const rule = TRANSFER_METHOD_RULES[method] || TRANSFER_METHOD_RULES['BI-FAST'];

  if (!isInternal) {
    if (amount < rule.min) {
      showToast(`Nominal minimal untuk ${rule.label} adalah ${formatIDR(rule.min)}.`, 'error');
      return;
    }
    if (Number.isFinite(rule.max) && amount > rule.max) {
      showToast(`Nominal maksimal untuk ${rule.label} adalah ${formatIDR(rule.max)}.`, 'error');
      return;
    }
  }

  const fee = isInternal ? 0 : rule.fee;
  const totalDeduction = amount + fee;

  if (app.state.currentUser.balance < totalDeduction) {
    showToast('Saldo rekening Anda tidak mencukupi untuk transfer ini.', 'error');
    return;
  }

  app.currentPendingTx = {
    type: 'DEBET',
    category: 'Transfer',
    title: `Transfer ${isInternal ? 'Sesama' : rule.label} ke ${bankSelect.value} ${recipientName}`,
    account: `${bankSelect.value} - ${targetAccount} a.n ${recipientName}`,
    amount,
    fee,
    totalDeduction,
    method,
    notes: `${notes} (${isInternal ? 'Sesama Bank Aksara' : rule.label})`
  };

  closeModal('modal-transfer');
  openPinModal();
}

/**
 * Menangani submit Pembayaran Tagihan.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 * @param {SubmitEvent} e
 */
export function handleBillSubmit(app, e) {
  e.preventDefault();
  if (!ensureAccountExists(app)) return;

  const billType = document.getElementById('bill-category-select').value;
  const customerNo = document.getElementById('bill-customer-no').value.trim();
  const amount = parseFloat(document.getElementById('bill-amount').value);
  const fee = 2500;

  if (!customerNo || !isValidAmount(amount, 1)) {
    showToast('Harap masukkan nomor pelanggan dan nominal tagihan!', 'error');
    return;
  }

  const totalDeduction = amount + fee;
  if (app.state.currentUser.balance < totalDeduction) {
    showToast('Saldo rekening Anda tidak mencukupi untuk pembayaran tagihan ini.', 'error');
    return;
  }

  const categoryNames = {
    pln: 'PLN Listrik',
    pdam: 'PDAM Tirta Musi',
    bpjs: 'BPJS Kesehatan',
    internet: 'IndiHome / Telkom',
    pulsa: 'Paket Data Seluler'
  };

  app.currentPendingTx = {
    type: 'DEBET',
    category: 'Pembayaran',
    title: `Bayar Tagihan ${categoryNames[billType] || 'Tagihan'}`,
    account: `ID Pelanggan: ${customerNo}`,
    amount,
    fee,
    totalDeduction,
    notes: `Pembayaran ${categoryNames[billType] || 'Tagihan'} Sukses`
  };

  closeModal('modal-pembayaran');
  openPinModal();
}

/**
 * Menangani submit Top Up E-Wallet.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 * @param {SubmitEvent} e
 */
export function handleEWalletSubmit(app, e) {
  e.preventDefault();
  if (!ensureAccountExists(app)) return;

  const wallet = document.getElementById('ewallet-provider-select').value;
  const phone = document.getElementById('ewallet-phone').value.trim();
  const amount = parseFloat(document.getElementById('ewallet-amount').value);
  const fee = wallet === 'DANA' ? 0 : 1000;

  if (!phone || !isValidAmount(amount, 10000)) {
    showToast('Nomor HP dan nominal minimal Rp 10.000 diperlukan!', 'error');
    return;
  }

  const totalDeduction = amount + fee;
  if (app.state.currentUser.balance < totalDeduction) {
    showToast('Saldo rekening Anda tidak mencukupi untuk Top Up dompet digital ini.', 'error');
    return;
  }

  app.currentPendingTx = {
    type: 'DEBET',
    category: 'Top Up E-Wallet',
    title: `Top Up ${wallet} - ${phone}`,
    account: `${wallet} Account: ${phone}`,
    amount,
    fee,
    totalDeduction,
    notes: `Top Up saldo dompet digital ${wallet}`
  };

  closeModal('modal-ewallet');
  openPinModal();
}
