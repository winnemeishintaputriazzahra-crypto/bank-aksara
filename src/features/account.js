import { isValidPin } from '../utils/validation.js';
import { renderAuthState } from './authentication.js';
import { closeModal, openModal, showToast } from './navigation.js';

/**
 * Toggle visibilitas saldo rekening di dashboard.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 */
export function toggleBalanceVisibility(app) {
  app.isBalanceVisible = !app.isBalanceVisible;
  const icons = document.querySelectorAll('.eye-icon-balance');
  icons.forEach((icon) => {
    icon.innerHTML = app.isBalanceVisible
      ? `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>`
      : `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"></path></svg>`;
  });
  renderAuthState(app);
}

/**
 * Membalik kartu ATM 3D (depan/belakang).
 */
export function toggleCardFlip() {
  const card = document.getElementById('interactive-atm-card');
  if (card) {
    card.classList.toggle('flipped');
  }
}

/**
 * Menyalin nomor rekening ke clipboard.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 */
export function copyAccountNumber(app) {
  if (!app.state.currentUser) return;
  const acc = app.state.currentUser.accountNumber.replace(/[^0-9]/g, '');
  if (navigator.clipboard) {
    navigator.clipboard
      .writeText(acc)
      .then(() => showToast(`Nomor rekening ${acc} berhasil disalin ke clipboard!`, 'success'))
      .catch(() => showToast(`Nomor rekening: ${acc}`, 'info'));
  } else {
    showToast(`Nomor rekening: ${acc}`, 'info');
  }
}

/**
 * Membuka modal pengaturan profil & keamanan PIN.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 */
export function openEditProfileModal(app) {
  if (!app.state.currentUser) {
    openModal('modal-buka-rekening');
    return;
  }
  const user = app.state.currentUser;
  document.getElementById('edit-profile-name-static').textContent = user.fullName;
  document.getElementById('edit-profile-acc-static').textContent = user.accountNumber;
  document.getElementById('edit-profile-phone').value = user.phone || '';
  document.getElementById('edit-profile-email').value = user.email || '';
  document.getElementById('edit-profile-pin').value = user.pin || '123456';

  openModal('modal-edit-profile');
}

/**
 * Menyimpan perubahan data telepon, email, dan PIN nasabah.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 * @param {SubmitEvent} e
 */
export function handleUpdateProfile(app, e) {
  e.preventDefault();
  if (!app.state.currentUser) return;

  const phone = document.getElementById('edit-profile-phone').value.trim();
  const email = document.getElementById('edit-profile-email').value.trim();
  const pin = document.getElementById('edit-profile-pin').value.trim();

  if (!phone || !email) {
    showToast('Nomor telepon dan email tidak boleh kosong!', 'error');
    return;
  }

  if (!isValidPin(pin)) {
    showToast('PIN transaksi harus 6 digit angka!', 'error');
    return;
  }

  app.state.currentUser.phone = phone;
  app.state.currentUser.email = email;
  app.state.currentUser.pin = pin;
  app.saveState();

  closeModal('modal-edit-profile');
  showToast('Data nomor telepon, email, dan PIN keamanan berhasil diperbarui!', 'success');
}
