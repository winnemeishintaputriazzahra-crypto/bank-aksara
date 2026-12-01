import { bindProductAccordions, createCreditProductCard } from '../components/product-card.js';
import { formatIDR } from '../utils/currency.js';
import { isValidAmount } from '../utils/validation.js';
import { closeModal, openModal, showToast } from './navigation.js';

/**
 * Merender katalog Produk Kredit beserta accordion persyaratan masing-masing produk.
 * @param {import('../app/BankAksaraApp.js').BankAksaraApp} app
 */
export function renderCreditProducts(app) {
  const container = document.getElementById('kredit-products-grid');
  if (!container) return;

  const products = app.state.lendingProducts || [];
  container.innerHTML = products.map((prod) => createCreditProductCard(prod)).join('');
  bindProductAccordions(container);

  container.querySelectorAll('[data-open-loan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-open-loan');
      openLoanForm(type);
    });
  });
}

/**
 * Membuka formulir pengajuan kredit sesuai jenis produk.
 * @param {string} type
 */
export function openLoanForm(type) {
  const titleEl = document.getElementById('loan-modal-title');
  const typeInput = document.getElementById('loan-form-type');
  const businessField = document.getElementById('loan-business-field');

  if (type === 'kredit-konsumtif') {
    if (titleEl) titleEl.textContent = 'Formulir Pengajuan KTA Aksara Flexi';
    if (typeInput) typeInput.value = 'konsumtif';
    if (businessField) businessField.classList.add('hidden');
  } else {
    if (titleEl) titleEl.textContent = 'Formulir Pengajuan Aksara Modal Usaha UMKM';
    if (typeInput) typeInput.value = 'umkm';
    if (businessField) businessField.classList.remove('hidden');
  }

  openModal('modal-pengajuan-kredit');
}

/**
 * Menangani pengiriman formulir pengajuan kredit simulasi.
 * @param {SubmitEvent} e
 */
export function handleLoanSubmit(e) {
  e.preventDefault();
  const applicantName = document.getElementById('loan-applicant-name').value.trim();
  const amount = parseFloat(document.getElementById('loan-amount-input').value);
  const tenor = document.getElementById('loan-tenor-select').value;

  if (!applicantName || !isValidAmount(amount, 1)) {
    showToast('Harap isi data pengajuan kredit dengan lengkap!', 'error');
    return;
  }

  closeModal('modal-pengajuan-kredit');
  showToast(
    `Pengajuan kredit simulasi sebesar ${formatIDR(amount)} (Tenor ${tenor} Bulan) atas nama ${applicantName} berhasil dikirim untuk verifikasi.`,
    'success'
  );
}
