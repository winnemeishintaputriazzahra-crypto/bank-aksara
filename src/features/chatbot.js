/**
 * Menghasilkan respons chatbot Aksara Care.
 * @param {string} q
 * @returns {string}
 */
export function getChatbotResponse(q) {
  const text = q.toLowerCase();
  if (text.includes('buka rekening') || text.includes('tabungan')) {
    return 'Untuk membuka rekening simulasi <b>Aksara Saver</b>, siapkan data e-KTP dan setoran awal minimal Rp 50.000. Klik tombol <i>"Buka Rekening"</i> di header untuk aktivasi instan.';
  }
  if (text.includes('qris') || text.includes('bayar') || text.includes('terima')) {
    return 'Pada <b>QRIS Aksara Pay</b>, Anda dapat mensimulasikan <b>Terima Pembayaran dari Pembeli</b> (saldo bertambah) maupun <b>Bayar ke Merchant Toko</b>.';
  }
  if (text.includes('profil') || text.includes('ganti') || text.includes('pin') || text.includes('telepon')) {
    return 'Anda dapat mengubah nomor telepon, email, dan 6-digit PIN keamanan kapan saja dengan mengklik <b>Profil / Kartu ATM</b> Anda di dashboard.';
  }
  if (text.includes('bunga') || text.includes('deposito') || text.includes('kalkulator')) {
    return 'Suku bunga simulasi deposito <b>Aksara Maxima</b> mulai dari <b>5,25% hingga 6,75% p.a.</b> (tenor 1 s.d 24 bulan). Anda juga bisa menghitung estimasi bunga bersih di <b>Kalkulator Bunga Deposito</b> pada halaman Produk Simpanan.';
  }
  if (text.includes('kredit') || text.includes('pinjaman') || text.includes('umkm') || text.includes('kta')) {
    return 'Bank Aksara menyediakan dua produk kredit simulasi: <b>KTA Aksara Flexi</b> (plafon s.d Rp 100 Juta) dan <b>Aksara Modal Usaha UMKM</b> (plafon s.d Rp 500 Juta). Cek detail dan persyaratannya di menu <b>Produk Kredit</b>.';
  }
  if (text.includes('transfer') || text.includes('bi-fast') || text.includes('biaya')) {
    return 'Transfer menggunakan <b>BI-FAST</b> di simulasi Bank Aksara gratis hingga 50x per bulan, dan transfer ke sesama rekening Bank Aksara selalu bebas biaya.';
  }
  return 'Halo! Terima kasih telah menghubungi Aksara Care. Kami siap membantu informasi seputar Produk Simpanan, Kalkulator Deposito, Produk Kredit, dan Layanan Transaksi Bank Aksara (Akses Keuangan Sederhana dan Terpercaya).';
}

/**
 * Mengirim pertanyaan ke jendela chat dan menampilkan balasan bot.
 * @param {string} question
 */
export function askChatbot(question) {
  const messagesContainer = document.getElementById('chatbot-messages');
  if (!messagesContainer) return;

  const userMsgEl = document.createElement('div');
  userMsgEl.className = 'flex justify-end mb-3';
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble-user text-xs px-3.5 py-2.5 rounded-2xl max-w-[80%] shadow-sm';
  bubble.textContent = question;
  userMsgEl.appendChild(bubble);
  messagesContainer.appendChild(userMsgEl);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;

  setTimeout(() => {
    const reply = getChatbotResponse(question);
    const botMsgEl = document.createElement('div');
    botMsgEl.className = 'flex justify-start mb-3';
    botMsgEl.innerHTML = `
      <div class="chat-bubble-bot text-xs px-3.5 py-2.5 rounded-2xl max-w-[85%] shadow-sm leading-relaxed">
        <span class="font-bold text-[#202B78] block mb-1">Aksara Care:</span>
        ${reply}
      </div>
    `;
    messagesContainer.appendChild(botMsgEl);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }, 350);
}

/**
 * Menginisialisasi kontrol floating chatbot Aksara Care.
 */
export function setupChatbot() {
  const chatBtn = document.getElementById('chatbot-toggle-btn');
  const chatWindow = document.getElementById('chatbot-window');
  const closeBtn = document.getElementById('chatbot-close-btn');
  const sendBtn = document.getElementById('chatbot-send-btn');
  const chatInput = document.getElementById('chatbot-input');

  if (chatBtn && chatWindow) {
    chatBtn.addEventListener('click', () => {
      chatWindow.classList.toggle('hidden');
    });
  }

  if (closeBtn && chatWindow) {
    closeBtn.addEventListener('click', () => {
      chatWindow.classList.add('hidden');
    });
  }

  const handleUserChatMessage = () => {
    if (!chatInput || !chatInput.value.trim()) return;
    const msg = chatInput.value.trim();
    chatInput.value = '';
    askChatbot(msg);
  };

  if (sendBtn && chatInput) {
    sendBtn.addEventListener('click', handleUserChatMessage);
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleUserChatMessage();
    });
  }

  document.querySelectorAll('.chatbot-faq-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      askChatbot(chip.textContent.trim());
    });
  });
}
