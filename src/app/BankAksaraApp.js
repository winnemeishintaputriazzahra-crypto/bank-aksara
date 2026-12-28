import { INITIAL_BANK_DATA } from '../data/bank-data.js';
import { loadAppState, saveAppState } from '../services/storage.js';
import {
  copyAccountNumber,
  handleUpdateProfile,
  openEditProfileModal,
  toggleBalanceVisibility,
  toggleCardFlip
} from '../features/account.js';
import {
  ensureAccountExists,
  handleOpenAccountTrigger,
  handleRegisterAccount,
  renderAuthState,
  resetAccount
} from '../features/authentication.js';
import { setupChatbot } from '../features/chatbot.js';
import { handleLoanSubmit, renderCreditProducts } from '../features/credit.js';
import { initCreditCalculator } from '../features/credit-calculator.js';
import { initDepositCalculator } from '../features/deposit-calculator.js';
import { closeModal, openModal, setupNavigation, switchTab } from '../features/navigation.js';
import {
  handleQRISPaySubmit,
  handleSimulateBuyerPayment,
  openQRISHub,
  switchQRISMode
} from '../features/qris.js';
import {
  handleOpenDepositoSubmit,
  handleOpenGiroSubmit,
  renderSavingsProducts
} from '../features/savings.js';
import {
  filterTransactions,
  handleBillSubmit,
  handleEWalletSubmit,
  handleTransferSubmit,
  renderTransactionHistory,
  searchTransactions,
  updateTransferMethodInfo,
  verifyAndExecuteTx
} from '../features/transactions.js';

export class BankAksaraApp {
  constructor() {
    this.storageKey = 'bank_aksara_app_state_v3';
    this.state = loadAppState(this.storageKey, INITIAL_BANK_DATA);
    this.currentPendingTx = null;
    this.isBalanceVisible = true;
    this.activeFilter = 'all';
    this.searchQuery = '';
  }

  init() {
    setupNavigation();
    renderAuthState(this);
    renderSavingsProducts(this);
    renderCreditProducts(this);
    initDepositCalculator();
    initCreditCalculator();
    renderTransactionHistory(this);
    setupChatbot();
    this.bindEvents();
  }

  saveState() {
    saveAppState(this.storageKey, this.state);
    renderAuthState(this);
    renderTransactionHistory(this);
  }

  bindEvents() {
    // Modal open/close delegation
    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-open-modal');
        if (!modalId) return;
        const protectedModals = ['modal-transfer', 'modal-pembayaran', 'modal-ewallet', 'modal-buka-deposito'];
        if (protectedModals.includes(modalId) && !ensureAccountExists(this)) return;
        openModal(modalId);
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-close-modal');
        if (modalId) closeModal(modalId);
      });
    });

    // Quick fill preset buttons inside modals
    document.querySelectorAll('[data-fill-input]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-fill-input');
        const value = btn.getAttribute('data-fill-value');
        const input = document.getElementById(targetId);
        if (input && value !== null) input.value = value;
      });
    });

    // Global action buttons
    document.querySelectorAll('[data-action="open-register"]').forEach((btn) => {
      btn.addEventListener('click', () => openModal('modal-buka-rekening'));
    });

    document.querySelectorAll('[data-action="open-account-trigger"]').forEach((btn) => {
      btn.addEventListener('click', () => handleOpenAccountTrigger(this));
    });

    document.querySelectorAll('[data-action="open-edit-profile"]').forEach((btn) => {
      btn.addEventListener('click', () => openEditProfileModal(this));
    });

    document.querySelectorAll('[data-action="reset-account"]').forEach((btn) => {
      btn.addEventListener('click', () => resetAccount(this));
    });

    document.querySelectorAll('[data-action="open-qris"]').forEach((btn) => {
      btn.addEventListener('click', () => openQRISHub(this));
    });

    document.querySelectorAll('[data-action="copy-account"]').forEach((btn) => {
      btn.addEventListener('click', () => copyAccountNumber(this));
    });

    document.querySelectorAll('[data-action="toggle-balance"]').forEach((btn) => {
      btn.addEventListener('click', () => toggleBalanceVisibility(this));
    });

    document.querySelectorAll('[data-action="flip-card"]').forEach((btn) => {
      btn.addEventListener('click', () => toggleCardFlip());
    });

    // Quick Action Tiles on Dashboard
    document.querySelectorAll('[data-quick-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-quick-action');
        if (action === 'simpanan') switchTab('tab-simpanan');
        else if (action === 'kredit') switchTab('tab-kredit');
        else if (action === 'transfer') {
          if (ensureAccountExists(this)) openModal('modal-transfer');
        }
      });
    });

    // QRIS Hub controls
    document.getElementById('qris-tab-receive')?.addEventListener('click', () => switchQRISMode('receive'));
    document.getElementById('qris-tab-pay')?.addEventListener('click', () => switchQRISMode('pay'));
    document
      .getElementById('btn-qris-simulate-buyer')
      ?.addEventListener('click', () => handleSimulateBuyerPayment(this));

    // Forms
    document
      .getElementById('form-buka-rekening')
      ?.addEventListener('submit', (e) => handleRegisterAccount(this, e));
    document
      .getElementById('form-edit-profile')
      ?.addEventListener('submit', (e) => handleUpdateProfile(this, e));
    document
      .getElementById('form-transfer')
      ?.addEventListener('submit', (e) => handleTransferSubmit(this, e));
    document.getElementById('transfer-bank')?.addEventListener('change', updateTransferMethodInfo);
    document.getElementById('transfer-method')?.addEventListener('change', updateTransferMethodInfo);
    updateTransferMethodInfo();
    document
      .getElementById('form-pembayaran')
      ?.addEventListener('submit', (e) => handleBillSubmit(this, e));
    document
      .getElementById('form-qris-pay')
      ?.addEventListener('submit', (e) => handleQRISPaySubmit(this, e));
    document
      .getElementById('form-ewallet')
      ?.addEventListener('submit', (e) => handleEWalletSubmit(this, e));
    document
      .getElementById('form-buka-giro')
      ?.addEventListener('submit', (e) => handleOpenGiroSubmit(e));
    document
      .getElementById('form-buka-deposito')
      ?.addEventListener('submit', (e) => handleOpenDepositoSubmit(this, e));
    document
      .getElementById('form-pengajuan-kredit')
      ?.addEventListener('submit', (e) => handleLoanSubmit(e));

    // Registration success redirect
    document.getElementById('btn-reg-success-dashboard')?.addEventListener('click', () => {
      closeModal('modal-reg-success');
      switchTab('tab-dashboard');
    });

    // PIN confirmation
    document
      .getElementById('btn-confirm-pin')
      ?.addEventListener('click', () => verifyAndExecuteTx(this));

    // Transaction filter & search & print
    document.querySelectorAll('.tx-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-filter') || 'all';
        filterTransactions(this, category);
      });
    });

    document.getElementById('search-transactions')?.addEventListener('input', (e) => {
      searchTransactions(this, e.target.value);
    });

    document.getElementById('btn-print-statement')?.addEventListener('click', () => window.print());
    document.getElementById('btn-print-receipt')?.addEventListener('click', () => window.print());
  }
}
