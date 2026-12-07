/**
 * OS-QUEST Anti-Inspect & Anti-Copy Protection
 * Laboratorium Teknik Digital
 */

(function () {
  // Pure-JS SHA-256 fallback + WebCrypto helper
  async function sha256Hex(str) {
    if (window.crypto && window.crypto.subtle) {
      const buf = new TextEncoder().encode(str);
      const hashBuf = await window.crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return sha256Fallback(str);
  }

  function sha256Fallback(ascii) {
    function rightRotate(v, amount) { return (v >>> amount) | (v << (32 - amount)); }
    const mathPow = Math.pow, maxWord = mathPow(2, 32), lengthProperty = 'length';
    let i, j, result = '';
    const words = [], asciiBitLength = ascii[lengthProperty] * 8;
    let hash = sha256Fallback.h = sha256Fallback.h || [];
    const k = sha256Fallback.k = sha256Fallback.k || [];
    let primeCounter = k[lengthProperty];
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += '\x80';
    while (ascii[lengthProperty] % 64 - 56) ascii += '\x00';
    for (i = 0; i < ascii[lengthProperty]; i++) {
      j = ascii.charCodeAt(i);
      if (j >> 8) return '';
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words[lengthProperty]] = ((asciiBitLength / maxWord) | 0);
    words[words[lengthProperty]] = (asciiBitLength);
    for (j = 0; j < words[lengthProperty];) {
      const w = words.slice(j, j += 16);
      const oldHash = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i] +
          (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
        const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += ((b < 16) ? 0 : '') + b.toString(16);
      }
    }
    return result;
  }

  // Decode obfuscated hint string (UTF-8 safe)
  function decodeHint(encoded) {
    if (!encoded) return '';
    try {
      const bin = atob(encoded);
      const bytes = new Uint8Array(bin.length);
      const key = 'LTD_OSQ_2026';
      for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i) ^ key.charCodeAt(i % key.length);
      }
      return new TextDecoder().decode(bytes);
    } catch (e) {
      return '';
    }
  }

  window.OSQSecurity = {
    sha256Hex,
    decodeHint
  };

  // Block right-click context menu
  document.addEventListener('contextmenu', (e) => {
    if (window.app && (window.app.isAsprakAuthenticated || window.app.isPreviewMode)) return;
    e.preventDefault();
  });

  // Block DevTools & View-Source shortcuts
  document.addEventListener('keydown', (e) => {
    if (window.app && (window.app.isAsprakAuthenticated || window.app.isPreviewMode)) return;

    const key = (e.key || '').toUpperCase();
    const ctrlOrMeta = e.ctrlKey || e.metaKey;

    if (key === 'F12') {
      e.preventDefault();
      return false;
    }
    if (ctrlOrMeta && e.shiftKey && ['I', 'J', 'C', 'K'].includes(key)) {
      e.preventDefault();
      return false;
    }
    if (ctrlOrMeta && ['U'].includes(key)) {
      e.preventDefault();
      return false;
    }
    if (ctrlOrMeta && key === 'S') {
      const inNano = window.app && window.app.terminal && window.app.terminal.activeNanoSession;
      if (!inNano) {
        e.preventDefault();
        return false;
      }
    }
  }, true);

  // Block copying question/quiz text
  document.addEventListener('copy', (e) => {
    if (window.app && (window.app.isAsprakAuthenticated || window.app.isPreviewMode)) return;
    const target = e.target;
    const isEditable = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA');
    if (!isEditable) {
      e.preventDefault();
    }
  });

  // Apply user-select: none to question & quiz panels
  const style = document.createElement('style');
  style.textContent = `
    .sidebar-quest, .quiz-panel-window, .hint-revealed-box, .eval-checklist-details {
      -webkit-user-select: none;
      -moz-user-select: none;
      user-select: none;
    }
    .obj-analysis-textarea, input, textarea {
      -webkit-user-select: text;
      -moz-user-select: text;
      user-select: text;
    }
    #osqDevtoolsOverlay {
      position: fixed;
      inset: 0;
      z-index: 99999;
      background: rgba(15, 16, 23, 0.97);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 24px;
      color: #f8fafc;
    }
    #osqDevtoolsOverlay.hidden {
      display: none !important;
    }
  `;
  document.head.appendChild(style);

  // Detect docked DevTools on desktop viewports
  function checkDevTools() {
    if (window.app && (window.app.isAsprakAuthenticated || window.app.isPreviewMode)) {
      document.getElementById('osqDevtoolsOverlay')?.classList.add('hidden');
      return;
    }
    // Only check when inside active workspace (not on login) and desktop screen
    const ws = document.getElementById('viewWorkspace');
    if (!ws || ws.classList.contains('hidden')) return;
    if (window.innerWidth < 768) return;

    const widthDiff = window.outerWidth - window.innerWidth;
    const heightDiff = window.outerHeight - window.innerHeight;
    const isOpen = widthDiff > 220 || heightDiff > 220;

    let overlay = document.getElementById('osqDevtoolsOverlay');
    if (isOpen) {
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'osqDevtoolsOverlay';
        overlay.innerHTML = `
          <div style="font-size:48px;margin-bottom:12px;">🛡️</div>
          <h2 style="color:#ef4444;margin-bottom:8px;">Developer Tools / Inspect Terdeteksi!</h2>
          <p style="max-width:460px;color:#cbd5e1;font-size:14px;line-height:1.6;">
            Penggunaan Inspect Element / Developer Tools dilarang selama ujian berlangsung. Silakan tutup Developer Tools untuk melanjutkan pengerjaan Post-Test.
          </p>
        `;
        document.body.appendChild(overlay);
      }
      overlay.classList.remove('hidden');
    } else if (overlay) {
      overlay.classList.add('hidden');
    }
  }

  setInterval(checkDevTools, 1200);
})();
