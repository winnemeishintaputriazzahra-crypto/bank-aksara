/**
 * Menampilkan notifikasi toast di pojok kanan atas.
 * @param {string} message
 * @param {'success'|'error'|'info'|'warning'} type
 */
export function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const bgColors = {
    success: 'bg-[#111947] text-white border-l-4 border-[#A58BFF]',
    error: 'bg-rose-600 text-white',
    info: 'bg-[#202B78] text-white',
    warning: 'bg-amber-600 text-white'
  };

  const icons = {
    success: '✓',
    error: '✕',
    info: 'i',
    warning: '!'
  };

  toast.className = `flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl text-xs sm:text-sm font-medium transition-all duration-300 transform translate-y-4 opacity-0 ${bgColors[type] || bgColors.info}`;
  toast.innerHTML = `
    <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs flex-shrink-0">${icons[type] || 'i'}</span>
    <span class="flex-1">${message}</span>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

/**
 * Berpindah tab utama dengan animasi transisi.
 * @param {string} tabId
 */
export function switchTab(tabId) {
  document.querySelectorAll('.tab-content-panel').forEach((panel) => {
    panel.classList.add('hidden');
  });

  const activePanel = document.getElementById(tabId);
  if (activePanel) {
    activePanel.classList.remove('hidden');
    activePanel.classList.remove('tab-panel-animate');
    void activePanel.offsetWidth;
    activePanel.classList.add('tab-panel-animate');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('header [data-target-tab]').forEach((btn) => {
    if (btn.getAttribute('data-target-tab') === tabId) {
      btn.classList.add('is-active');
    } else {
      btn.classList.remove('is-active');
    }
  });
}

/**
 * Mengaktifkan navigasi tab pada header, mobile nav, dan footer.
 */
export function setupNavigation() {
  document.querySelectorAll('[data-target-tab]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = link.getAttribute('data-target-tab');
      if (tabId) switchTab(tabId);
    });
  });

  document.querySelectorAll('[data-nav-home]').forEach((el) => {
    el.addEventListener('click', () => switchTab('tab-dashboard'));
  });
}

/**
 * Membuka modal berdasarkan ID.
 * @param {string} modalId
 */
export function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

/**
 * Menutup modal berdasarkan ID.
 * @param {string} modalId
 */
export function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}
