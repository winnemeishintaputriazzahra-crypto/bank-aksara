import { formatIDR } from '../utils/currency.js';
import { formatTransactionDate, isValidAmount, isValidPin } from '../utils/validation.js';
import { closeModal, openModal, showToast, switchTab } from './navigation.js';

/**
 * Memperbarui tampilan UI berdasarkan status rekening nasabah (Guest vs Aktif).
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 */
export function renderAuthState(app) {
  const user = app.state.currentUser;
  const guestBanner = document.getElementById('guest-onboarding-banner');
  const userDashboard = document.getElementById('user-dashboard-view');
  const headerAuthGuest = document.getElementById('header-auth-guest');
  const headerAuthUser = document.getElementById('header-auth-user');

  if (user && user.accountNumber) {
    if (guestBanner) guestBanner.classList.add('hidden');
    if (userDashboard) userDashboard.classList.remove('hidden');
    if (headerAuthGuest) headerAuthGuest.classList.add('hidden');
    if (headerAuthUser) headerAuthUser.classList.remove('hidden');

    document.querySelectorAll('.user-name-display').forEach((el) => {
      el.textContent = user.fullName;
    });
    document.querySelectorAll('.user-account-display').forEach((el) => {
      el.textContent = user.accountNumber;
    });
    document.querySelectorAll('.user-card-number-display').forEach((el) => {
      el.textContent = user.cardNumber || '4000 8812 3456 7890';
    });
    document.querySelectorAll('.user-phone-display').forEach((el) => {
      el.textContent = user.phone || '-';
    });
    document.querySelectorAll('.user-email-display').forEach((el) => {
      el.textContent = user.email || '-';
    });

    const maskedBalance = 'Rp ••••••••';
    document.querySelectorAll('.user-balance-display').forEach((el) => {
      el.textContent = app.isBalanceVisible ? formatIDR(user.balance) : maskedBalance;
    });

    const userInitial = user.fullName
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
    document.querySelectorAll('.user-avatar-initial').forEach((el) => {
      el.textContent = userInitial || 'AK';
    });

    const qrisMerchantEl = document.getElementById('my-qris-merchant-name');
    if (qrisMerchantEl) {
      qrisMerchantEl.textContent = user.fullName.toUpperCase();
    }
  } else {
    if (guestBanner) guestBanner.classList.remove('hidden');
    if (userDashboard) userDashboard.classList.add('hidden');
    if (headerAuthGuest) headerAuthGuest.classList.remove('hidden');
    if (headerAuthUser) headerAuthUser.classList.add('hidden');
  }
}

/**
 * Memastikan nasabah sudah membuka rekening sebelum bertransaksi.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 * @returns {boolean}
 */
export function ensureAccountExists(app) {
  if (!app.state.currentUser) {
    showToast('Silakan buka rekening simulasi Bank Aksara terlebih dahulu untuk bertransaksi.', 'warning');
    openModal('modal-buka-rekening');
    return false;
  }
  return true;
}

/**
 * Menangani pembukaan rekening baru online.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 * @param {SubmitEvent} e
 */
export function handleRegisterAccount(app, e) {
  e.preventDefault();
  const fullName = document.getElementById('reg-fullname').value.trim();
  const nik = document.getElementById('reg-nik').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const initialDeposit = parseFloat(document.getElementById('reg-deposit').value);
  const pin = document.getElementById('reg-pin').value.trim();

  if (!fullName || nik.length < 16 || !phone || !email) {
    showToast('Harap lengkapi semua data formulir pembukaan rekening!', 'error');
    return;
  }

  if (!isValidAmount(initialDeposit, 50000)) {
    showToast('Setoran awal pembukaan rekening minimal Rp 50.000!', 'error');
    return;
  }

  if (!isValidPin(pin)) {
    showToast('Buatlah 6-digit angka PIN untuk keamanan transaksi!', 'error');
    return;
  }

  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const randomMid = Math.floor(1000 + Math.random() * 9000);
  const accountNumber = `8809-${randomMid}-${randomSuffix}`;
  const cardNumber = `4000 8812 ${randomMid} ${randomSuffix}`;

  const newUser = {
    fullName,
    nik,
    phone,
    email,
    accountNumber,
    accountType: 'Aksara Saver Platinum',
    balance: initialDeposit,
    pin,
    cardNumber,
    cardExpiry: '12/29',
    cardCvv: String(Math.floor(100 + Math.random() * 900)),
    registeredAt: new Date().toISOString()
  };

  const now = new Date();
  const formattedDate = formatTransactionDate(now);
  const initialTx = {
    id: `SET-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`,
    date: formattedDate,
    type: 'KREDIT',
    category: 'Setoran Awal',
    title: 'Setoran Awal Pembukaan Rekening',
    account: `Aksara Saver - ${accountNumber}`,
    amount: initialDeposit,
    fee: 0,
    status: 'Berhasil',
    notes: 'Aktivasi Rekening Aksara Saver Online'
  };

  app.state.currentUser = newUser;
  app.state.transactions = [initialTx];
  app.saveState();

  closeModal('modal-buka-rekening');

  document.getElementById('success-acc-name').textContent = fullName;
  document.getElementById('success-acc-number').textContent = accountNumber;
  document.getElementById('success-acc-deposit').textContent = formatIDR(initialDeposit);
  openModal('modal-reg-success');

  showToast(`Selamat datang di Bank Aksara, ${fullName}! Rekening simulasi Anda telah aktif.`, 'success');
}

/**
 * Keluar dan mereset data rekening simulasi di LocalStorage.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 */
export function resetAccount(app) {
  if (confirm('Apakah Anda ingin keluar dan membuka rekening simulasi baru?')) {
    app.state.currentUser = null;
    app.state.transactions = [];
    app.saveState();
    showToast('Akun simulasi berhasil dikeluarkan. Anda dapat membuka rekening baru.', 'info');
    setTimeout(() => window.location.reload(), 300);
  }
}

/**
 * Trigger pembukaan rekening atau redirect ke dashboard jika sudah aktif.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 */
export function handleOpenAccountTrigger(app) {
  if (app.state.currentUser) {
    switchTab('tab-dashboard');
    showToast('Anda sudah memiliki rekening simulasi aktif di Bank Aksara.', 'info');
  } else {
    openModal('modal-buka-rekening');
  }
}
