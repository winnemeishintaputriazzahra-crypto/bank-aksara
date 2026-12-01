import './styles/main.css';

import headerHtml from './components/header.html?raw';
import footerHtml from './components/footer.html?raw';
import chatbotHtml from './components/chatbot.html?raw';
import modalsHtml from './components/modals.html?raw';

import dashboardHtml from './sections/dashboard.html?raw';
import savingsHtml from './sections/savings.html?raw';
import creditHtml from './sections/credit.html?raw';
import transactionsHtml from './sections/transactions.html?raw';
import profileHtml from './sections/profile.html?raw';

import { BankAksaraApp } from './app/BankAksaraApp.js';

function mountTemplates() {
  const mounts = [
    ['app-header', headerHtml],
    ['section-dashboard', dashboardHtml],
    ['section-savings', savingsHtml],
    ['section-credit', creditHtml],
    ['section-transactions', transactionsHtml],
    ['section-profile', profileHtml],
    ['app-footer', footerHtml],
    ['app-chatbot', chatbotHtml],
    ['app-modals', modalsHtml]
  ];

  mounts.forEach(([id, html]) => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = html;
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  mountTemplates();
  const app = new BankAksaraApp();
  app.init();
  window.bankApp = app;
});
