import { formatIDR } from '../utils/currency.js';

/**
 * Membuat blok accordion persyaratan & fasilitas yang unik untuk setiap produk.
 * @param {object} prod
 * @returns {string}
 */
function renderProductAccordion(prod) {
  const requirementsHtml = (prod.requirements || [])
    .map(
      (req) => `
      <li class="flex items-start gap-2">
        <span class="text-[#A58BFF] font-bold mt-0.5">•</span>
        <span>${req}</span>
      </li>`
    )
    .join('');

  const featuresHtml = (prod.features || [])
    .map(
      (feat) => `
      <span class="px-2.5 py-1 rounded-lg bg-white border border-[#DCD5FF] text-[11px] font-medium text-[#202B78]">
        ${feat}
      </span>`
    )
    .join('');

  return `
    <div class="accordion-item rounded-2xl border border-[#DCD5FF] bg-[#F5F4FF]/75 overflow-hidden mb-4">
      <button type="button" data-accordion-toggle class="w-full px-4 py-3 flex items-center justify-between text-left text-xs font-bold text-[#202B78] hover:bg-[#DCD5FF]/35 transition cursor-pointer">
        <span>Persyaratan &amp; Fasilitas (${(prod.requirements || []).length} Syarat)</span>
        <svg class="accordion-chevron w-4 h-4 text-[#202B78] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      <div class="accordion-content">
        <div class="accordion-inner">
          <div class="px-4 pb-4 pt-1 space-y-3 border-t border-[#DCD5FF]/70">
            <div>
              <h5 class="text-[11px] font-bold uppercase tracking-wider text-[#525B88] mb-1.5">Persyaratan Pembukaan / Pengajuan:</h5>
              <ul class="space-y-1.5 text-xs text-slate-700">
                ${requirementsHtml}
              </ul>
            </div>
            <div>
              <h5 class="text-[11px] font-bold uppercase tracking-wider text-[#525B88] mb-1.5">Fasilitas Produk:</h5>
              <div class="flex flex-wrap gap-1.5">
                ${featuresHtml}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Render kartu produk simpanan.
 * @param {object} prod
 * @returns {string}
 */
export function createSavingsProductCard(prod) {
  const badgeClass =
    prod.id === 'tabungan'
      ? 'bg-[#F5F4FF] text-[#202B78] border border-[#DCD5FF]'
      : prod.id === 'giro'
        ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
        : 'bg-emerald-50 text-emerald-700 border border-emerald-200';

  const actionButton =
    prod.id === 'tabungan'
      ? `<button type="button" data-action="open-account-trigger" class="btn-aksara-primary w-full py-3 text-xs font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer">
           <span>Buka Rekening Tabungan</span>
           <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
         </button>`
      : prod.id === 'giro'
        ? `<button type="button" data-open-modal="modal-buka-giro" class="btn-aksara-primary w-full py-3 text-xs font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer">
             <span>Formulir Pembukaan Giro</span>
             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
           </button>`
        : `<button type="button" data-open-modal="modal-buka-deposito" class="btn-aksara-primary w-full py-3 text-xs font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer">
             <span>Buka Deposito Aksara</span>
             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
           </button>`;

  return `
    <div class="aksara-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-3">
          <span class="px-3 py-1 text-xs font-semibold rounded-full ${badgeClass}">${prod.badge}</span>
          <span class="text-xs font-mono font-medium text-[#525B88]">${prod.code}</span>
        </div>
        <h3 class="text-xl font-bold text-[#111947]">${prod.name}</h3>
        <p class="text-xs text-[#525B88] mt-1 mb-4 leading-relaxed">${prod.tagline}</p>

        <div class="bg-[#F5F4FF] rounded-2xl p-4 mb-4 border border-[#DCD5FF]">
          <div class="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span class="text-[#525B88] block">Suku Bunga</span>
              <span class="font-bold text-sm text-[#202B78]">${prod.interestRate}</span>
            </div>
            <div>
              <span class="text-[#525B88] block">Setoran Awal Min.</span>
              <span class="text-[#111947] font-bold text-sm">${formatIDR(prod.minDeposit)}</span>
            </div>
            <div>
              <span class="text-[#525B88] block">Biaya Admin Bulanan</span>
              <span class="text-[#111947] font-bold">${prod.adminFee}</span>
            </div>
            <div>
              <span class="text-[#525B88] block">Saldo Minimum</span>
              <span class="text-[#111947] font-bold">${formatIDR(prod.minBalance)}</span>
            </div>
          </div>
        </div>

        <div class="mb-4">
          <h4 class="text-xs font-bold uppercase tracking-wider text-[#525B88] mb-2">Keuntungan:</h4>
          <ul class="space-y-1.5 text-xs text-slate-600">
            ${(prod.benefits || [])
              .map(
                (b) =>
                  `<li class="flex items-start gap-2"><span class="text-[#8568F5] font-bold">✓</span> <span>${b}</span></li>`
              )
              .join('')}
          </ul>
        </div>

        ${renderProductAccordion(prod)}
      </div>

      <div class="pt-4 border-t border-slate-100">
        ${actionButton}
      </div>
    </div>
  `;
}

/**
 * Render kartu produk kredit.
 * @param {object} prod
 * @returns {string}
 */
export function createCreditProductCard(prod) {
  const badgeClass =
    prod.id === 'kredit-konsumtif'
      ? 'bg-[#F5F4FF] text-[#202B78] border border-[#DCD5FF]'
      : 'bg-emerald-50 text-emerald-800 border border-emerald-200';

  return `
    <div class="aksara-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-3">
          <span class="px-3 py-1 text-xs font-semibold rounded-full ${badgeClass}">${prod.badge}</span>
          <span class="text-xs font-mono font-medium text-[#525B88]">${prod.code}</span>
        </div>
        <h3 class="text-xl font-bold text-[#111947]">${prod.name}</h3>
        <p class="text-xs text-[#525B88] mt-1 mb-4 leading-relaxed">${prod.tagline}</p>

        <div class="bg-[#F5F4FF] rounded-2xl p-4 mb-4 border border-[#DCD5FF]">
          <div class="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span class="text-[#525B88] block">Plafon Kredit</span>
              <span class="font-bold text-sm text-[#202B78]">${formatIDR(prod.minPlafon)} - ${formatIDR(prod.maxPlafon)}</span>
            </div>
            <div>
              <span class="text-[#525B88] block">Pilihan Tenor</span>
              <span class="text-[#111947] font-bold text-sm">${prod.tenorRange}</span>
            </div>
            <div>
              <span class="text-[#525B88] block">Suku Bunga</span>
              <span class="text-[#111947] font-bold">${prod.interestRate}</span>
            </div>
            <div>
              <span class="text-[#525B88] block">Biaya Administrasi</span>
              <span class="text-[#111947] font-bold">${prod.adminFee}</span>
            </div>
          </div>
        </div>

        ${
          prod.purpose
            ? `<div class="mb-4 text-xs bg-[#F5F4FF] border border-[#DCD5FF] p-3 rounded-xl text-[#202B78]">
                 <span class="font-bold block">Tujuan Penggunaan Kredit:</span>
                 <span>${prod.purpose}</span>
               </div>`
            : ''
        }

        <div class="mb-4">
          <h4 class="text-xs font-bold uppercase tracking-wider text-[#525B88] mb-2">Keuntungan:</h4>
          <ul class="space-y-1.5 text-xs text-slate-600">
            ${(prod.benefits || [])
              .map(
                (b) =>
                  `<li class="flex items-start gap-2"><span class="text-[#8568F5] font-bold">✓</span> <span>${b}</span></li>`
              )
              .join('')}
          </ul>
        </div>

        ${renderProductAccordion(prod)}
      </div>

      <div class="pt-4 border-t border-slate-100">
        <button type="button" data-open-loan="${prod.id}" class="btn-aksara-primary w-full py-3 text-xs font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer">
          <span>Ajukan Kredit</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>
      </div>
    </div>
  `;
}

/**
 * Mengaktifkan toggle accordion di dalam container produk.
 * @param {HTMLElement} container
 */
export function bindProductAccordions(container) {
  if (!container) return;
  container.querySelectorAll('[data-accordion-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.accordion-item');
      if (item) {
        item.classList.toggle('is-open');
      }
    });
  });
}
