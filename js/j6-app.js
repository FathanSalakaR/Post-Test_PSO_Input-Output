/**
 * OS-QUEST Judul 6 Main Application Controller
 * Post-Test Percobaan 6: Server dan Layanan
 * Laboratorium Teknik Digital - Universitas Lampung
 */

const DEFAULT_CLASS_CODES = {
  'PSO A': 'LTD-A26',
  'PSO B': 'LTD-B26',
  'PSO C': 'LTD-C26',
  'PSO D': 'LTD-D26',
  'PSO E': 'LTD-E26'
};
const ASPRAK_MASTER_PIN_HASH = 'd7cf18a486fb9cb823fb382651bf8576d4884effe4e4574c11099f72b60bbaa5';
const DEFAULT_SHEETS_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwsYhSXrbdK41ta3ySUVVe2-HUd4fGPvk7D75jhaAogg2niAlax9Oh83gOf0qMWAt2J/exec';

class SoundEffects {
  constructor() {
    this.enabled = localStorage.getItem('osquest_sound_enabled') !== 'false';
    this.ctx = null;
    this.updateIcon();
  }

  initContext() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('osquest_sound_enabled', this.enabled.toString());
    this.updateIcon();
    if (this.enabled) this.playSuccessTone();
  }

  updateIcon() {
    const onIcon = document.getElementById('soundIconOn');
    const offIcon = document.getElementById('soundIconOff');
    if (onIcon && offIcon) {
      onIcon.classList.toggle('hidden', !this.enabled);
      offIcon.classList.toggle('hidden', this.enabled);
    }
  }

  playTone(freq, type = 'sine', duration = 0.15, gainVal = 0.1) {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {}
  }

  playObjectiveDone() {
    if (!this.enabled) return;
    this.playTone(523.25, 'sine', 0.1, 0.12);
    setTimeout(() => this.playTone(659.25, 'sine', 0.1, 0.12), 80);
    setTimeout(() => this.playTone(783.99, 'sine', 0.2, 0.15), 160);
  }

  playLevelVictory() {
    if (!this.enabled) return;
    [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 'triangle', 0.25, 0.18), i * 120);
    });
  }

  playPenaltyWarning() {
    if (!this.enabled) return;
    this.playTone(330, 'sawtooth', 0.15, 0.12);
    setTimeout(() => this.playTone(261.63, 'sawtooth', 0.25, 0.15), 120);
  }

  playSuccessTone() { this.playTone(880, 'sine', 0.08, 0.08); }
  playErrorTone() { this.playTone(220, 'sawtooth', 0.25, 0.15); }
}

class J6AppController {
  constructor() {
    this.sound = new SoundEffects();
    this.vfs = window.vfs;
    this.quest = window.questManager;
    this.terminal = null;

    this.student = { name: '', npm: '', class: '' };
    this.timerSeconds = 30 * 60;
    this.timerInterval = null;
    this.isAsprakAuthenticated = false;
    this.isPreviewMode = false;
    this.classCodes = this._loadClassCodes();
    this._listenersInitialized = false;

    this._initLoginScreen();
    this.initEventListeners();
  }

  // =========================================================================
  // Class Codes
  // =========================================================================
  _loadClassCodes() {
    try {
      const saved = localStorage.getItem('ltd_class_codes');
      if (saved) {
        return Object.assign({}, DEFAULT_CLASS_CODES, JSON.parse(saved));
      }
    } catch (e) {}
    return Object.assign({}, DEFAULT_CLASS_CODES);
  }

  _saveClassCodes(codes) {
    this.classCodes = Object.assign({}, this.classCodes, codes);
    localStorage.setItem('ltd_class_codes', JSON.stringify(this.classCodes));
    this._syncClassCodesToSheets(this.classCodes);
  }

  _syncClassCodesToSheets(codes) {
    const url = this.getSheetsWebhookUrl();
    if (!url) return Promise.resolve(false);
    return fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      cache: 'no-cache',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'saveCodes', codes })
    }).then(() => true).catch(() => false);
  }

  async _fetchRemoteClassCodes() {
    const url = this.getSheetsWebhookUrl();
    if (!url) return null;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 2500);
      const sep = url.includes('?') ? '&' : '?';
      const resp = await fetch(`${url}${sep}action=getCodes&_t=${Date.now()}`, { signal: controller.signal });
      clearTimeout(timer);
      if (!resp.ok) return null;
      const data = await resp.json();
      if (data && data.status === 'success' && data.codes && typeof data.codes === 'object') {
        const merged = Object.assign({}, DEFAULT_CLASS_CODES, data.codes);
        this.classCodes = merged;
        localStorage.setItem('ltd_class_codes', JSON.stringify(merged));
        return merged;
      }
    } catch (e) {}
    return null;
  }

  // =========================================================================
  // Login & Timer Lock
  // =========================================================================
  _initLoginScreen() {
    const loginView = document.getElementById('viewLoginScreen');
    const workspaceView = document.getElementById('viewWorkspace');
    if (loginView) loginView.classList.remove('hidden');
    if (workspaceView) workspaceView.classList.add('hidden');

    this._fetchRemoteClassCodes();

    const form = document.getElementById('formPracticalLogin');
    if (form) form.addEventListener('submit', (e) => { e.preventDefault(); this._handleLogin(); });

    const btnAsprakLogin = document.getElementById('btnOpenAsprakFromLogin');
    if (btnAsprakLogin) btnAsprakLogin.addEventListener('click', () => this.openAsprakPortal());
  }

  _getExpiredNpms() {
    try { return JSON.parse(localStorage.getItem('osquest_j6_expired_npms') || '[]'); } catch (e) { return []; }
  }

  _setExpiredNpms(list) {
    localStorage.setItem('osquest_j6_expired_npms', JSON.stringify(list));
  }

  _getDeadlines() {
    try { return JSON.parse(localStorage.getItem('osquest_j6_deadlines') || '{}'); } catch (e) { return {}; }
  }

  _setDeadlineForNpm(npm, deadlineMs) {
    if (!npm) return;
    const map = this._getDeadlines();
    if (deadlineMs === null) delete map[npm];
    else map[npm] = deadlineMs;
    localStorage.setItem('osquest_j6_deadlines', JSON.stringify(map));
  }

  async _handleLogin() {
    const name = (document.getElementById('loginName')?.value || '').trim();
    const npm = (document.getElementById('loginNPM')?.value || '').trim();
    const kelas = document.getElementById('loginClass')?.value || 'PSO A';
    const codeInput = (document.getElementById('loginTestCode')?.value || '').trim().toUpperCase();
    const errEl = document.getElementById('loginErrorMessage');

    if (!name || !npm) {
      if (errEl) { errEl.textContent = 'Nama lengkap dan NPM wajib diisi!'; errEl.classList.remove('hidden'); }
      return;
    }

    const letterCount = (name.match(/[a-zA-Z]/g) || []).length;
    if (name.length < 4 || letterCount < 3 || !/^[a-zA-Z\s.'-]+$/.test(name)) {
      if (errEl) {
        errEl.textContent = 'Nama lengkap tidak valid! Minimal 4 karakter huruf asli (contoh: Fathan Salaka).';
        errEl.classList.remove('hidden');
      }
      this.sound.playErrorTone();
      return;
    }

    if (!/^\d{10}$/.test(npm)) {
      if (errEl) {
        errEl.textContent = 'NPM tidak valid! Wajib 10 digit angka (contoh: 2515061015).';
        errEl.classList.remove('hidden');
      }
      this.sound.playErrorTone();
      return;
    }

    await this._fetchRemoteClassCodes();
    this.classCodes = this._loadClassCodes();
    const expectedCode = (this.classCodes[kelas] || DEFAULT_CLASS_CODES[kelas] || '').trim().toUpperCase();
    if (!codeInput || codeInput !== expectedCode) {
      if (errEl) { errEl.textContent = 'Kode akses post-test tidak sesuai untuk kelas yang dipilih!'; errEl.classList.remove('hidden'); }
      this.sound.playErrorTone();
      return;
    }

    const expiredList = this._getExpiredNpms();
    if (expiredList.includes(npm)) {
      if (errEl) {
        errEl.textContent = `Waktu ujian untuk NPM ${npm} pada Post-Test Judul 6 telah habis dan akun terkunci. Tidak dapat mengerjakan ulang kecuali mendapat ACC / buka kunci dari Asisten Praktikum.`;
        errEl.classList.remove('hidden');
      }
      this.sound.playErrorTone();
      return;
    }

    const prevNpm = localStorage.getItem('osquest_j6_student_npm');
    const prevName = localStorage.getItem('osquest_j6_student_name');
    if (prevNpm && prevNpm !== npm && prevNpm !== 'ASPRAK-PREVIEW') {
      if (errEl) {
        errEl.textContent = `Perangkat ini sedang terikat sesi NPM ${prevNpm} (${prevName || '-'}). Tidak diperbolehkan berganti NPM pada perangkat yang sama tanpa ACC Asprak.`;
        errEl.classList.remove('hidden');
      }
      this.sound.playErrorTone();
      return;
    }
    const isDifferentUser = !prevNpm || prevNpm !== npm || prevName !== name;

    // Cek apakah ada sisa timer aktif untuk NPM ini agar refresh browser tidak me-reset waktu 30 menit
    const deadlines = this._getDeadlines();
    if (!isDifferentUser && deadlines[npm]) {
      const remaining = Math.floor((deadlines[npm] - Date.now()) / 1000);
      if (remaining <= 0) {
        if (!expiredList.includes(npm)) {
          expiredList.push(npm);
          this._setExpiredNpms(expiredList);
        }
        if (errEl) {
          errEl.textContent = `Waktu ujian untuk NPM ${npm} telah habis. Tidak dapat mengerjakan ulang kecuali di-ACC oleh Asprak.`;
          errEl.classList.remove('hidden');
        }
        this.sound.playErrorTone();
        return;
      }
      this.timerSeconds = remaining;
    } else {
      this.timerSeconds = 30 * 60;
      this._setDeadlineForNpm(npm, Date.now() + 30 * 60 * 1000);
    }

    this.student = { name, npm, class: kelas };
    localStorage.setItem('osquest_j6_student_name', name);
    localStorage.setItem('osquest_j6_student_npm', npm);
    localStorage.setItem('osquest_j6_student_class', kelas);
    if (errEl) errEl.classList.add('hidden');

    if (isDifferentUser) {
      this.quest.resetAll();
      this.vfs.initDefaultStructure();
      if (this.terminal) {
        this.terminal.clearScreen();
        this.terminal.history = [];
        this.terminal.historyIndex = -1;
        this.terminal.activeMultilineSession = null;
        this.terminal.activeNanoSession = null;
        this.terminal.activeMysqlSession = null;
        this.terminal.initJ6Filesystem();
      }
    }

    this._enterWorkspace();
  }

  _enterWorkspace() {
    document.getElementById('viewLoginScreen')?.classList.add('hidden');
    document.getElementById('viewWorkspace')?.classList.remove('hidden');

    if (!this.terminal) {
      this.terminal = new window.J6TerminalEngine(this.vfs, this.quest);
    } else {
      this.terminal.initJ6Filesystem();
      this.terminal.updatePromptDisplay();
      this.terminal.updateServiceBadges();
    }

    if (this.terminal.inputEl) this.terminal.inputEl.disabled = false;
    if (this.terminal.multilineInputEl) this.terminal.multilineInputEl.disabled = false;
    if (this.terminal.mysqlInputEl) this.terminal.mysqlInputEl.disabled = false;

    this.updateStudentHeader();
    this.startTimer();
    this.renderLevelMap();
    this.renderCurrentMission();
    this.renderFileTree();
    this.updateHeaderStats();
    this.syncAsprakRecord();
    if (window.OSQSecurity && typeof window.OSQSecurity.flushPendingViolations === 'function') {
      const cur = this.quest.getCurrentLevel();
      window.OSQSecurity.flushPendingViolations(this.student, 'Judul 6', cur ? `Level ${cur.id}` : 'Level 1');
    }
    this.sound.playSuccessTone();
  }

  _logoutToLogin() {
    this.isPreviewMode = false;
    const subEl = document.getElementById('headerLabSubtitle');
    if (subEl) subEl.textContent = 'Server & Layanan • Ubuntu Server';
    if (this.timerInterval) clearInterval(this.timerInterval);
    document.getElementById('viewLoginScreen')?.classList.remove('hidden');
    document.getElementById('viewWorkspace')?.classList.add('hidden');
    ['loginName', 'loginNPM', 'loginTestCode'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    document.getElementById('loginErrorMessage')?.classList.add('hidden');

    if (this.terminal) {
      if (this.terminal.activeMultilineSession) {
        this.terminal.multilineBoxEl?.classList.add('hidden');
        this.terminal.activeMultilineSession = null;
      }
      if (this.terminal.activeMysqlSession) {
        this.terminal.mysqlBoxEl?.classList.add('hidden');
        this.terminal.activeMysqlSession = null;
      }
      if (this.terminal.activeNanoSession) {
        this.terminal.closeNanoView();
      }
    }
  }

  startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.updateTimerDisplay();

    this.timerInterval = setInterval(() => {
      if (this.timerSeconds > 0) {
        this.timerSeconds--;
        this.updateTimerDisplay();
        if (this.timerSeconds === 300) this.sound.playPenaltyWarning();
      } else {
        clearInterval(this.timerInterval);
        this.sound.playPenaltyWarning();

        const expiredList = this._getExpiredNpms();
        if (this.student.npm && !expiredList.includes(this.student.npm)) {
          expiredList.push(this.student.npm);
          this._setExpiredNpms(expiredList);
        }
        this._setDeadlineForNpm(this.student.npm, null);

        if (this.terminal) {
          ['inputEl', 'multilineInputEl', 'mysqlInputEl'].forEach(k => {
            if (this.terminal[k]) {
              this.terminal[k].disabled = true;
              this.terminal[k].blur();
            }
          });
          if (this.terminal.activeMultilineSession) {
            this.terminal.multilineBoxEl?.classList.add('hidden');
            this.terminal.activeMultilineSession = null;
          }
          if (this.terminal.activeMysqlSession) {
            this.terminal.mysqlBoxEl?.classList.add('hidden');
            this.terminal.activeMysqlSession = null;
          }
          if (this.terminal.activeNanoSession) {
            this.terminal.closeNanoView();
          }
        }

        ['modalConfirmHint', 'modalIncompleteObjectives', 'modalVirtualBrowser', 'modalFileViewer', 'modalLevelComplete', 'modalFinalVictory'].forEach(id => {
          this.closeModal(id);
        });

        this.syncAsprakRecord();
        const finishedName = this.student.name || 'Praktikan';
        const finishedNpm = this.student.npm || '';

        alert(`⏰ WAKTU UJIAN 30 MENIT TELAH SELESAI!\n\nSeluruh jawaban dan nilai Post-Test Judul 6 Anda telah otomatis tersimpan dan dikirimkan ke Asisten Praktikum.\n\nSistem akan mengembalikan Anda ke halaman login.`);
        this._logoutToLogin();

        const errEl = document.getElementById('loginErrorMessage');
        if (errEl) {
          errEl.textContent = `⏰ Waktu ujian Post-Test 6 untuk ${finishedName} (${finishedNpm}) telah habis. Nilai akhir (${this.quest.getFinalAverageScore()} / 100) telah tersimpan dan terkirim ke Google Sheets Asprak.`;
          errEl.classList.remove('hidden');
        }
      }
    }, 1000);
  }

  updateTimerDisplay() {
    const el = document.getElementById('displayTimer');
    if (!el) return;
    const m = Math.floor(this.timerSeconds / 60);
    const s = this.timerSeconds % 60;
    el.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  // =========================================================================
  // Event Listeners
  // =========================================================================
  initEventListeners() {
    if (this._listenersInitialized) return;
    this._listenersInitialized = true;

    document.getElementById('btnToggleSound')?.addEventListener('click', () => this.sound.toggle());
    document.getElementById('btnLogoutStudent')?.addEventListener('click', () => {
      if (confirm('Apakah Anda yakin ingin keluar dari sesi Post-Test Judul 6?\nProgress pengerjaan akan tersimpan.')) {
        this._logoutToLogin();
      }
    });

    // Virtual Browser
    document.getElementById('btnOpenBrowser')?.addEventListener('click', () => {
      this._updateDynamicBrowserBookmark();
      const input = document.getElementById('browserUrlInput');
      this.renderVirtualBrowser(input ? input.value : 'http://192.168.1.50/');
      this.openModal('modalVirtualBrowser');
    });
    document.getElementById('closeBrowserModal')?.addEventListener('click', () => this.closeModal('modalVirtualBrowser'));
    document.getElementById('btnBrowserReload')?.addEventListener('click', () => {
      this.renderVirtualBrowser(document.getElementById('browserUrlInput')?.value);
    });
    document.getElementById('btnBrowserGo')?.addEventListener('click', () => {
      this.renderVirtualBrowser(document.getElementById('browserUrlInput')?.value);
    });
    document.getElementById('browserUrlInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.renderVirtualBrowser(e.target.value);
      }
    });
    document.getElementById('browserBookmarksBar')?.addEventListener('click', (e) => {
      const chip = e.target.closest('.bm-chip');
      if (chip && chip.dataset.url) {
        const input = document.getElementById('browserUrlInput');
        if (input) input.value = chip.dataset.url;
        this.renderVirtualBrowser(chip.dataset.url);
      }
    });

    // Portal Asprak
    document.getElementById('btnOpenAsprak')?.addEventListener('click', () => this.openAsprakPortal());
    document.getElementById('closeAsprakModal')?.addEventListener('click', () => this.closeModal('modalAsprakPortal'));
    document.getElementById('btnSubmitAsprakPin')?.addEventListener('click', () => this.verifyAsprakPin());
    document.getElementById('inputAsprakPin')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.verifyAsprakPin();
    });
    document.getElementById('closeAsprakDetail')?.addEventListener('click', () => this.closeModal('modalAsprakDetail'));
    document.getElementById('btnEnterAsprakPreview')?.addEventListener('click', () => this.enterAsprakPreviewMode());

    // Asprak Tabs
    const tabScores = document.getElementById('tabBtnScores');
    const tabCodes = document.getElementById('tabBtnCodes');
    const tabSheets = document.getElementById('tabBtnSheets');
    const paneScores = document.getElementById('paneScores');
    const paneCodes = document.getElementById('paneCodes');
    const paneSheets = document.getElementById('paneSheets');

    const switchTab = (t, p) => {
      [tabScores, tabCodes, tabSheets].forEach(el => el?.classList.remove('active'));
      [paneScores, paneCodes, paneSheets].forEach(el => el?.classList.add('hidden'));
      t?.classList.add('active');
      p?.classList.remove('hidden');
    };
    tabScores?.addEventListener('click', () => { switchTab(tabScores, paneScores); this.renderAsprakTable(); this.renderBarChart(); });
    tabCodes?.addEventListener('click', () => {
      switchTab(tabCodes, paneCodes);
      this._fetchRemoteClassCodes().then(() => this.renderClassCodeGrid());
      this.renderLockedNpmList();
    });
    tabSheets?.addEventListener('click', () => { switchTab(tabSheets, paneSheets); this.updateSheetsTabDisplay(); });

    // Google Sheets Actions
    document.getElementById('btnSaveSheetsUrl')?.addEventListener('click', () => this.saveSheetsWebhookUrl());
    document.getElementById('btnTestSheets')?.addEventListener('click', () => this.testGoogleSheetsConnection());
    document.getElementById('btnSyncAllToSheets')?.addEventListener('click', () => this.syncAllRecordsToGoogleSheets());
    document.getElementById('btnCopyAppsScript')?.addEventListener('click', () => {
      const snippet = document.getElementById('snippetAppsScript');
      if (snippet) {
        navigator.clipboard.writeText(snippet.textContent.trim()).then(() => {
          const btn = document.getElementById('btnCopyAppsScript');
          if (btn) {
            btn.textContent = '✓ Kode Disalin!';
            setTimeout(() => { btn.textContent = '📋 Salin Kode Apps Script'; }, 2500);
          }
        });
      }
    });

    // Asprak Filters & Exports
    document.getElementById('filterAsprakClass')?.addEventListener('change', () => { this.renderAsprakTable(); this.renderBarChart(); });
    document.getElementById('searchAsprakStudent')?.addEventListener('input', () => this.renderAsprakTable());
    document.getElementById('btnExportCsv')?.addEventListener('click', () => this.exportAsprakCsv());
    document.getElementById('btnExportExcel')?.addEventListener('click', () => this.exportAsprakExcel());
    document.getElementById('btnClearAsprakData')?.addEventListener('click', () => {
      if (confirm('Kosongkan seluruh rekap nilai Judul 6 dan buka kunci batas waktu NPM?')) {
        localStorage.removeItem('osquest_j6_asprak_records');
        localStorage.removeItem('osquest_j6_expired_npms');
        localStorage.removeItem('osquest_j6_deadlines');
        localStorage.removeItem('osquest_j6_student_npm');
        localStorage.removeItem('osquest_j6_student_name');
        this.syncAsprakRecord();
        this.renderAsprakTable();
        this.renderBarChart();
        this.renderLockedNpmList();
        alert('Rekap dan daftar blokir NPM Judul 6 telah dibersihkan.');
      }
    });

    document.getElementById('btnUnlockManualNpm')?.addEventListener('click', () => {
      const input = document.getElementById('inputManualUnlockNpm');
      const npmVal = (input?.value || '').trim();
      if (!npmVal) {
        alert('Masukkan NPM praktikan yang ingin di-ACC / dibuka kuncinya.');
        return;
      }
      this.unlockNpmByAsprak(npmVal);
      if (input) input.value = '';
    });

    // File Viewer & Tree
    document.getElementById('closeFileViewer')?.addEventListener('click', () => this.closeModal('modalFileViewer'));
    document.getElementById('btnRefreshTree')?.addEventListener('click', () => { this.renderFileTree(); this.sound.playSuccessTone(); });

    // Hints (4 actions for Level 1-4, or free materi for Level 5)
    document.getElementById('btnUnlockSingleMateri')?.addEventListener('click', () => {
      const curLvl = this.quest.getCurrentLevel();
      if (curLvl && curLvl.noPenaltyHints) {
        this.quest.unlockHintChoice(curLvl.id, 'all_materi');
        this.renderCurrentMission();
        return;
      }
      this.openHintConfirmModal('single_materi');
    });
    document.getElementById('btnUnlockSingleJawaban')?.addEventListener('click', () => this.openHintConfirmModal('single_jawaban'));
    document.getElementById('btnUnlockAllMateri')?.addEventListener('click', () => this.openHintConfirmModal('all_materi'));
    document.getElementById('btnUnlockAllJawaban')?.addEventListener('click', () => this.openHintConfirmModal('all_jawaban'));

    document.querySelectorAll('input[name="j6HintChoice"]').forEach(r => {
      r.addEventListener('change', () => this._syncHintModalView());
    });
    document.getElementById('btnCancelHint')?.addEventListener('click', () => this.closeModal('modalConfirmHint'));
    document.getElementById('closeConfirmHintModal')?.addEventListener('click', () => this.closeModal('modalConfirmHint'));
    document.getElementById('btnProceedHint')?.addEventListener('click', () => this._proceedUnlockHint());

    // Delegation inside objectivesList (hints & analysis textareas)
    const objListEl = document.getElementById('objectivesList');
    if (objListEl) {
      objListEl.addEventListener('click', (e) => {
        const btnMat = e.target.closest('.btn-obj-hint-materi');
        if (btnMat) {
          const curLvl = this.quest.getCurrentLevel();
          if (curLvl && curLvl.noPenaltyHints) {
            const rec = this.quest._getLevelHintRec(curLvl.id);
            if (!rec.materi.includes(btnMat.dataset.objId)) rec.materi.push(btnMat.dataset.objId);
            this.quest.saveState();
            this.renderCurrentMission();
            return;
          }
          this.openHintConfirmModal('single_materi', btnMat.dataset.objId);
          return;
        }
        const btnJaw = e.target.closest('.btn-obj-hint-jawaban');
        if (btnJaw) {
          this.openHintConfirmModal('single_jawaban', btnJaw.dataset.objId);
        }
      });

      objListEl.addEventListener('input', (e) => {
        const ta = e.target.closest('.obj-analysis-textarea');
        if (ta && ta.dataset.objId) {
          this.quest.setEssay(ta.dataset.objId, ta.value);
          this.evaluateQuestState(false);
          const statusEl = document.getElementById(`analysis_status_${ta.dataset.objId}`);
          const objEl = document.getElementById(`obj_${ta.dataset.objId}`);
          if (statusEl && objEl) {
            const isDone = objEl.classList.contains('done');
            statusEl.textContent = isDone
              ? `✓ Jawaban analisis tercatat & memenuhi kriteria (${ta.value.trim().length} karakter)`
              : `Ketik jawaban analisis Anda dengan jelas (${ta.value.trim().length} karakter)`;
            statusEl.className = `obj-analysis-status ${isDone ? 'valid' : ''}`;
          }
        }
      });
    }

    // Eval modal & Validate & Next
    document.getElementById('btnContinueWorking')?.addEventListener('click', () => this.closeModal('modalIncompleteObjectives'));
    document.getElementById('closeEvalModal')?.addEventListener('click', () => this.closeModal('modalIncompleteObjectives'));
    document.getElementById('btnManualValidate')?.addEventListener('click', () => this.handleManualValidate());

    document.getElementById('btnNextLevel')?.addEventListener('click', () => {
      if (this.quest.advanceToNextLevel()) {
        this.onLevelSwitched();
      } else {
        this.showFinalVictory();
      }
    });

    document.getElementById('btnProceedNextModal')?.addEventListener('click', () => {
      this.closeModal('modalLevelComplete');
      if (this.quest.advanceToNextLevel()) {
        this.onLevelSwitched();
      } else {
        this.showFinalVictory();
      }
    });

    document.getElementById('btnCloseCert')?.addEventListener('click', () => this.closeModal('modalFinalVictory'));
    document.getElementById('btnSubmitLevel6Quiz')?.addEventListener('click', () => this.handleSubmitLevel6Quiz());

    // Terminal events
    window.addEventListener('osquest_command_executed', () => {
      this.evaluateQuestState(false);
      this.renderFileTree();
    });
    window.addEventListener('osquest_vfs_changed', () => {
      this.renderFileTree();
      this.evaluateQuestState(false);
    });
  }

  // =========================================================================
  // Header, Level Pills & Mission Rendering
  // =========================================================================
  updateStudentHeader() {
    const nameEl = document.getElementById('displayStudentName');
    const npmEl = document.getElementById('displayStudentNPM');
    if (nameEl) nameEl.textContent = this.student.name;
    if (npmEl) npmEl.textContent = `NPM: ${this.student.npm || '-'} • ${this.student.class}`;
  }

  updateHeaderStats() {
    const lvl = this.quest.getCurrentLevel();
    const total600 = this.quest.getTotalSixHundred();
    const avg100 = this.quest.getFinalAverageScore();
    const totalPen = this.quest.getTotalPenalty();

    const lvlBadge = document.getElementById('currentLevelNumberBadge');
    if (lvlBadge) lvlBadge.textContent = `${lvl.id} / 6`;

    const sixEl = document.getElementById('totalSixHundredBadge');
    if (sixEl) sixEl.textContent = `${total600} / 600`;

    const scoreEl = document.getElementById('totalScoreBadge');
    if (scoreEl) scoreEl.textContent = `${avg100} / 100`;

    const penEl = document.getElementById('penaltyScoreBadge');
    if (penEl) penEl.textContent = `-${totalPen}`;

    const counterEl = document.getElementById('unlockedLevelCounter');
    if (counterEl) counterEl.textContent = `${this.quest.getCompletedLevelsCount()} / 6 Level Selesai`;

    const lvlCurr = document.getElementById('lvlScoreCurr');
    if (lvlCurr) lvlCurr.textContent = this.quest.getLevelNetScore(lvl.id);
    const lvlPen = document.getElementById('lvlPenaltyCurr');
    if (lvlPen) lvlPen.textContent = `-${this.quest.getLevelPenalty(lvl.id)}`;
  }

  renderLevelMap() {
    const container = document.getElementById('levelPillsContainer');
    if (!container) return;
    container.innerHTML = '';

    this.quest.levels.forEach((lvl, idx) => {
      const isCompleted = this.quest.isLevelComplete(lvl.id);
      const isUnlocked = this.quest.isLevelUnlocked(lvl.id);
      const isActive = idx === this.quest.currentLevelIndex;

      const pill = document.createElement('div');
      const classes = ['level-pill'];
      if (isActive) classes.push('active');
      if (isCompleted) classes.push('completed');
      if (!isUnlocked) classes.push('locked');
      pill.className = classes.join(' ');
      pill.title = isUnlocked ? lvl.title : `Level ${lvl.id} — Terkunci. Selesaikan level sebelumnya.`;
      pill.innerHTML = isCompleted ? '<span>✓</span>' : (!isUnlocked ? '<span>🔒</span>' : `<span>${lvl.id}</span>`);

      if (isUnlocked) {
        pill.style.cursor = 'pointer';
        pill.addEventListener('click', () => {
          this.quest.selectLevel(lvl.id);
          this.onLevelSwitched();
        });
      } else {
        pill.style.cursor = 'not-allowed';
        pill.style.opacity = '0.4';
        pill.addEventListener('click', () => {
          alert('🔒 Level ini terkunci!\nSelesaikan level sebelumnya terlebih dahulu untuk membuka level ini.');
        });
      }
      container.appendChild(pill);
    });
  }

  renderCurrentMission() {
    const lvl = this.quest.getCurrentLevel();
    const isCompleted = this.quest.isLevelComplete(lvl.id);

    const titleEl = document.getElementById('missionTitle');
    const descEl = document.getElementById('missionDesc');
    const xpBadge = document.getElementById('missionXpBadge');
    if (titleEl) titleEl.textContent = lvl.title;
    if (descEl) {
      let domainHint = '';
      if (lvl.id === 5 && this.student.npm) {
        const slugName = (this.student.name || 'praktikan').trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, '');
        domainHint = `<div style="margin-top:6px;font-size:11.5px;color:#38bdf8;">🌐 Domain lokal Anda: <code>${slugName}-${this.student.npm}.local</code> • File kelas: <code>Tugas_Akhir/kelas-${(this.student.class || 'PSO A').replace('PSO ', '')}-...</code></div>`;
      }
      descEl.innerHTML = `
        <div style="background: rgba(0,0,0,0.3); border-left: 3px solid var(--ubuntu-orange); padding: 8px 12px; margin-bottom: 10px; border-radius: 4px;">
          <strong style="color: var(--ubuntu-orange);">Kasus:</strong> ${lvl.case}
          ${domainHint}
        </div>
      `;
    }
    if (xpBadge) xpBadge.textContent = `${lvl.badge} • ${lvl.points} Poin`;

    // Toggle Terminal vs Level 6 Quiz
    const termWin = document.getElementById('terminalWindow');
    const quizWin = document.getElementById('level6QuizWindow');
    if (lvl.isQuizLevel) {
      termWin?.classList.add('hidden');
      quizWin?.classList.remove('hidden');
      this.renderLevel6Quiz();
    } else {
      termWin?.classList.remove('hidden');
      quizWin?.classList.add('hidden');
    }

    const statusChip = document.getElementById('missionStatusChip');
    const statusText = document.getElementById('missionStatusText');
    const btnNext = document.getElementById('btnNextLevel');
    if (statusChip && statusText) {
      if (isCompleted) {
        statusChip.style.background = 'rgba(16, 185, 129, 0.2)';
        statusChip.style.color = '#10B981';
        statusText.textContent = 'SELESAI ✓';
        btnNext?.classList.remove('hidden');
      } else {
        statusChip.style.background = 'rgba(233, 84, 32, 0.15)';
        statusChip.style.color = 'var(--ubuntu-orange)';
        statusText.textContent = 'LEVEL AKTIF';
        btnNext?.classList.add('hidden');
      }
    }

    const valBtnText = document.getElementById('btnManualValidateText');
    if (valBtnText) {
      valBtnText.textContent = lvl.isQuizLevel ? 'Kumpulkan & Nilai Level 6' : 'Kumpulkan & Evaluasi Level Ini';
    }

    // Render Objectives
    const listEl = document.getElementById('objectivesList');
    if (listEl) {
      listEl.innerHTML = '';
      const doneObjs = this.quest.completedObjectivesByLevel[lvl.id] || [];

      lvl.objectives.forEach(obj => {
        const isDone = doneObjs.includes(obj.id);
        const matUnlocked = !lvl.noHints && this.quest.isHintUnlocked(lvl.id, obj.id, 'materi');
        const jawUnlocked = !lvl.noHints && !lvl.noPenaltyHints && this.quest.isHintUnlocked(lvl.id, obj.id, 'jawaban');

        const li = document.createElement('li');
        li.className = `objective-item ${isDone ? 'done' : ''}`;
        li.id = `obj_${obj.id}`;

        let inlineBtns = '';
        if (!lvl.noHints && obj.hintMateri) {
          inlineBtns = `<div class="obj-hint-inline-actions">`;
          if (!matUnlocked) {
            inlineBtns += `<button type="button" class="btn-obj-hint-materi" data-obj-id="${obj.id}" title="${lvl.noPenaltyHints ? 'Petunjuk Materi Gratis (0 Poin)' : 'Petunjuk Materi (-5 Poin)'}">📘 ${lvl.noPenaltyHints ? 'Materi' : '-5'}</button>`;
          }
          if (!lvl.noPenaltyHints && !jawUnlocked && (obj.hintJawaban || obj._hj)) {
            inlineBtns += `<button type="button" class="btn-obj-hint-jawaban" data-obj-id="${obj.id}" title="Petunjuk Jawaban (-15 Poin)">🔑 -15</button>`;
          }
          inlineBtns += `</div>`;
        }

        let calloutHtml = '';
        if (matUnlocked && obj.hintMateri) {
          calloutHtml += `<div class="obj-hint-callout" style="border-color:rgba(245,158,11,0.4);"><span class="obj-hint-icon">📘</span><div class="obj-hint-text"><strong>Materi:</strong> ${this._escapeHtml(obj.hintMateri)}</div></div>`;
        }
        const decodedJaw = jawUnlocked ? this.quest.getDecodedHintJawaban(obj) : '';
        if (jawUnlocked && decodedJaw) {
          calloutHtml += `<div class="obj-hint-callout"><span class="obj-hint-icon">🔑</span><div class="obj-hint-text"><strong>Jawaban:</strong> <code>${this._escapeHtml(decodedJaw)}</code></div></div>`;
        }

        let analysisHtml = '';
        if (obj.needsAnalysis) {
          const savedVal = this.quest.essays[obj.id] || '';
          analysisHtml = `
            <div class="obj-analysis-wrap">
              <div class="obj-analysis-label">
                <span>✍️ ${obj.analysisPrompt || 'Tuliskan penjelasan/analisis Anda:'}</span>
              </div>
              <textarea class="obj-analysis-textarea" data-obj-id="${obj.id}" placeholder="Ketik penjelasan/analisis Anda di sini...">${this._escapeHtml(savedVal)}</textarea>
              <div class="obj-analysis-status ${isDone ? 'valid' : ''}" id="analysis_status_${obj.id}">
                ${isDone ? `✓ Penjelasan tercatat (${savedVal.trim().length} karakter)` : 'Isi penjelasan sesuai hasil pengujian & konsep materi.'}
              </div>
            </div>
          `;
        }

        li.innerHTML = `
          <div class="obj-checkbox">${isDone ? '✓' : ''}</div>
          <div class="obj-text">
            <div class="obj-title-row">
              <span>${obj.desc}</span>
              ${inlineBtns}
            </div>
            ${calloutHtml}
            ${analysisHtml}
          </div>
        `;
        listEl.appendChild(li);
      });
    }

    this.renderHintBox(lvl);
    this.updateHeaderStats();
  }

  _escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // =========================================================================
  // Dual-Tier Hint Box & Modal
  // =========================================================================
  renderHintBox(lvl) {
    const container = document.getElementById('hintCardContainer');
    if (!container) return;

    if (lvl.noHints) {
      container.classList.add('hidden');
      return;
    }
    container.classList.remove('hidden');

    const warningText = document.getElementById('hintWarningText');
    const btnGroup = document.getElementById('hintBtnGroup');
    const btnMat = document.getElementById('btnUnlockSingleMateri');
    const btnJaw = document.getElementById('btnUnlockSingleJawaban');
    const btnAllMat = document.getElementById('btnUnlockAllMateri');
    const btnAllJaw = document.getElementById('btnUnlockAllJawaban');
    const boxRev = document.getElementById('hintRevealedBox');
    const revTitle = document.getElementById('hintRevealedTitle');
    const codeBlock = document.getElementById('hintCodeBlock');

    if (lvl.noPenaltyHints) {
      if (warningText) warningText.innerHTML = `Level 5 menyediakan <strong>Petunjuk Materi Gratis (0 Poin penalti)</strong>.`;
      btnJaw?.classList.add('hidden');
      btnAllMat?.classList.add('hidden');
      btnAllJaw?.classList.add('hidden');
      if (btnMat) {
        btnMat.classList.remove('hidden');
        btnMat.innerHTML = `<span>📘 Buka Petunjuk Materi Level 5 (Gratis)</span>`;
      }
      const rec = this.quest._getLevelHintRec(lvl.id);
      if (rec.allMateri) {
        btnGroup?.classList.add('hidden');
        boxRev?.classList.remove('hidden');
        if (revTitle) revTitle.textContent = '📖 Petunjuk Materi Level 5:';
        if (codeBlock) codeBlock.textContent = lvl.hint;
      } else {
        btnGroup?.classList.remove('hidden');
        boxRev?.classList.add('hidden');
      }
      return;
    }

    // Levels 1-4
    if (warningText) {
      warningText.innerHTML = `Materi: <span class="text-amber font-bold">-5</span> (Semua <span class="text-amber font-bold">-20</span>) &bull; Jawaban: <span class="text-danger font-bold">-15</span> (Semua <span class="text-danger font-bold">-30</span>)`;
    }
    btnGroup?.classList.remove('hidden');
    [btnMat, btnJaw, btnAllMat, btnAllJaw].forEach(b => b?.classList.remove('hidden'));
    if (btnMat) btnMat.innerHTML = `<span>📘 Petunjuk Materi (-5)</span>`;

    const rec = this.quest._getLevelHintRec(lvl.id);
    if (rec.allMateri) btnAllMat?.classList.add('hidden');
    if (rec.allJawaban) btnAllJaw?.classList.add('hidden');

    const pen = this.quest.getLevelPenalty(lvl.id);
    if (pen > 0) {
      boxRev?.classList.remove('hidden');
      if (revTitle) revTitle.textContent = `📖 Ringkasan Petunjuk Terbuka (Penalti Level ${lvl.id}: -${pen} Poin)`;
      const lines = [];
      lvl.objectives.forEach((o, i) => {
        if (this.quest.isHintUnlocked(lvl.id, o.id, 'materi')) {
          lines.push(`[${lvl.id}.${i + 1} Materi] ${o.hintMateri}`);
        }
        if (this.quest.isHintUnlocked(lvl.id, o.id, 'jawaban')) {
          lines.push(`[${lvl.id}.${i + 1} Jawaban] ${this.quest.getDecodedHintJawaban(o)}`);
        }
      });
      if (codeBlock) codeBlock.textContent = lines.join('\n');
    } else {
      boxRev?.classList.add('hidden');
    }
  }

  openHintConfirmModal(defaultKind = 'single_materi', targetObjId = null) {
    const curLvl = this.quest.getCurrentLevel();
    if (!curLvl || curLvl.noHints || curLvl.noPenaltyHints) return;

    const sel = document.getElementById('modalSelectObjective');
    if (sel) {
      sel.innerHTML = '';
      curLvl.objectives.forEach((obj, idx) => {
        const opt = document.createElement('option');
        opt.value = obj.id;
        const cleanDesc = obj.desc.replace(/<[^>]*>/g, '');
        opt.textContent = `${cleanDesc.substring(0, 56)}${cleanDesc.length > 56 ? '...' : ''}`;
        sel.appendChild(opt);
      });
      if (targetObjId) sel.value = targetObjId;
    }

    const radioMap = {
      single_materi: 'radioSingleMateri',
      single_jawaban: 'radioSingleJawaban',
      all_materi: 'radioAllMateri',
      all_jawaban: 'radioAllJawaban'
    };
    const r = document.getElementById(radioMap[defaultKind] || 'radioSingleMateri');
    if (r) r.checked = true;

    this._syncHintModalView();
    this.openModal('modalConfirmHint');
  }

  _syncHintModalView() {
    const selected = document.querySelector('input[name="j6HintChoice"]:checked')?.value || 'single_materi';
    const soalWrap = document.getElementById('hintSoalSelectWrap');
    const badge = document.getElementById('hintPenaltyBadge');
    const proceed = document.getElementById('btnProceedHint');

    if (soalWrap) {
      soalWrap.style.display = (selected === 'single_materi' || selected === 'single_jawaban') ? 'block' : 'none';
    }

    const cards = {
      single_materi: 'cardOptSingleMateri',
      single_jawaban: 'cardOptSingleJawaban',
      all_materi: 'cardOptAllMateri',
      all_jawaban: 'cardOptAllJawaban'
    };
    Object.entries(cards).forEach(([k, id]) => {
      document.getElementById(id)?.classList.toggle('active', k === selected);
    });

    const costMap = {
      single_materi: '-5 POIN',
      single_jawaban: '-15 POIN',
      all_materi: '-20 POIN',
      all_jawaban: '-30 POIN'
    };
    if (badge) badge.innerHTML = `KONSEKUENSI PENALTI: <strong>${costMap[selected]}</strong>`;
    if (proceed) proceed.textContent = `Ya, Buka Petunjuk (${costMap[selected]})`;
  }

  _proceedUnlockHint() {
    const curLvl = this.quest.getCurrentLevel();
    if (!curLvl) return;
    const selected = document.querySelector('input[name="j6HintChoice"]:checked')?.value || 'single_materi';
    const objId = document.getElementById('modalSelectObjective')?.value || null;

    this.quest.unlockHintChoice(curLvl.id, selected, objId);
    this.sound.playPenaltyWarning();
    this.renderCurrentMission();
    this.updateHeaderStats();
    this.syncAsprakRecord();
    this.closeModal('modalConfirmHint');
  }

  // =========================================================================
  // Level Evaluation & Level 6 Quiz
  // =========================================================================
  onLevelSwitched() {
    this.renderLevelMap();
    this.renderCurrentMission();
    this.updateHeaderStats();
    this.evaluateQuestState(false);
  }

  handleManualValidate() {
    const lvl = this.quest.getCurrentLevel();
    if (lvl && lvl.isQuizLevel) {
      this.handleSubmitLevel6Quiz();
      return;
    }
    this.evaluateQuestState(true);
  }

  evaluateQuestState(manualTrigger = false) {
    const lvl = this.quest.getCurrentLevel();
    if (!lvl || lvl.isQuizLevel) return;

    const termState = this.terminal ? this.terminal.state : {};
    const extra = {
      mysqlState: this.terminal ? this.terminal.mysqlState : null,
      student: this.student,
      essays: this.quest.essays,
      browserHistory: this.quest.browserHistory,
      quizSubmitted: this.quest.quizSubmitted
    };
    const evalRes = this.quest.evaluateCurrentLevel(this.vfs, termState, extra);

    evalRes.objResults.forEach(r => {
      const itemEl = document.getElementById(`obj_${r.id}`);
      if (itemEl) {
        if (r.passed) {
          if (!itemEl.classList.contains('done')) {
            itemEl.classList.add('done');
            const box = itemEl.querySelector('.obj-checkbox');
            if (box) box.innerHTML = '✓';
            this.sound.playObjectiveDone();
          }
        } else {
          itemEl.classList.remove('done');
          const box = itemEl.querySelector('.obj-checkbox');
          if (box) box.innerHTML = '';
        }
      }
    });

    this.updateHeaderStats();
    this.syncAsprakRecord();

    if (evalRes.allDone) {
      document.getElementById('btnNextLevel')?.classList.remove('hidden');
      if (manualTrigger) {
        this.sound.playLevelVictory();
        const curLvl = evalRes.currentLevel;
        const lvlNet = this.quest.getLevelNetScore(curLvl.id);
        const avg100 = this.quest.getFinalAverageScore();

        document.getElementById('congratsLevelTitle').textContent = curLvl.title;
        document.getElementById('congratsXpVal').textContent = `${lvlNet} / 100`;
        document.getElementById('congratsXpUnit').textContent = `SKOR LEVEL INI (NILAI AKHIR SEMENTARA: ${avg100} / 100)`;
        document.getElementById('congratsMessage').textContent = `Luar biasa! Seluruh instruksi & analisis pada ${curLvl.title} telah terpenuhi.`;

        const nextBtn = document.getElementById('btnProceedNextModal');
        if (nextBtn) {
          nextBtn.textContent = evalRes.hasNext ? 'Lanjut ke Level Berikutnya →' : 'Lihat Rekap Nilai Akhir 🎓';
        }
        this.openModal('modalLevelComplete');
      }
    } else if (manualTrigger) {
      this.sound.playErrorTone();
      const curLvl = evalRes.currentLevel;
      const modalTitle = document.getElementById('evalModalTitle');
      if (modalTitle) modalTitle.textContent = `Evaluasi Tugas: ${curLvl.title}`;
      const listEl = document.getElementById('evalChecklistDetails');
      if (listEl) {
        listEl.innerHTML = '';
        evalRes.objResults.forEach(r => {
          const objDef = curLvl.objectives.find(o => o.id === r.id);
          const row = document.createElement('div');
          row.className = `eval-item-row ${r.passed ? 'is-done' : 'is-unmet'}`;
          row.innerHTML = `
            <span class="eval-status-icon">${r.passed ? '✅' : '❌'}</span>
            <div class="eval-item-desc">
              <div><strong>${objDef ? objDef.desc : r.id}</strong></div>
              <div style="font-size:11px;opacity:0.85">${r.passed ? 'Status: Terpenuhi' : 'Status: Belum Terpenuhi — Selesaikan perintah terminal / kolom analisis terkait'}</div>
            </div>
          `;
          listEl.appendChild(row);
        });
      }
      this.openModal('modalIncompleteObjectives');
    }
  }

  renderLevel6Quiz() {
    const container = document.getElementById('quizQuestionsContainer');
    if (!container) return;
    container.innerHTML = '';

    const seedKey = (this.student && this.student.npm) ? `${this.student.npm}_j6` : 'guest_j6';
    const shuffled = this.quest.getShuffledQuizQuestions(seedKey);

    shuffled.forEach(q => {
      const chosenOrig = this.quest.quizAnswers[q.num] || '';
      const card = document.createElement('div');
      card.className = `quiz-q-card ${chosenOrig ? 'answered' : ''}`;
      card.id = `quizCard_${q.num}`;

      let optsHtml = '';
      ['A', 'B', 'C', 'D'].forEach(letter => {
        const origLetter = q.optionMap[letter];
        const checked = chosenOrig === origLetter ? 'checked' : '';
        const selectedCls = chosenOrig === origLetter ? 'selected' : '';
        optsHtml += `
          <label class="quiz-opt-label ${selectedCls}">
            <input type="radio" name="j6_q_${q.num}" value="${letter}" ${checked} ${this.quest.quizSubmitted ? 'disabled' : ''}>
            <span><strong>${letter}.</strong> ${this._escapeHtml(q.displayOptions[letter])}</span>
          </label>
        `;
      });

      card.innerHTML = `
        <span class="quiz-q-num">Soal ${q.displayIndex} • 5 Poin</span>
        <div class="quiz-q-text">${this._escapeHtml(q.question)}</div>
        <div class="quiz-options-list">${optsHtml}</div>
      `;

      card.querySelectorAll(`input[name="j6_q_${q.num}"]`).forEach(radio => {
        radio.addEventListener('change', (e) => {
          const origLetter = q.optionMap[e.target.value];
          this.quest.setQuizAnswer(q.num, origLetter);
          card.classList.add('answered');
          card.querySelectorAll('.quiz-opt-label').forEach(lbl => lbl.classList.remove('selected'));
          e.target.closest('.quiz-opt-label')?.classList.add('selected');
          this._updateQuizProgressPill();
        });
      });

      container.appendChild(card);
    });

    const btnSub = document.getElementById('btnSubmitLevel6Quiz');
    if (btnSub) {
      btnSub.textContent = this.quest.quizSubmitted ? `✓ Sudah Dikumpulkan (Skor: ${this.quest.quizScore}/100) — Lihat Rekap` : '✅ Kumpulkan & Nilai Level 6';
    }
    this._updateQuizProgressPill();
  }

  _updateQuizProgressPill() {
    const answered = Object.keys(this.quest.quizAnswers).length;
    const el = document.getElementById('quizProgressPill');
    if (el) el.textContent = `${answered} / ${this.quest.questions.length} Terjawab`;
  }

  async handleSubmitLevel6Quiz() {
    if (this.quest.quizSubmitted) {
      this.showFinalVictory();
      return;
    }

    const answered = Object.keys(this.quest.quizAnswers).length;
    if (answered < 20) {
      if (!confirm(`Anda baru menjawab ${answered} dari 20 soal.\nSoal yang tidak dijawab bernilai 0 poin.\nYakin ingin mengumpulkan Level 6 sekarang?`)) {
        return;
      }
    }

    const res = await this.quest.submitLevel6Quiz();
    this.sound.playLevelVictory();
    this.renderLevelMap();
    this.renderCurrentMission();
    this.updateHeaderStats();
    this.syncAsprakRecord();

    alert(`🎯 Level 6 Selesai!\nJawaban Benar: ${res.correct} / ${res.total}\nSkor Level 6: ${res.score} / 100\n\nTotal 6 Level: ${this.quest.getTotalSixHundred()} / 600\nNilai Akhir Post-Test 6: ${this.quest.getFinalAverageScore()} / 100`);
    this.showFinalVictory();
  }

  showFinalVictory() {
    document.getElementById('certStudentName').textContent = this.student.name;
    document.getElementById('certStudentNPM').textContent = `NPM: ${this.student.npm || '-'} • ${this.student.class}`;

    const grid = document.getElementById('certBreakdownGrid');
    if (grid) {
      grid.innerHTML = this.quest.levels.map(l => {
        const net = this.quest.getLevelNetScore(l.id);
        const pen = this.quest.getLevelPenalty(l.id);
        return `<div class="cert-lvl-chip"><strong>Level ${l.id}</strong><span>${net} / 100</span>${pen > 0 ? `<small style="color:#f87171;display:block">Penalti: -${pen}</small>` : ''}</div>`;
      }).join('');
    }

    document.getElementById('certTotalScore').textContent =
      `TOTAL: ${this.quest.getTotalSixHundred()} / 600 • NILAI AKHIR: ${this.quest.getFinalAverageScore()} / 100`;
    document.getElementById('certTimestamp').textContent =
      `Selesai: ${new Date().toLocaleDateString('id-ID', { dateStyle: 'full' })}`;

    this.openModal('modalFinalVictory');
  }

  // =========================================================================
  // Virtual File Tree & File Viewer
  // =========================================================================
  renderFileTree() {
    const treeContainer = document.getElementById('virtualFileTree');
    if (!treeContainer) return;
    treeContainer.innerHTML = '';

    const buildFromPath = (absPath, label) => {
      const node = this.vfs.getNode(absPath);
      if (!node) return null;
      const walk = (n, p, customName) => {
        const obj = {
          name: customName || n.name || p,
          path: p,
          type: n.type,
          children: []
        };
        if (n.type === 'dir') {
          Object.keys(n.children).sort().forEach(k => {
            const childPath = p === '/' ? `/${k}` : `${p}/${k}`;
            obj.children.push(walk(n.children[k], childPath));
          });
        }
        return obj;
      };
      return walk(node, absPath, label);
    };

    const roots = [
      buildFromPath('/var/www/html', '/var/www/html'),
      buildFromPath('/etc/hosts', '/etc/hosts'),
      buildFromPath('/var/log/squid/access.log', '/var/log/squid/access.log'),
      buildFromPath('/home/praktikan', '~ (/home/praktikan)')
    ].filter(Boolean);

    const renderNode = (node, depth = 0) => {
      const div = document.createElement('div');
      div.className = `tree-node ${node.type === 'dir' ? 'is-dir' : 'is-file'}`;
      div.style.paddingLeft = `${depth * 14 + 6}px`;
      const icon = node.type === 'dir' ? '📁' : '📄';
      div.innerHTML = `<span class="tree-icon">${icon}</span> <span>${this._escapeHtml(node.name)}</span>`;
      if (node.type === 'file') {
        div.title = `Klik untuk lihat isi: ${node.path}`;
        div.addEventListener('click', () => this.inspectFile(node.path));
      }
      treeContainer.appendChild(div);
      node.children.forEach(c => renderNode(c, depth + 1));
    };

    roots.forEach(r => renderNode(r, 0));
  }

  inspectFile(pathStr) {
    const node = this.vfs.getNode(pathStr);
    if (!node) return;
    document.getElementById('inspectFileName').textContent = node.name;
    document.getElementById('inspectFilePath').textContent = `Path: ${pathStr}`;
    document.getElementById('inspectFileSize').textContent = `${node.content ? node.content.length : 0} bytes`;
    document.getElementById('inspectFileContent').textContent = node.content || '(Berkas kosong)';
    this.openModal('modalFileViewer');
  }

  // =========================================================================
  // Interactive Virtual Browser (Apache, /etc/hosts, Percobaan-Judul6)
  // =========================================================================
  _updateDynamicBrowserBookmark() {
    const bar = document.getElementById('browserBookmarksBar');
    if (!bar) return;
    const oldDyn = document.getElementById('bmDynamicNpm');
    if (oldDyn) oldDyn.remove();
    if (this.student.npm) {
      const slug = (this.student.name || 'praktikan').trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, '');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bm-chip';
      btn.id = 'bmDynamicNpm';
      btn.dataset.url = `http://${slug}-${this.student.npm}.local/`;
      btn.textContent = `http://${slug}-${this.student.npm}.local/`;
      bar.appendChild(btn);
    }
  }

  renderVirtualBrowser(rawUrl = 'http://192.168.1.50/') {
    const vp = document.getElementById('browserViewport');
    if (!vp || !this.terminal) return;

    let url = (rawUrl || 'http://192.168.1.50/').trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) url = 'http://' + url;
    const inputEl = document.getElementById('browserUrlInput');
    if (inputEl) inputEl.value = url;

    const target = this.terminal.resolveWebTarget(url);
    if (target.error) {
      this.quest.recordBrowserVisit(url, false);
      vp.innerHTML = `
        <div class="browser-error-state">
          <div class="err-icon">🌐❌</div>
          <h3>This site can’t be reached</h3>
          <p>Server DNS tidak dapat menemukan alamat <strong>${this._escapeHtml(url)}</strong>. Pastikan domain sudah dipetakan di <code>/etc/hosts</code>.</p>
          <span class="err-code">DNS_PROBE_FINISHED_NXDOMAIN</span>
        </div>
      `;
      return;
    }

    if (target.isLocalHost && !this.terminal.state.apacheRunning) {
      this.quest.recordBrowserVisit(url, false);
      vp.innerHTML = `
        <div class="browser-error-state">
          <div class="err-icon">🌐⚠️</div>
          <h3>This site can't be reached</h3>
          <p><strong>${this._escapeHtml(target.hostname)}</strong> refused to connect. Layanan web server Apache2 sedang berhenti (stopped).</p>
          <span class="err-code">ERR_CONNECTION_REFUSED</span>
        </div>
      `;
      return;
    }

    const node = target.isLocalHost ? this.terminal.findHtmlForWebPath(target.pathname) : null;
    if (target.isLocalHost && !node) {
      this.quest.recordBrowserVisit(url, false);
      vp.innerHTML = `
        <div class="browser-error-state">
          <div class="err-icon">404</div>
          <h3>404 Not Found</h3>
          <p>Direktori atau berkas <code>/var/www/html${this._escapeHtml(target.pathname)}</code> tidak ditemukan di server Apache.</p>
          <span class="err-code">HTTP 404 Not Found</span>
        </div>
      `;
      return;
    }

    this.quest.recordBrowserVisit(url, true);
    this.terminal.vfs.appendFile('/var/log/apache2/access.log', `192.168.1.10 - - [01/Dec/2026:08:40:00 +0700] "GET ${target.pathname} HTTP/1.1" 200 2048 "-" "VirtualBrowser/1.0"`);

    const htmlBody = node && node.content
      ? node.content
      : `<h1>Example Domain</h1><p>External page loaded via Virtual Browser.</p>`;

    vp.style.padding = '0';
    vp.innerHTML = `
      <div style="background:#0f172a;color:#94a3b8;padding:6px 12px;font-size:11px;border-bottom:1px solid #334155;display:flex;justify-content:space-between;flex-shrink:0;">
        <span>✅ HTTP/1.1 200 OK • Host: <strong style="color:#38bdf8">${this._escapeHtml(target.hostname)}</strong> (${this._escapeHtml(target.mappedIp)})</span>
        <span>${node ? `File: ${this._escapeHtml(node.name)}` : 'External'}</span>
      </div>
      <iframe id="virtualBrowserFrame" sandbox="allow-scripts" style="width:100%;flex:1;min-height:480px;border:0;background:#ffffff;display:block;"></iframe>
    `;
    const frame = document.getElementById('virtualBrowserFrame');
    if (frame) frame.srcdoc = htmlBody;

    this.evaluateQuestState(false);
  }

  // =========================================================================
  // Portal Asprak, Records, Bar Chart, Detail, Export & Google Sheets
  // =========================================================================
  openAsprakPortal() {
    const authView = document.getElementById('asprakAuthView');
    const dashView = document.getElementById('asprakDashboardView');
    if (this.isAsprakAuthenticated) {
      authView?.classList.add('hidden');
      dashView?.classList.remove('hidden');
      this.renderAsprakTable();
      this.renderBarChart();
    } else {
      authView?.classList.remove('hidden');
      dashView?.classList.add('hidden');
      const pinIn = document.getElementById('inputAsprakPin');
      if (pinIn) pinIn.value = '';
      document.getElementById('asprakPinError')?.classList.add('hidden');
    }
    this.openModal('modalAsprakPortal');
  }

  getMasterPinHash() {
    return localStorage.getItem('ltd_asprak_master_pin_hash') || ASPRAK_MASTER_PIN_HASH;
  }

  async verifyAsprakPin() {
    const pinIn = document.getElementById('inputAsprakPin');
    const errEl = document.getElementById('asprakPinError');
    const entered = pinIn ? pinIn.value.trim() : '';
    const enteredHash = entered && window.OSQSecurity ? await window.OSQSecurity.sha256Hex(entered) : '';
    if (enteredHash && enteredHash === this.getMasterPinHash()) {
      this.isAsprakAuthenticated = true;
      errEl?.classList.add('hidden');
      document.getElementById('asprakAuthView')?.classList.add('hidden');
      document.getElementById('asprakDashboardView')?.classList.remove('hidden');

      this.renderAsprakTable();
      this.renderBarChart();
      this.renderClassCodeGrid();
      this.renderLockedNpmList();
      this.updateSheetsTabDisplay();
      this.sound.playSuccessTone();
    } else {
      this.sound.playErrorTone();
      if (errEl) {
        errEl.textContent = 'PIN Master salah! Khusus Asisten Laboratorium Teknik Digital.';
        errEl.classList.remove('hidden');
      }
      if (pinIn) pinIn.value = '';
    }
  }

  enterAsprakPreviewMode() {
    if (!this.isAsprakAuthenticated) return;
    this.isPreviewMode = true;
    this.student = { name: 'Asisten Praktikum (Uji Coba)', npm: 'ASPRAK-PREVIEW', class: 'PSO A' };
    this.quest.unlockedLevels = this.quest.levels.map(l => l.id);
    this.quest.saveState();
    this.timerSeconds = 99 * 60;
    this.closeModal('modalAsprakPortal');
    this._enterWorkspace();
    const subEl = document.getElementById('headerLabSubtitle');
    if (subEl) subEl.textContent = '🧪 MODE UJI COBA ASPRAK (Semua Level Terbuka • Nilai Tidak Disimpan)';
  }

  syncAsprakRecord() {
    if (this.isPreviewMode || !this.student.npm) return;
    const records = this.getAsprakRecords();
    const curLvl = this.quest.getCurrentLevel();
    const levelBreakdown = this.quest.levels.map(l => `L${l.id}:${this.quest.getLevelNetScore(l.id)}`).join(' | ');
    const allFinished = this.quest.getCompletedLevelsCount() >= 6;

    const recordObj = {
      name: this.student.name,
      npm: this.student.npm,
      class: this.student.class || 'PSO A',
      levelAchieved: `[Judul 6] Level ${curLvl.id}`,
      pureScore: this.quest.getTotalSixHundred(),
      penalties: this.quest.getTotalPenalty(),
      netScore: this.quest.getFinalAverageScore(),
      status: allFinished ? 'LULUS' : 'PROSES',
      timestamp: new Date().toLocaleString('id-ID'),
      details: levelBreakdown,
      levelScores: this.quest.levels.map(l => ({
        id: l.id,
        title: l.title,
        net: this.quest.getLevelNetScore(l.id),
        penalty: this.quest.getLevelPenalty(l.id)
      })),
      essays: Object.assign({}, this.quest.essays),
      quizScore: this.quest.quizScore
    };

    const idx = records.findIndex(r => r.npm === this.student.npm);
    if (idx !== -1) records[idx] = recordObj;
    else records.unshift(recordObj);

    localStorage.setItem('osquest_j6_asprak_records', JSON.stringify(records));
    this.sendRecordToGoogleSheets(recordObj);
  }

  getAsprakRecords() {
    try {
      const saved = localStorage.getItem('osquest_j6_asprak_records');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  }

  renderBarChart() {
    const container = document.getElementById('barChartContainer');
    if (!container) return;
    const records = this.getAsprakRecords();
    const filterClass = document.getElementById('filterAsprakClass')?.value || 'ALL';
    const classes = ['PSO A', 'PSO B', 'PSO C', 'PSO D', 'PSO E'];
    const colors = { 'PSO A': '#6366f1', 'PSO B': '#22d3ee', 'PSO C': '#f59e0b', 'PSO D': '#10b981', 'PSO E': '#f97316' };

    const classStats = {};
    classes.forEach(cls => {
      const cr = records.filter(r => r.class === cls);
      const total = cr.length;
      const avgScore = total > 0 ? Math.round(cr.reduce((s, r) => s + (r.netScore || 0), 0) / total) : 0;
      const passed = cr.filter(r => r.status === 'LULUS').length;
      classStats[cls] = { total, avgScore, passed };
    });

    const displayClasses = filterClass === 'ALL' ? classes : [filterClass];
    const sub = document.getElementById('chartClassSub');
    if (sub) sub.textContent = filterClass === 'ALL' ? 'Statistik Seluruh Kelas (PSO A - E)' : 'Filter: ' + filterClass;

    let html = '<div class="bar-chart-inner"><div class="chart-y-axis">';
    [100, 75, 50, 25, 0].forEach(v => { html += `<div class="y-label">${v}</div>`; });
    html += '</div><div class="chart-bars-area">';
    displayClasses.forEach(cls => {
      const stat = classStats[cls];
      const pct = Math.max(2, Math.round((stat.avgScore / 100) * 100));
      const color = colors[cls];
      html += `<div class="chart-bar-group"><div class="bar-tooltip-wrap"><div class="bar-pillar-wrap"><div class="bar-pillar" style="height:${pct}%;background:linear-gradient(180deg,${color} 0%,${color}88 100%);"></div></div><div class="bar-tooltip-popup"><strong>${cls}</strong><br>Rata-rata: <b>${stat.avgScore}</b><br>Praktikan: <b>${stat.total}</b><br>Lulus: <b>${stat.passed}</b></div></div><div class="bar-class-label" style="color:${color}">${cls.replace('PSO ', '')}</div><div class="bar-score-label" style="color:${color};font-size:11px;font-weight:700">${stat.avgScore}</div></div>`;
    });
    html += '</div></div><div class="chart-summary-row">';
    displayClasses.forEach(cls => {
      const stat = classStats[cls];
      const color = colors[cls];
      html += `<div class="chart-stat-card" style="border-left:3px solid ${color}"><span class="stat-card-class">${cls}</span><div class="stat-card-vals"><span>⭐ ${stat.avgScore}</span><span>👤 ${stat.total}</span><span>✅ ${stat.passed}</span></div></div>`;
    });
    html += '</div>';
    container.innerHTML = html;
  }

  renderLockedNpmList() {
    const container = document.getElementById('lockedNpmList');
    if (!container) return;
    const expired = this._getExpiredNpms();
    if (expired.length === 0) {
      container.innerHTML = `<div style="font-size:12px;color:#94a3b8;padding:8px 0;">Tidak ada NPM yang terkunci di perangkat ini.</div>`;
      return;
    }
    container.innerHTML = '';
    expired.forEach(npm => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.3);border-radius:6px;margin-bottom:6px;';
      row.innerHTML = `<span style="font-size:12.5px;color:#fca5a5;">🔒 <code>${this._escapeHtml(npm)}</code> (Waktu Habis)</span><button type="button" class="btn btn-primary btn-acc-npm" data-npm="${this._escapeHtml(npm)}" style="padding:4px 10px;font-size:11px;">✅ ACC / Buka Kunci</button>`;
      row.querySelector('.btn-acc-npm')?.addEventListener('click', () => this.unlockNpmByAsprak(npm));
      container.appendChild(row);
    });
  }

  unlockNpmByAsprak(npm) {
    const expired = this._getExpiredNpms().filter(x => x !== npm);
    this._setExpiredNpms(expired);
    this._setDeadlineForNpm(npm, null);
    if (localStorage.getItem('osquest_j6_student_npm') === npm) {
      localStorage.removeItem('osquest_j6_student_npm');
      localStorage.removeItem('osquest_j6_student_name');
    }
    this.renderLockedNpmList();
    this.sound.playSuccessTone();
    alert(`✅ ACC berhasil! NPM ${npm} sudah dibuka kuncinya dan dapat login kembali untuk mengerjakan Post-Test Judul 6.`);
  }

  renderClassCodeGrid() {
    const grid = document.getElementById('classCodeGrid');
    if (!grid) return;
    const classes = ['PSO A', 'PSO B', 'PSO C', 'PSO D', 'PSO E'];
    grid.innerHTML = '';
    classes.forEach(cls => {
      const currentCode = this.classCodes[cls] || DEFAULT_CLASS_CODES[cls];
      const row = document.createElement('div');
      row.className = 'code-row-item';
      row.innerHTML = `<div class="code-class-label">🔑 ${cls}</div><input type="text" class="code-input-field" id="codeInput_${cls.replace(' ', '_')}" value="${this._escapeHtml(currentCode)}" placeholder="${DEFAULT_CLASS_CODES[cls]}" style="text-transform:uppercase"><div style="font-size:10px;color:#64748b;margin-top:2px">Default: ${DEFAULT_CLASS_CODES[cls]}</div>`;
      grid.appendChild(row);
    });

    const btnSave = document.getElementById('btnSaveClassCodes');
    if (btnSave && !btnSave._bound) {
      btnSave.addEventListener('click', () => this.saveClassCodeInputs());
      btnSave._bound = true;
    }
    const btnReset = document.getElementById('btnResetDefaultCodes');
    if (btnReset && !btnReset._bound) {
      btnReset.addEventListener('click', () => {
        if (confirm('Reset semua kode ke default?')) {
          this._saveClassCodes(Object.assign({}, DEFAULT_CLASS_CODES));
          this.renderClassCodeGrid();
          alert('Kode kelas direset ke default.');
        }
      });
      btnReset._bound = true;
    }
    const btnSavePin = document.getElementById('btnSaveMasterPin');
    if (btnSavePin && !btnSavePin._bound) {
      btnSavePin.addEventListener('click', async () => {
        const inputNew = document.getElementById('inputNewMasterPin');
        const feedback = document.getElementById('pinChangeFeedback');
        const val = inputNew ? inputNew.value.trim() : '';
        if (val.length >= 4 && window.OSQSecurity) {
          const newHash = await window.OSQSecurity.sha256Hex(val);
          localStorage.setItem('ltd_asprak_master_pin_hash', newHash);
          localStorage.removeItem('ltd_asprak_master_pin');
          if (feedback) {
            feedback.textContent = '✅ PIN Master berhasil diubah!';
            feedback.style.color = '#10b981';
            feedback.classList.remove('hidden');
          }
          if (inputNew) inputNew.value = '';
          this.sound.playSuccessTone();
        } else if (feedback) {
          feedback.textContent = '❌ PIN minimal 4 karakter!';
          feedback.style.color = '#ef4444';
          feedback.classList.remove('hidden');
        }
      });
      btnSavePin._bound = true;
    }
  }

  saveClassCodeInputs() {
    const classes = ['PSO A', 'PSO B', 'PSO C', 'PSO D', 'PSO E'];
    const newCodes = {};
    let hasError = false;
    classes.forEach(cls => {
      const el = document.getElementById('codeInput_' + cls.replace(' ', '_'));
      const val = el ? el.value.trim().toUpperCase() : '';
      if (!val || val.length < 3) { hasError = true; if (el) el.style.borderColor = '#ef4444'; }
      else { newCodes[cls] = val; if (el) el.style.borderColor = ''; }
    });
    if (hasError) { alert('Kode kelas minimal 3 karakter!'); return; }
    this._saveClassCodes(newCodes);
    alert('✅ Kode kelas berhasil disimpan!');
    this.sound.playSuccessTone();
  }

  renderAsprakTable() {
    const records = this.getAsprakRecords();
    const filterClass = document.getElementById('filterAsprakClass')?.value || 'ALL';
    const searchQuery = (document.getElementById('searchAsprakStudent')?.value || '').toLowerCase().trim();
    const tbody = document.getElementById('tbodyAsprakRecords');
    if (!tbody) return;
    tbody.innerHTML = '';

    const filtered = records.filter(r =>
      (filterClass === 'ALL' || r.class === filterClass) &&
      (!searchQuery || r.name.toLowerCase().includes(searchQuery) || r.npm.toLowerCase().includes(searchQuery))
    );

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="10" style="text-align:center; padding: 20px; color: #94a3b8;">Belum ada data praktikan Judul 6.</td></tr>`;
      return;
    }

    filtered.forEach((r, i) => {
      const tr = document.createElement('tr');
      const statusClass = r.status === 'LULUS' ? 'lulus' : 'proses';
      tr.innerHTML = `
        <td>${i + 1}</td>
        <td><strong>${this._escapeHtml(r.name)}</strong></td>
        <td><code>${this._escapeHtml(r.npm)}</code></td>
        <td><span class="badge-tag" style="background:#475569;">${this._escapeHtml(r.class)}</span></td>
        <td>${this._escapeHtml(r.levelAchieved)}</td>
        <td style="font-size:11px;"><strong>${r.pureScore}/600</strong><br><span style="color:#94a3b8">${this._escapeHtml(r.details || '')}</span></td>
        <td class="text-danger">${r.penalties > 0 ? `-${r.penalties}` : '0'}</td>
        <td><strong class="green-text" style="font-size: 14px;">${r.netScore}</strong></td>
        <td><span class="status-badge ${statusClass}">${r.status}</span></td>
        <td><button type="button" class="btn btn-secondary btn-view-detail" style="padding:3px 8px;font-size:11px;">Lihat</button></td>
      `;
      tr.querySelector('.btn-view-detail')?.addEventListener('click', () => this.openAsprakDetail(r));
      tbody.appendChild(tr);
    });
  }

  openAsprakDetail(r) {
    document.getElementById('asprakDetailTitle').textContent = `${r.name} (${r.npm})`;
    document.getElementById('asprakDetailSub').textContent = `${r.class} • Nilai Akhir: ${r.netScore}/100 • Total: ${r.pureScore}/600`;
    const body = document.getElementById('asprakDetailBody');
    if (body) {
      let html = `<h4 style="margin-bottom:8px;">Rincian Skor per Level:</h4><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px;">`;
      (r.levelScores || []).forEach(ls => {
        html += `<div style="background:rgba(255,255,255,0.06);padding:8px;border-radius:6px;font-size:12px;"><strong>Level ${ls.id}</strong>: <span style="color:#10b981">${ls.net}/100</span> ${ls.penalty > 0 ? `<span style="color:#f87171">(-${ls.penalty})</span>` : ''}</div>`;
      });
      html += `</div><h4 style="margin-bottom:8px;">Jawaban Analisis &amp; Dokumentasi Praktikan:</h4>`;
      const essays = r.essays || {};
      const keys = Object.keys(essays);
      if (keys.length === 0) {
        html += `<p style="color:#94a3b8;font-size:12px;">Belum ada jawaban analisis yang diisi.</p>`;
      } else {
        keys.forEach(k => {
          html += `<div style="background:rgba(0,0,0,0.3);padding:10px;border-radius:6px;margin-bottom:8px;font-size:12px;"><strong style="color:#38bdf8">${this._escapeHtml(k)}</strong><p style="margin-top:4px;white-space:pre-wrap;color:#e2e8f0;">${this._escapeHtml(essays[k])}</p></div>`;
        });
      }
      body.innerHTML = html;
    }
    this.openModal('modalAsprakDetail');
  }

  exportAsprakCsv() {
    let records = this.getAsprakRecords();
    const filterClass = document.getElementById('filterAsprakClass')?.value || 'ALL';
    if (filterClass !== 'ALL') records = records.filter(r => r.class === filterClass);

    let csv = '\uFEFFNo,Nama Praktikan,NPM,Kelas,Level,Rincian L1-L6,Total (Max 600),Penalti,Nilai Akhir,Status,Waktu\n';
    records.forEach((r, idx) => {
      csv += [
        idx + 1,
        `"${r.name.replace(/"/g, '""')}"`,
        `"${r.npm}"`,
        `"${r.class}"`,
        `"${r.levelAchieved}"`,
        `"${r.details || ''}"`,
        r.pureScore,
        r.penalties,
        r.netScore,
        `"${r.status}"`,
        `"${r.timestamp}"`
      ].join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Rekap_PostTest_Judul6_${filterClass}_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.sound.playSuccessTone();
  }

  exportAsprakExcel() {
    let records = this.getAsprakRecords();
    const filterClass = document.getElementById('filterAsprakClass')?.value || 'ALL';
    if (filterClass !== 'ALL') records = records.filter(r => r.class === filterClass);

    let html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"><style>th{background:#2C001E;color:#fff;font-weight:bold;}td,th{border:1px solid #ccc;padding:4px;}</style></head><body><h2>REKAP NILAI POST-TEST PERCOBAAN 6: SERVER DAN LAYANAN</h2><p>Kelas: ${filterClass}</p><table><thead><tr><th>No</th><th>Nama</th><th>NPM</th><th>Kelas</th><th>Rincian L1-L6</th><th>Total/600</th><th>Penalti</th><th>Nilai Akhir</th><th>Status</th><th>Waktu</th></tr></thead><tbody>`;
    records.forEach((r, i) => {
      html += `<tr><td>${i + 1}</td><td>${this._escapeHtml(r.name)}</td><td style="mso-number-format:'\\@'">${this._escapeHtml(r.npm)}</td><td>${this._escapeHtml(r.class)}</td><td>${this._escapeHtml(r.details || '')}</td><td>${r.pureScore}</td><td>${r.penalties}</td><td><b>${r.netScore}</b></td><td>${r.status}</td><td>${r.timestamp}</td></tr>`;
    });
    html += `</tbody></table></body></html>`;

    const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Rekap_PostTest_Judul6_${filterClass}.xls`;
    a.click();
    URL.revokeObjectURL(url);
    this.sound.playSuccessTone();
  }

  // =========================================================================
  // Google Sheets Webhook Integration
  // =========================================================================
  getSheetsWebhookUrl() {
    const saved = localStorage.getItem('ltd_sheets_webhook_url_j6') || localStorage.getItem('ltd_sheets_webhook_url');
    if (saved && saved.trim().length > 0) return saved.trim();
    return DEFAULT_SHEETS_WEBHOOK_URL || '';
  }

  saveSheetsWebhookUrl() {
    const url = (document.getElementById('inputSheetsWebhookUrl')?.value || '').trim();
    const feedbackEl = document.getElementById('sheetsFeedback');
    if (!url) {
      localStorage.removeItem('ltd_sheets_webhook_url_j6');
      this.updateSheetsTabDisplay();
      return;
    }
    if (!url.startsWith('https://script.google.com/macros/s/')) {
      if (feedbackEl) {
        feedbackEl.textContent = '❌ Format URL tidak valid!';
        feedbackEl.style.color = '#ef4444';
        feedbackEl.classList.remove('hidden');
      }
      return;
    }
    localStorage.setItem('ltd_sheets_webhook_url_j6', url);
    this.updateSheetsTabDisplay();
    if (feedbackEl) {
      feedbackEl.textContent = '✅ URL Webhook Judul 6 berhasil disimpan!';
      feedbackEl.style.color = '#10b981';
      feedbackEl.classList.remove('hidden');
    }
    this.sound.playSuccessTone();
  }

  updateSheetsTabDisplay() {
    const url = this.getSheetsWebhookUrl();
    const input = document.getElementById('inputSheetsWebhookUrl');
    const badge = document.getElementById('badgeSheetsStatus');
    if (input) input.value = url;
    if (badge) {
      badge.textContent = url ? 'Tersambung ✓' : 'Belum Dikonfigurasi';
      badge.className = `status-badge-sheets ${url ? 'connected' : 'disconnected'}`;
    }
  }

  sendRecordToGoogleSheets(recordObj) {
    const url = this.getSheetsWebhookUrl();
    if (!url) return Promise.resolve(false);
    const payload = Object.assign({ sheetName: 'Nilai_Judul6' }, recordObj);
    return fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      cache: 'no-cache',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).then(() => true).catch(() => false);
  }

  testGoogleSheetsConnection() {
    const url = this.getSheetsWebhookUrl();
    const feedbackEl = document.getElementById('sheetsFeedback');
    const btnTest = document.getElementById('btnTestSheets');
    if (!url) return;
    if (btnTest) { btnTest.disabled = true; btnTest.textContent = '⏳ Mengirim...'; }

    this.sendRecordToGoogleSheets({
      timestamp: new Date().toLocaleString('id-ID'),
      npm: '2415061108_J6_TEST',
      name: 'Praktikan Uji Coba Judul 6',
      class: 'PSO A',
      levelAchieved: '[Judul 6] Level 6',
      pureScore: 600,
      penalties: 0,
      netScore: 100,
      status: 'LULUS',
      details: 'L1:100 | L2:100 | L3:100 | L4:100 | L5:100 | L6:100'
    }).then(() => {
      if (feedbackEl) {
        feedbackEl.textContent = '✅ Uji coba Judul 6 berhasil dikirim ke Google Sheets!';
        feedbackEl.style.color = '#10b981';
        feedbackEl.classList.remove('hidden');
      }
      this.sound.playSuccessTone();
    }).finally(() => {
      if (btnTest) { btnTest.disabled = false; btnTest.textContent = '🧪 Tes Kirim Uji Coba'; }
    });
  }

  syncAllRecordsToGoogleSheets() {
    const records = this.getAsprakRecords();
    if (!records.length) { alert('Tidak ada data lokal Judul 6.'); return; }
    if (!confirm(`Kirim ${records.length} data Judul 6 ke Google Sheets?`)) return;
    let i = 0;
    const next = () => {
      if (i >= records.length) { alert(`✅ ${records.length} data berhasil dikirim!`); return; }
      this.sendRecordToGoogleSheets(records[i++]).then(() => setTimeout(next, 250));
    };
    next();
  }

  openModal(id) { document.getElementById(id)?.classList.remove('hidden'); }
  closeModal(id) { document.getElementById(id)?.classList.add('hidden'); }
}

window.addEventListener('DOMContentLoaded', () => {
  window.app = new J6AppController();
});
