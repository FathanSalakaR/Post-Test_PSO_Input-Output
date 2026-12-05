/**
 * OS-QUEST Judul 6: Server dan Layanan
 * Extended Ubuntu Server Terminal Simulator (Apache2, MySQL, DNS/hosts, Squid, Git, Curl)
 */

class J6TerminalEngine extends TerminalEngine {
  constructor(vfs, questMgr) {
    super(vfs, questMgr);

    // Override initial service states for Judul 6
    this.state = {
      apacheInstalled: true,
      apacheRunning: true,
      apacheEnabled: true,
      apachePid: 1420,
      mysqlInstalled: true,
      mysqlRunning: true,
      mysqlEnabled: true,
      mysqlPid: 1580,
      squidInstalled: false,
      squidRunning: false,
      squidEnabled: false,
      squidPid: 1740,
      dnsutilsInstalled: false,
      lastExitCode: 0
    };

    // In-memory MySQL State
    this.mysqlState = {
      databases: {}, // { dbName: { tables: { tblName: { columns: [], rows: [] } } } }
      users: {
        'root': { host: 'localhost', password: '', grants: ['*.*'] }
      },
      activeUser: null,
      activeDb: null,
      buffer: ''
    };

    // Interactive MySQL session state
    this.activeMysqlSession = null; // { user, db, awaitingPassword, pendingExec, step }
    this.mysqlBoxEl = document.getElementById('mysqlPromptBox');
    this.mysqlInputEl = document.getElementById('mysqlInput');
    this.mysqlHistoryEl = document.getElementById('mysqlHistory');
    this.mysqlPromptLabelEl = document.getElementById('mysqlPromptLabel');
    this.mysqlPromptHintEl = document.getElementById('mysqlPromptHint');

    this._initMysqlListeners();
    this.initJ6Filesystem();
    this.updateServiceBadges();
  }

  executeCommandLine(cmdLine) {
    if (!cmdLine || cmdLine.trim() === '') {
      this.appendPromptEcho('');
      return;
    }

    const trimmed = cmdLine.trim();
    this.history.push(trimmed);
    this.historyIndex = -1;
    this.appendPromptEcho(trimmed);

    const hasUnquotedChain = this._hasUnquotedChainOp(trimmed);
    if (hasUnquotedChain) {
      this.executeChainedCommands(trimmed);
      return;
    }

    const result = this.executeSinglePipeline(trimmed);
    this.state.lastExitCode = result.code;
    this.quest.recordCommand(trimmed, result.stdout || result.stderr, result.code);

    window.dispatchEvent(new CustomEvent('osquest_command_executed', {
      detail: { cmd: trimmed, output: result.stdout || result.stderr, code: result.code }
    }));

    this.updatePromptDisplay();
    if (!this.activeNanoSession && !this.activeMysqlSession && (!this.topViewEl || this.topViewEl.classList.contains('hidden'))) {
      this.scrollToBottom();
    }
  }

  _hasUnquotedChainOp(str) {
    let inSingle = false, inDouble = false;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === "'" && !inDouble) inSingle = !inSingle;
      else if (ch === '"' && !inSingle) inDouble = !inDouble;
      else if (!inSingle && !inDouble) {
        if (ch === ';' || str.slice(i, i + 2) === '&&' || str.slice(i, i + 2) === '||') return true;
      }
    }
    return false;
  }

  executeChainedCommands(rawLine) {
    const tokens = [];
    let cur = '', inSingle = false, inDouble = false;
    for (let i = 0; i < rawLine.length; i++) {
      const ch = rawLine[i];
      if (ch === "'" && !inDouble) { inSingle = !inSingle; cur += ch; }
      else if (ch === '"' && !inSingle) { inDouble = !inDouble; cur += ch; }
      else if (!inSingle && !inDouble && (rawLine.slice(i, i + 2) === '&&' || rawLine.slice(i, i + 2) === '||')) {
        tokens.push(cur.trim());
        tokens.push(rawLine.slice(i, i + 2));
        cur = '';
        i++;
      } else if (!inSingle && !inDouble && ch === ';') {
        tokens.push(cur.trim());
        tokens.push(';');
        cur = '';
      } else {
        cur += ch;
      }
    }
    tokens.push(cur.trim());

    let i = 0, lastCode = 0;
    while (i < tokens.length) {
      const subCmd = tokens[i];
      if (!subCmd) { i++; continue; }
      const res = this.executeSinglePipeline(subCmd);
      lastCode = res.code;
      this.state.lastExitCode = lastCode;
      this.quest.recordCommand(subCmd, res.stdout || res.stderr, res.code);
      i++;
      if (i < tokens.length) {
        const op = tokens[i++];
        if (op === '&&' && lastCode !== 0) break;
        if (op === '||' && lastCode === 0) break;
      }
    }
    window.dispatchEvent(new CustomEvent('osquest_command_executed', {
      detail: { cmd: rawLine, output: '', code: lastCode }
    }));
    this.updatePromptDisplay();
    if (!this.activeNanoSession && !this.activeMysqlSession && (!this.topViewEl || this.topViewEl.classList.contains('hidden'))) {
      this.scrollToBottom();
    }
  }

  initJ6Filesystem() {
    this.vfs.mkdir('/etc/squid', true);
    this.vfs.mkdir('/var/log/apache2', true);
    this.vfs.mkdir('/var/log/squid', true);
    this.vfs.mkdir('/var/www/html', true);

    if (!this.vfs.getNode('/etc/hosts')) {
      this.vfs.createFile('/etc/hosts', `127.0.0.1\tlocalhost\n127.0.1.1\tubuntu-server\n`, true);
    }
    if (!this.vfs.getNode('/etc/squid/squid.conf')) {
      this.vfs.createFile('/etc/squid/squid.conf', `# Squid Proxy Server Configuration\nhttp_port 3128\nacl localnet src 192.168.0.0/16\nacl localhost src 127.0.0.1/32\nhttp_access allow localhost\nhttp_access allow localnet\nhttp_access deny all\naccess_log /var/log/squid/access.log squid\n`, true);
    }
    if (!this.vfs.getNode('/var/log/apache2/access.log')) {
      this.vfs.createFile('/var/log/apache2/access.log', `127.0.0.1 - - [01/Dec/2026:08:00:01 +0700] "GET / HTTP/1.1" 200 10918 "-" "curl/7.81.0"\n`, true);
    }
    if (!this.vfs.getNode('/var/log/apache2/error.log')) {
      this.vfs.createFile('/var/log/apache2/error.log', `[Thu Dec 01 08:00:00.000000 2026] [mpm_prefork:notice] [pid 1420] AH00163: Apache/2.4.52 (Ubuntu) configured -- resuming normal operations\n`, true);
    }
    if (!this.vfs.getNode('/var/log/squid/access.log')) {
      this.vfs.createFile('/var/log/squid/access.log', ``, true);
    }
  }

  _initMysqlListeners() {
    if (this.mysqlInputEl) {
      this.mysqlInputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const val = this.mysqlInputEl.value;
          this.mysqlInputEl.value = '';
          this.handleMysqlLine(val);
        } else if (e.ctrlKey && (e.key.toLowerCase() === 'c' || e.key.toLowerCase() === 'd')) {
          e.preventDefault();
          this.closeMysqlSession('Bye');
        }
      });

      this.mysqlInputEl.addEventListener('paste', (e) => {
        const pasted = (e.clipboardData || window.clipboardData)?.getData('text');
        if (pasted && pasted.includes('\n')) {
          e.preventDefault();
          const lines = pasted.split(/\r?\n/);
          lines.forEach(l => {
            if (this.activeMysqlSession) this.handleMysqlLine(l);
          });
          this.mysqlInputEl.value = '';
        }
      });
    }
  }

  sendCtrlC() {
    if (this.activeMysqlSession) {
      this.closeMysqlSession('^C\nAborted');
      return;
    }
    super.sendCtrlC();
  }

  sendCtrlD() {
    if (this.activeMysqlSession) {
      this.closeMysqlSession('Bye');
      return;
    }
    super.sendCtrlD();
  }

  handleTabAutocomplete() {
    if (!this.inputEl) return;
    let val = this.inputEl.value;
    let parts = val.split(' ');
    let lastWord = parts[parts.length - 1];

    if (parts.length === 1) {
      const COMMANDS = [
        'apt', 'sudo', 'systemctl', 'service', 'git', 'chown', 'chmod', 'cp', 'mv',
        'mkdir', 'cd', 'ls', 'cat', 'nano', 'echo', 'rm', 'touch', 'tail', 'head',
        'apache2ctl', 'curl', 'mysql', 'ip', 'ifconfig', 'dig', 'host', 'squid',
        'grep', 'sort', 'wc', 'pwd', 'clear', 'history'
      ];
      let matches = COMMANDS.filter(c => c.startsWith(lastWord));
      if (matches.length === 1) {
        this.inputEl.value = matches[0] + ' ';
      }
    } else {
      super.handleTabAutocomplete();
    }
  }

  dispatchCommand(tokens, stdinText, redirectMeta) {
    let cmd = tokens[0];
    let args = tokens.slice(1);

    if (cmd === 'sudo') {
      if (args.length === 0) {
        return { code: 1, stdout: '', stderr: 'usage: sudo command' };
      }
      cmd = args[0];
      args = args.slice(1);
    }

    // Handle /etc/init.d/<service>
    if (cmd.startsWith('/etc/init.d/')) {
      const svc = cmd.replace('/etc/init.d/', '');
      const action = args[0] || 'status';
      return this.cmdSystemctl([action, svc]);
    }

    switch (cmd) {
      case 'service':
        // service <name> <action>
        return this.cmdSystemctl([args[1] || 'status', args[0] || '']);

      case 'git':
        return this.cmdGit(args);

      case 'chown':
        return this.cmdChown(args);

      case 'chmod':
        return this.cmdChmod(args);

      case 'cp':
        return this.cmdCp(args);

      case 'mv':
        return this.cmdMv(args);

      case 'tail':
        return this.cmdTail(args, stdinText);

      case 'head':
        return this.cmdHead(args, stdinText);

      case 'apache2ctl':
        return this.cmdApache2ctl(args);

      case 'curl':
        return this.cmdCurl(args);

      case 'ip':
        return this.cmdIp(args);

      case 'dig':
        return this.cmdDig(args);

      case 'host':
        return this.cmdHost(args);

      case 'squid':
        return this.cmdSquid(args);

      case 'mysql':
        return this.cmdMysql(args);

      case 'systemctl':
        return this.cmdSystemctl(args);

      case 'apt':
      case 'apt-get':
        return this.cmdApt(args);

      default:
        return super.dispatchCommand([cmd, ...args], stdinText, redirectMeta);
    }
  }

  // =========================================================================
  // git clone
  // =========================================================================
  cmdGit(args) {
    const sub = args[0];
    if (sub !== 'clone') {
      return { code: 0, stdout: `git: '${sub || ''}' simulated.`, stderr: '' };
    }
    const repoUrl = args[1] || '';
    if (!repoUrl.includes('Percobaan-Judul6') && !repoUrl.includes('github.com')) {
      return { code: 128, stdout: '', stderr: `fatal: repository '${repoUrl}' does not exist` };
    }

    let folderName = args[2] || 'Percobaan-Judul6';
    if (repoUrl && !args[2]) {
      const cleanUrl = repoUrl.replace(/\/+$/, '').replace(/\.git$/, '');
      folderName = cleanUrl.split('/').pop() || 'Percobaan-Judul6';
    }

    const baseDir = this.vfs.resolvePath(folderName);
    this.vfs.mkdir(baseDir, true);
    this.vfs.mkdir(`${baseDir}/Tugas_Akhir`, true);

    this.vfs.createFile(`${baseDir}/README.md`, `# Percobaan-Judul6\nMateri Web Server & Integrasi Layanan LTD\n`, true);

    this.vfs.createFile(`${baseDir}/index.html`, `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Laboratorium Teknik Digital</title>
<!-- ============ ISI IDENTITAS PRAKTIKAN DI SINI ============ -->
<script>
var IDENTITAS = {
  nama:  "[Nama Anda]",
  npm:   "[NPM Anda]",
  kelas: "[Kelas Anda]"
};
</script>
<!-- ======================================================== -->
<style>
  body { margin:0; font-family: system-ui, Arial, sans-serif; background:#f4f9ff; color:#0f2a43; }
  .ident { background:#0f2a43; color:#d9e8f7; font-size:13px; padding:8px 20px; display:flex; gap:18px; flex-wrap:wrap; }
  .ident b { color:#fff; }
  .nav { background:#fff; border-bottom:1px solid #dbe8f5; padding:12px 20px; display:flex; justify-content:space-between; align-items:center; font-weight:700; }
  .hero { padding:36px 20px; background:#e3f1ff; }
  .hero h1 { margin:0 0 8px; font-size:28px; color:#0f2a43; }
  .hero p { margin:0; color:#5b7188; }
  .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:12px; padding:20px; }
  .card { background:#fff; border:1px solid #dbe8f5; border-radius:10px; padding:14px; }
  .card h3 { margin:0 0 6px; font-size:15px; color:#1b6fd6; }
</style>
</head>
<body>
  <div class="ident">
    <span>Nama: <b id="id-nama"></b></span>
    <span>NPM: <b id="id-npm"></b></span>
    <span>Kelas: <b id="id-kelas"></b></span>
  </div>
  <nav class="nav"><span>LAB <b>TEKNIK DIGITAL</b></span><span style="font-size:12px;color:#1b6fd6;">Ubuntu Server • Apache2</span></nav>
  <header class="hero">
    <h1>Laboratorium Teknik Digital</h1>
    <p>Praktikum Sistem Operasi — Percobaan 6: Server dan Layanan</p>
  </header>
  <main class="grid">
    <div class="card"><h3>Web Server Apache</h3><p>Menyajikan portal lokal LTD melalui protokol HTTP.</p></div>
    <div class="card"><h3>Database MySQL</h3><p>Mengelola data inventaris dan jadwal praktikum.</p></div>
    <div class="card"><h3>DNS &amp; Squid Proxy</h3><p>Resolusi domain lokal dan pencatatan access.log.</p></div>
  </main>
  <script>
    ['nama','npm','kelas'].forEach(function(k){
      var el = document.getElementById('id-' + k);
      if (el && window.IDENTITAS) el.textContent = IDENTITAS[k];
    });
  </script>
</body>
</html>`, true);

    // Fetch real HTML files from GitHub repo if online (without overwriting user edits)
    const rawBase = 'https://raw.githubusercontent.com/labtekdigital/Percobaan-Judul6/main';
    if (typeof fetch === 'function') {
      const filesToFetch = [
        'index.html',
        'Tugas_Akhir/kelas-A-info-lab.html',
        'Tugas_Akhir/kelas-B-materi.html',
        'Tugas_Akhir/kelas-C-peminjaman.html',
        'Tugas_Akhir/kelas-D-agenda.html',
        'Tugas_Akhir/kelas-E-toolbox.html'
      ];
      filesToFetch.forEach(relPath => {
        const targetVfsPath = `${baseDir}/${relPath}`;
        const initialSnap = this.vfs.getNode(targetVfsPath)?.content;
        fetch(`${rawBase}/${relPath}`).then(r => r.ok ? r.text() : null).then(html => {
          if (!html) return;
          const curNode = this.vfs.getNode(targetVfsPath);
          if (curNode && curNode.content === initialSnap) {
            this.vfs.createFile(targetVfsPath, html, true);
          }
        }).catch(() => {});
      });
    }

    const taTemplates = {
      'kelas-A-info-lab.html': { title: 'Info Lab & Inventaris (Kelas A)', desc: 'Portal Informasi Laboratorium Teknik Digital & Data Inventaris Perangkat.' },
      'kelas-B-materi.html': { title: 'Repositori Materi Praktikum (Kelas B)', desc: 'Portal Modul dan Referensi Praktikum Sistem Operasi.' },
      'kelas-C-peminjaman.html': { title: 'Sistem Peminjaman Alat Lab (Kelas C)', desc: 'Portal Peminjaman Komponen & Peralatan Laboratorium.' },
      'kelas-D-agenda.html': { title: 'Jadwal & Agenda Praktikum (Kelas D)', desc: 'Portal Jadwal Sesi Praktikum dan Asistensi.' },
      'kelas-E-toolbox.html': { title: 'Toolbox Administrator Server (Kelas E)', desc: 'Portal Monitoring Layanan & Inventaris Server Lab.' }
    };

    Object.entries(taTemplates).forEach(([fname, info]) => {
      this.vfs.createFile(`${baseDir}/Tugas_Akhir/${fname}`, `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>${info.title}</title>
<script>
var IDENTITAS = {
  nama:  "[Nama Anda]",
  npm:   "[NPM Anda]",
  kelas: "[Kelas Anda]"
};
</script>
</head>
<body>
  <h1>${info.title}</h1>
  <p>${info.desc}</p>
  <p>Terhubung dengan Database MySQL: <strong>lab_td</strong></p>
</body>
</html>`, true);
    });

    window.dispatchEvent(new CustomEvent('osquest_vfs_changed'));
    return {
      code: 0,
      stdout: `Cloning into '${folderName}'...\nremote: Enumerating objects: 24, done.\nremote: Counting objects: 100% (24/24), done.\nremote: Compressing objects: 100% (18/18), done.\nReceiving objects: 100% (24/24), 48.12 KiB | 1.60 MiB/s, done.`,
      stderr: ''
    };
  }

  // =========================================================================
  // File Management Helpers: chown, chmod, cp, mv, tail, head
  // =========================================================================
  cmdChown(args) {
    const recursive = args.includes('-R') || args.includes('-r');
    const clean = args.filter(a => !a.startsWith('-'));
    if (clean.length < 2) {
      return { code: 1, stdout: '', stderr: 'chown: missing operand' };
    }
    const ownerSpec = clean[0];
    const targetPath = clean[1];
    const node = this.vfs.getNode(targetPath);
    if (!node) {
      return { code: 1, stdout: '', stderr: `chown: cannot access '${targetPath}': No such file or directory` };
    }
    const [owner, group] = ownerSpec.split(':');
    const applyOwn = (n) => {
      if (owner) n.owner = owner;
      if (group) n.group = group;
      if (recursive && n.type === 'dir') {
        Object.values(n.children).forEach(applyOwn);
      }
    };
    applyOwn(node);
    return { code: 0, stdout: '', stderr: '' };
  }

  cmdChmod(args) {
    const clean = args.filter(a => !a.startsWith('-'));
    if (clean.length < 2) {
      return { code: 1, stdout: '', stderr: 'chmod: missing operand' };
    }
    const target = clean[1];
    if (!this.vfs.getNode(target)) {
      return { code: 1, stdout: '', stderr: `chmod: cannot access '${target}': No such file or directory` };
    }
    return { code: 0, stdout: '', stderr: '' };
  }

  _copyNodeRecursive(srcNode, destParentPath, newName) {
    const destPath = destParentPath === '/' ? `/${newName}` : `${destParentPath}/${newName}`;
    if (srcNode.type === 'file') {
      this.vfs.createFile(destPath, srcNode.content, true);
    } else {
      this.vfs.mkdir(destPath, true);
      Object.values(srcNode.children).forEach(child => {
        this._copyNodeRecursive(child, destPath, child.name);
      });
    }
  }

  cmdCp(args) {
    const recursive = args.includes('-r') || args.includes('-R') || args.includes('-a');
    const paths = args.filter(a => !a.startsWith('-'));
    if (paths.length < 2) {
      return { code: 1, stdout: '', stderr: 'cp: missing file operand' };
    }
    const srcPath = paths[0];
    const destPath = paths[1];
    const srcNode = this.vfs.getNode(srcPath);
    if (!srcNode) {
      return { code: 1, stdout: '', stderr: `cp: cannot stat '${srcPath}': No such file or directory` };
    }
    if (srcNode.type === 'dir' && !recursive) {
      return { code: 1, stdout: '', stderr: `cp: -r not specified; omitting directory '${srcPath}'` };
    }
    const destNode = this.vfs.getNode(destPath);
    const resolvedDest = this.vfs.resolvePath(destPath);
    if (destNode && destNode.type === 'dir') {
      this._copyNodeRecursive(srcNode, resolvedDest, srcNode.name);
    } else {
      const lastSlash = resolvedDest.lastIndexOf('/');
      const parentPath = resolvedDest.slice(0, lastSlash) || '/';
      const fileName = resolvedDest.slice(lastSlash + 1);
      if (!this.vfs.isDir(parentPath)) {
        return { code: 1, stdout: '', stderr: `cp: cannot create regular file '${destPath}': No such file or directory` };
      }
      this._copyNodeRecursive(srcNode, parentPath, fileName);
    }
    window.dispatchEvent(new CustomEvent('osquest_vfs_changed'));
    return { code: 0, stdout: '', stderr: '' };
  }

  cmdMv(args) {
    const paths = args.filter(a => !a.startsWith('-'));
    if (paths.length < 2) {
      return { code: 1, stdout: '', stderr: 'mv: missing file operand' };
    }
    const cpRes = this.cmdCp(['-r', ...paths]);
    if (cpRes.code !== 0) return cpRes;
    try {
      this.vfs.rm(paths[0], true);
      window.dispatchEvent(new CustomEvent('osquest_vfs_changed'));
      return { code: 0, stdout: '', stderr: '' };
    } catch (e) {
      return { code: 1, stdout: '', stderr: e.message };
    }
  }

  cmdTail(args, stdinText) {
    let n = 10;
    let filePath = null;
    for (let i = 0; i < args.length; i++) {
      if (args[i] === '-n' && args[i + 1]) {
        n = parseInt(args[++i], 10) || 10;
      } else if (/^-\d+$/.test(args[i])) {
        n = parseInt(args[i].slice(1), 10) || 10;
      } else if (!args[i].startsWith('-')) {
        filePath = args[i];
      }
    }
    let content = stdinText || '';
    if (filePath) {
      try {
        content = this.vfs.readFile(filePath);
      } catch (e) {
        return { code: 1, stdout: '', stderr: `tail: cannot open '${filePath}' for reading: No such file or directory` };
      }
    }
    const lines = content.split('\n').filter(l => l.length > 0);
    return { code: 0, stdout: lines.slice(-n).join('\n'), stderr: '' };
  }

  cmdHead(args, stdinText) {
    let n = 10;
    let filePath = null;
    for (let i = 0; i < args.length; i++) {
      if (args[i] === '-n' && args[i + 1]) {
        n = parseInt(args[++i], 10) || 10;
      } else if (!args[i].startsWith('-')) {
        filePath = args[i];
      }
    }
    let content = stdinText || '';
    if (filePath) {
      try {
        content = this.vfs.readFile(filePath);
      } catch (e) {
        return { code: 1, stdout: '', stderr: `head: cannot open '${filePath}' for reading: No such file or directory` };
      }
    }
    const lines = content.split('\n');
    return { code: 0, stdout: lines.slice(0, n).join('\n'), stderr: '' };
  }

  // =========================================================================
  // Services: systemctl / apt / apache2ctl / squid
  // =========================================================================
  _normalizeService(svc) {
    if (!svc) return '';
    svc = svc.replace(/\.service$/, '').trim();
    if (svc === 'mysqld' || svc === 'mariadb') return 'mysql';
    return svc;
  }

  cmdSystemctl(args) {
    const action = args[0];
    const service = this._normalizeService(args[1]);
    const validServices = {
      apache2: {
        instKey: 'apacheInstalled', runKey: 'apacheRunning', enKey: 'apacheEnabled', pid: 1420,
        desc: 'The Apache HTTP Server', bin: '/usr/sbin/apache2 -k start', pkg: 'apache2'
      },
      mysql: {
        instKey: 'mysqlInstalled', runKey: 'mysqlRunning', enKey: 'mysqlEnabled', pid: 1580,
        desc: 'MySQL Community Server', bin: '/usr/sbin/mysqld', pkg: 'mysql-server'
      },
      squid: {
        instKey: 'squidInstalled', runKey: 'squidRunning', enKey: 'squidEnabled', pid: 1740,
        desc: 'Squid Web Proxy Server', bin: '/usr/sbin/squid --foreground -sYC', pkg: 'squid'
      }
    };

    const meta = validServices[service];
    if (!meta) {
      return { code: 4, stdout: '', stderr: `Unit ${args[1] || ''}.service could not be found.` };
    }

    if (!this.state[meta.instKey]) {
      return {
        code: 4,
        stdout: '',
        stderr: `Unit ${service}.service could not be found. (Paket belum terpasang — jalankan: sudo apt install ${meta.pkg} -y)`
      };
    }

    if (action === 'status') {
      const enabledStr = this.state[meta.enKey] ? 'enabled' : 'disabled';
      if (this.state[meta.runKey]) {
        return {
          code: 0,
          stdout: `● ${service}.service - ${meta.desc}\n     Loaded: loaded (/lib/systemd/system/${service}.service; ${enabledStr}; vendor preset: enabled)\n     Active: active (running) since Tue 2026-12-01 08:15:10 WIB\n   Main PID: ${meta.pid} (${service})\n      Tasks: 3 (limit: 9345)\n     Memory: 24.6M\n        CPU: 185ms\n     CGroup: /system.slice/${service}.service\n             └─${meta.pid} ${meta.bin}`,
          stderr: ''
        };
      } else {
        return {
          code: 3,
          stdout: `● ${service}.service - ${meta.desc}\n     Loaded: loaded (/lib/systemd/system/${service}.service; ${enabledStr}; vendor preset: enabled)\n     Active: inactive (dead) since Tue 2026-12-01 08:20:00 WIB`,
          stderr: ''
        };
      }
    }

    if (action === 'start' || action === 'restart' || action === 'reload') {
      this.state[meta.runKey] = true;
      this.updateServiceBadges();
      return { code: 0, stdout: '', stderr: '' };
    }

    if (action === 'stop') {
      this.state[meta.runKey] = false;
      this.updateServiceBadges();
      return { code: 0, stdout: '', stderr: '' };
    }

    if (action === 'enable') {
      this.state[meta.enKey] = true;
      return { code: 0, stdout: `Synchronizing state of ${service}.service with SysV service script...\nCreated symlink /etc/systemd/system/multi-user.target.wants/${service}.service.`, stderr: '' };
    }

    if (action === 'disable') {
      this.state[meta.enKey] = false;
      return { code: 0, stdout: `Removed /etc/systemd/system/multi-user.target.wants/${service}.service.`, stderr: '' };
    }

    return { code: 1, stdout: '', stderr: `Unknown operation '${action}'.` };
  }

  cmdApt(args) {
    if (args.includes('update')) {
      return super.cmdApt(args);
    }
    if (args.includes('install')) {
      const pkgs = args.filter(a => a !== 'install' && !a.startsWith('-'));
      const pkg = pkgs[0] || 'net-tools';
      if (pkgs.includes('apache2')) {
        this.state.apacheInstalled = true;
        this.state.apacheRunning = true;
      }
      if (pkgs.includes('mysql-server') || pkgs.includes('mysql')) {
        this.state.mysqlInstalled = true;
        this.state.mysqlRunning = true;
      }
      if (pkgs.includes('squid')) {
        this.state.squidInstalled = true;
        this.state.squidRunning = true;
      }
      if (pkgs.includes('dnsutils')) {
        this.state.dnsutilsInstalled = true;
      }
      this.updateServiceBadges();
      return {
        code: 0,
        stdout: `Reading package lists... Done\nBuilding dependency tree... Done\nReading state information... Done\nThe following NEW packages will be installed:\n  ${pkgs.join(' ') || pkg}\n0 upgraded, ${pkgs.length || 1} newly installed, 0 to remove.\nSetting up ${pkgs.join(' ') || pkg} ... Done`,
        stderr: ''
      };
    }
    return super.cmdApt(args);
  }

  cmdApache2ctl(args) {
    if (!this.state.apacheInstalled) {
      return { code: 127, stdout: '', stderr: 'bash: apache2ctl: command not found' };
    }
    if (args.includes('configtest') || args.includes('-t')) {
      return { code: 0, stdout: 'Syntax OK', stderr: '' };
    }
    return { code: 0, stdout: 'AH00558: apache2: Syntax OK', stderr: '' };
  }

  cmdSquid(args) {
    if (!this.state.squidInstalled) {
      return { code: 127, stdout: '', stderr: 'bash: squid: command not found (Install dengan: sudo apt install squid -y)' };
    }
    if (args.includes('-k') && args.includes('parse')) {
      return {
        code: 0,
        stdout: `2026/12/01 08:30:12| Processing Configuration File: /etc/squid/squid.conf (depth 0)\n2026/12/01 08:30:12| Configuration parsed with 0 errors.`,
        stderr: ''
      };
    }
    return { code: 0, stdout: 'Squid Cache: Version 5.2', stderr: '' };
  }

  // =========================================================================
  // Network & DNS: ip addr show, dig, host, curl
  // =========================================================================
  cmdIp(args) {
    const sub = args[0] || '';
    if (sub === 'addr' || sub === 'a' || sub === 'address' || args.length === 0) {
      return {
        code: 0,
        stdout: `1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000\n    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00\n    inet 127.0.0.1/8 scope host lo\n       valid_lft forever preferred_lft forever\n2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000\n    link/ether 08:00:27:8e:4c:89 brd ff:ff:ff:ff:ff:ff\n    inet 192.168.1.50/24 brd 192.168.1.255 scope global dynamic eth0\n       valid_lft 86100sec preferred_lft 86100sec`,
        stderr: ''
      };
    }
    return super.cmdIfconfig(args);
  }

  cmdDig(args) {
    const shortMode = args.includes('+short');
    const upperArgs = args.map(a => a.toUpperCase());
    const type = upperArgs.includes('MX') ? 'MX' : (upperArgs.includes('NS') ? 'NS' : 'A');
    const domain = args.find(a => !a.startsWith('+') && !a.startsWith('-') && !['A', 'MX', 'NS', 'TXT'].includes(a.toUpperCase())) || 'google.com';

    const aRecord = domain.includes('unila') ? '103.111.140.15' : '142.250.190.14';
    const mxRecord = domain.includes('unila') ? '10 aspmx.l.google.com.' : '10 smtp.google.com.';

    if (shortMode) {
      return { code: 0, stdout: type === 'MX' ? mxRecord : aRecord, stderr: '' };
    }
    return {
      code: 0,
      stdout: `; <<>> DiG 9.18.18-0ubuntu0.22.04 <<>> ${domain} ${type}\n;; ANSWER SECTION:\n${domain}.\t\t300\tIN\t${type}\t${type === 'MX' ? mxRecord : aRecord}\n\n;; Query time: 18 msec\n;; SERVER: 127.0.0.53#53(127.0.0.53)`,
      stderr: ''
    };
  }

  cmdHost(args) {
    const domain = args[0] || 'unila.ac.id';
    const ip = domain.includes('unila') ? '103.111.140.15' : '142.250.190.14';
    return {
      code: 0,
      stdout: `${domain} has address ${ip}\n${domain} mail is handled by 10 aspmx.l.google.com.`,
      stderr: ''
    };
  }

  getHostsMap() {
    const hostsNode = this.vfs.getNode('/etc/hosts');
    const map = {
      'localhost': '127.0.0.1',
      '127.0.0.1': '127.0.0.1',
      '192.168.1.50': '192.168.1.50'
    };
    if (hostsNode && hostsNode.content) {
      const lines = hostsNode.content.split(/\r?\n/);
      for (const line of lines) {
        const clean = line.split('#')[0].trim();
        if (!clean) continue;
        const parts = clean.split(/\s+/);
        if (parts.length >= 2) {
          const ip = parts[0];
          for (let i = 1; i < parts.length; i++) {
            map[parts[i].toLowerCase()] = ip;
          }
        }
      }
    }
    return map;
  }

  resolveWebTarget(urlStr) {
    let raw = urlStr.trim();
    if (!raw.startsWith('http://') && !raw.startsWith('https://')) {
      raw = 'http://' + raw;
    }
    let parsed;
    try {
      parsed = new URL(raw);
    } catch (e) {
      return { error: `curl: (6) Could not resolve host: ${urlStr}` };
    }
    const hostname = parsed.hostname.toLowerCase();
    const pathname = parsed.pathname || '/';
    const hostsMap = this.getHostsMap();

    const mappedIp = hostsMap[hostname];
    const isLocalHost = mappedIp === '192.168.1.50' || mappedIp === '127.0.0.1' || hostname === '192.168.1.50' || hostname === 'localhost' || hostname === '127.0.0.1';
    const isExternalKnown = ['example.com', 'www.example.com', 'google.com', 'unila.ac.id'].includes(hostname);

    if (!isLocalHost && !isExternalKnown) {
      return { error: `curl: (6) Could not resolve host: ${hostname}` };
    }

    return { hostname, pathname, isLocalHost, isExternalKnown, mappedIp: mappedIp || '93.184.216.34' };
  }

  findHtmlForWebPath(pathname) {
    let cleanPath = (pathname || '/').replace(/\/+$/, '');
    if (!cleanPath) cleanPath = '/';
    const fsPath = cleanPath === '/' ? '/var/www/html/index.html' : `/var/www/html${cleanPath}`;
    let node = this.vfs.getNode(fsPath);
    if (node && node.type === 'dir') {
      if (node.children['index.html']) {
        node = node.children['index.html'];
      } else {
        const firstHtml = Object.values(node.children).find(c => c.type === 'file' && c.name.endsWith('.html'));
        node = firstHtml || node;
      }
    }
    return node;
  }

  cmdCurl(args) {
    let headOnly = false;
    let proxyUrl = null;
    let targetUrl = null;

    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === '-I' || a === '--head') {
        headOnly = true;
      } else if (a === '--proxy' || a === '-x') {
        proxyUrl = args[++i] || '';
      } else if (a.startsWith('--proxy=')) {
        proxyUrl = a.slice(8);
      } else if (!a.startsWith('-')) {
        targetUrl = a;
      }
    }

    if (!targetUrl) {
      return { code: 2, stdout: '', stderr: 'curl: try \'curl --help\' for more information' };
    }

    if (proxyUrl) {
      if (!this.state.squidInstalled || !this.state.squidRunning) {
        return { code: 7, stdout: '', stderr: `curl: (7) Failed to connect to localhost port 3128 after 0 ms: Connection refused` };
      }
      const logLine = `${(Date.now() / 1000).toFixed(3)}     42 127.0.0.1 TCP_MISS/200 1548 ${headOnly ? 'HEAD' : 'GET'} ${targetUrl} - HIER_DIRECT/93.184.216.34 text/html`;
      this.vfs.appendFile('/var/log/squid/access.log', logLine);
    }

    const target = this.resolveWebTarget(targetUrl);
    if (target.error) {
      return { code: 6, stdout: '', stderr: target.error };
    }

    if (target.isLocalHost) {
      if (!this.state.apacheRunning) {
        return { code: 7, stdout: '', stderr: `curl: (7) Failed to connect to ${target.hostname} port 80 after 0 ms: Connection refused` };
      }
      const node = this.findHtmlForWebPath(target.pathname);
      const status = node ? '200 OK' : '404 Not Found';
      const statusCode = node ? 200 : 404;

      this.vfs.appendFile('/var/log/apache2/access.log', `127.0.0.1 - - [01/Dec/2026:08:35:00 +0700] "${headOnly ? 'HEAD' : 'GET'} ${target.pathname} HTTP/1.1" ${statusCode} 512 "-" "curl/7.81.0"`);
      if (!node) {
        this.vfs.appendFile('/var/log/apache2/error.log', `[Thu Dec 01 08:35:00 2026] [core:info] AH00128: File does not exist: /var/www/html${target.pathname}`);
      }

      const headers = `HTTP/1.1 ${status}\nDate: Tue, 01 Dec 2026 08:35:00 GMT\nServer: Apache/2.4.52 (Ubuntu)\nContent-Type: text/html; charset=UTF-8${proxyUrl ? '\nVia: 1.1 ubuntu-server (squid/5.2)' : ''}`;
      if (headOnly) {
        return { code: 0, stdout: headers, stderr: '' };
      }
      if (!node) {
        return { code: 0, stdout: `<!DOCTYPE HTML><html><head><title>404 Not Found</title></head><body><h1>Not Found</h1><p>The requested URL was not found on this server.</p></body></html>`, stderr: '' };
      }
      if (node.type === 'dir') {
        const files = Object.keys(node.children).join(', ');
        return { code: 0, stdout: `<html><body><h1>Index of ${target.pathname}</h1><p>${files}</p></body></html>`, stderr: '' };
      }
      return { code: 0, stdout: node.content, stderr: '' };
    }

    // External target (e.g. example.com via squid)
    const extHeaders = `HTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8\nServer: ECS (dcb/7F84)${proxyUrl ? '\nVia: 1.1 ubuntu-server (squid/5.2)' : ''}`;
    if (headOnly) {
      return { code: 0, stdout: extHeaders, stderr: '' };
    }
    return {
      code: 0,
      stdout: `<!doctype html><html><head><title>Example Domain</title></head><body><h1>Example Domain</h1><p>This domain is for use in illustrative examples.</p></body></html>`,
      stderr: ''
    };
  }

  // =========================================================================
  // MySQL Client & In-Memory SQL Execution Engine
  // =========================================================================
  cmdMysql(args) {
    if (!this.state.mysqlInstalled || !this.state.mysqlRunning) {
      return { code: 1, stdout: '', stderr: `ERROR 2002 (HY000): Can't connect to local MySQL server through socket '/var/run/mysqld/mysqld.sock' (2)` };
    }

    let user = 'root';
    let passProvided = false;
    let inlinePass = '';
    let dbName = null;
    let execQuery = null;

    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === '-u' && args[i + 1]) {
        user = args[++i];
      } else if (a.startsWith('-u')) {
        user = a.slice(2);
      } else if (a === '-p') {
        passProvided = true;
      } else if (a.startsWith('-p')) {
        passProvided = true;
        inlinePass = a.slice(2);
      } else if (a === '-e' && args[i + 1]) {
        execQuery = args[++i];
      } else if (!a.startsWith('-')) {
        dbName = a;
      }
    }

    const userRec = this.mysqlState.users[user];
    if (!userRec) {
      return { code: 1, stdout: '', stderr: `ERROR 1045 (28000): Access denied for user '${user}'@'localhost' (using password: ${passProvided ? 'YES' : 'NO'})` };
    }

    if (user !== 'root' && passProvided && inlinePass && inlinePass !== userRec.password) {
      return { code: 1, stdout: '', stderr: `ERROR 1045 (28000): Access denied for user '${user}'@'localhost' (using password: YES)` };
    }

    if (dbName) {
      if (!this.mysqlState.databases[dbName]) {
        return { code: 1, stdout: '', stderr: `ERROR 1049 (42000): Unknown database '${dbName}'` };
      }
      const hasGrant = userRec.grants.includes('*.*') || userRec.grants.includes(`${dbName}.*`);
      if (!hasGrant) {
        return { code: 1, stdout: '', stderr: `ERROR 1044 (42000): Access denied for user '${user}'@'localhost' to database '${dbName}'` };
      }
    }

    if (execQuery) {
      this.mysqlState.activeUser = user;
      this.mysqlState.activeDb = dbName;
      const out = this.executeSqlStatements(execQuery);
      return { code: out.hasError ? 1 : 0, stdout: out.hasError ? '' : out.output, stderr: out.hasError ? out.output : '' };
    }

    // Open interactive mysql> session
    this.openMysqlSession(user, dbName, user !== 'root' && passProvided && !inlinePass);
    return { code: 0, stdout: '', stderr: '' };
  }

  openMysqlSession(user, dbName, awaitingPassword = false) {
    this.mysqlState.activeUser = user;
    this.mysqlState.activeDb = dbName || null;
    this.mysqlState.buffer = '';

    this.activeMysqlSession = { user, db: dbName, awaitingPassword };

    if (this.promptLineEl) this.promptLineEl.classList.add('hidden');
    if (this.mysqlBoxEl) this.mysqlBoxEl.classList.remove('hidden');

    if (awaitingPassword) {
      if (this.mysqlHistoryEl) this.mysqlHistoryEl.textContent = `Authenticating MySQL user '${user}'@'localhost'...`;
      if (this.mysqlPromptLabelEl) this.mysqlPromptLabelEl.textContent = 'Enter password:';
      if (this.mysqlPromptHintEl) this.mysqlPromptHintEl.textContent = `Masukkan password user '${user}' lalu tekan Enter.`;
    } else {
      if (this.mysqlHistoryEl) {
        this.mysqlHistoryEl.textContent = `Welcome to the MySQL monitor.\nServer version: 8.0.35-0ubuntu0.22.04.1 (Ubuntu)\nType 'EXIT;' or '\\q' to exit.\n`;
      }
      if (this.mysqlPromptLabelEl) this.mysqlPromptLabelEl.textContent = 'mysql>';
      if (this.mysqlPromptHintEl) this.mysqlPromptHintEl.innerHTML = `Ketik query SQL diakhiri titik koma <code>;</code> (atau paste banyak baris). Ketik <code>EXIT;</code> untuk keluar.`;
    }

    if (this.mysqlInputEl) {
      this.mysqlInputEl.type = awaitingPassword ? 'password' : 'text';
      this.mysqlInputEl.value = '';
      this.mysqlInputEl.focus();
    }
    this.scrollToBottom();
  }

  closeMysqlSession(msg = 'Bye') {
    this.activeMysqlSession = null;
    this.mysqlState.buffer = '';
    if (this.mysqlBoxEl) this.mysqlBoxEl.classList.add('hidden');
    if (this.promptLineEl) this.promptLineEl.classList.remove('hidden');
    if (this.mysqlInputEl) this.mysqlInputEl.type = 'text';
    if (msg) this.appendOutputLine(msg, 'info');
    if (this.inputEl) this.inputEl.focus();
    window.dispatchEvent(new CustomEvent('osquest_command_executed', {
      detail: { cmd: 'mysql exit', output: msg, code: 0 }
    }));
    this.scrollToBottom();
  }

  handleMysqlLine(line) {
    if (!this.activeMysqlSession) return;

    if (this.activeMysqlSession.awaitingPassword) {
      const userRec = this.mysqlState.users[this.activeMysqlSession.user];
      if (!userRec || line !== userRec.password) {
        this.closeMysqlSession(`ERROR 1045 (28000): Access denied for user '${this.activeMysqlSession.user}'@'localhost' (using password: YES)`);
        return;
      }
      this.activeMysqlSession.awaitingPassword = false;
      if (this.mysqlInputEl) this.mysqlInputEl.type = 'text';
      if (this.mysqlPromptLabelEl) this.mysqlPromptLabelEl.textContent = 'mysql>';
      if (this.mysqlPromptHintEl) this.mysqlPromptHintEl.innerHTML = `Ketik query SQL diakhiri titik koma <code>;</code>. Ketik <code>EXIT;</code> untuk keluar.`;
      if (this.mysqlHistoryEl) {
        this.mysqlHistoryEl.textContent = `Welcome to the MySQL monitor (user: ${this.activeMysqlSession.user}).\nType 'EXIT;' to exit.\n`;
      }
      return;
    }

    const trimmed = line.trim();
    if (!trimmed) return;

    if (this.mysqlHistoryEl) {
      const prefix = this.mysqlState.buffer ? '    -> ' : 'mysql> ';
      this.mysqlHistoryEl.textContent += `${prefix}${trimmed}\n`;
    }

    if (/^(exit|quit|\\q);?$/i.test(trimmed)) {
      if (this.quest) this.quest.recordCommand('mysql> EXIT;', 'Bye', 0);
      this.closeMysqlSession('Bye');
      return;
    }

    this.mysqlState.buffer += (this.mysqlState.buffer ? ' ' : '') + trimmed;
    if (this.mysqlState.buffer.trim().endsWith(';')) {
      const sqlBlock = this.mysqlState.buffer.trim();
      this.mysqlState.buffer = '';
      if (this.mysqlPromptLabelEl) this.mysqlPromptLabelEl.textContent = 'mysql>';

      const res = this.executeSqlStatements(sqlBlock);
      if (this.mysqlHistoryEl && res.output) {
        this.mysqlHistoryEl.textContent += res.output + '\n';
        this.mysqlHistoryEl.scrollTop = this.mysqlHistoryEl.scrollHeight;
      }

      if (this.quest) {
        this.quest.recordCommand(`mysql> ${sqlBlock}`, res.output, res.hasError ? 1 : 0);
      }
      window.dispatchEvent(new CustomEvent('osquest_command_executed', {
        detail: { cmd: `mysql> ${sqlBlock}`, output: res.output, code: res.hasError ? 1 : 0 }
      }));
    } else {
      if (this.mysqlPromptLabelEl) this.mysqlPromptLabelEl.textContent = '    ->';
    }
    this.scrollToBottom();
  }

  executeSqlStatements(sqlBlock) {
    const stmts = sqlBlock.split(';').map(s => s.trim()).filter(s => s.length > 0);
    const outputs = [];
    let hasError = false;

    for (const stmt of stmts) {
      const r = this._executeSingleSql(stmt);
      if (r.error) {
        hasError = true;
        outputs.push(r.error);
      } else if (r.output) {
        outputs.push(r.output);
      }
    }
    return { output: outputs.join('\n'), hasError };
  }

  _executeSingleSql(stmt) {
    const upper = stmt.trim().toUpperCase();

    if (upper === 'SHOW DATABASES') {
      const dbs = Object.keys(this.mysqlState.databases);
      return { output: `Databases: ${dbs.length ? dbs.join(', ') : '(none)'}` };
    }

    if (upper === 'SHOW TABLES') {
      if (!this.mysqlState.activeDb) return { error: 'ERROR 1046 (3D000): No database selected' };
      const tbls = Object.keys(this.mysqlState.databases[this.mysqlState.activeDb].tables);
      return { output: `Tables in ${this.mysqlState.activeDb}: ${tbls.length ? tbls.join(', ') : 'Empty set'}` };
    }

    let m = stmt.match(/^CREATE\s+DATABASE\s+(?:IF\s+NOT\s+EXISTS\s+)?`?([A-Za-z0-9_]+)`?/i);
    if (m) {
      const db = m[1];
      if (!this.mysqlState.databases[db]) {
        this.mysqlState.databases[db] = { tables: {} };
      }
      return { output: `Query OK, 1 row affected (0.01 sec)` };
    }

    m = stmt.match(/^USE\s+`?([A-Za-z0-9_]+)`?/i);
    if (m) {
      const db = m[1];
      if (!this.mysqlState.databases[db]) {
        return { error: `ERROR 1049 (42000): Unknown database '${db}'` };
      }
      this.mysqlState.activeDb = db;
      return { output: `Database changed` };
    }

    m = stmt.match(/^CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?`?([A-Za-z0-9_]+)`?\s*\(([\s\S]+)\)$/i);
    if (m) {
      if (!this.mysqlState.activeDb) return { error: 'ERROR 1046 (3D000): No database selected' };
      const tblName = m[1];
      const colsRaw = m[2];
      const colParts = [];
      let depth = 0;
      let cur = '';
      for (const ch of colsRaw) {
        if (ch === '(') depth++;
        else if (ch === ')') depth--;
        if (ch === ',' && depth === 0) {
          colParts.push(cur.trim());
          cur = '';
        } else {
          cur += ch;
        }
      }
      if (cur.trim()) colParts.push(cur.trim());

      const columns = [];
      for (const p of colParts) {
        if (/^(PRIMARY|FOREIGN|UNIQUE|KEY|CONSTRAINT|INDEX)\b/i.test(p)) continue;
        const colName = p.split(/\s+/)[0].replace(/`/g, '');
        if (colName) columns.push(colName);
      }

      this.mysqlState.databases[this.mysqlState.activeDb].tables[tblName] = {
        columns,
        rows: [],
        rawDef: colsRaw
      };
      return { output: `Query OK, 0 rows affected (0.02 sec)` };
    }

    m = stmt.match(/^INSERT\s+INTO\s+`?([A-Za-z0-9_]+)`?\s*(?:\(([^)]+)\))?\s*VALUES\s*([\s\S]+)$/i);
    if (m) {
      if (!this.mysqlState.activeDb) return { error: 'ERROR 1046 (3D000): No database selected' };
      const tblName = m[1];
      const tbl = this.mysqlState.databases[this.mysqlState.activeDb].tables[tblName];
      if (!tbl) return { error: `ERROR 1146 (42S02): Table '${this.mysqlState.activeDb}.${tblName}' doesn't exist` };

      const colList = m[2] ? m[2].split(',').map(c => c.trim().replace(/`/g, '')) : tbl.columns.filter(c => c.toLowerCase() !== 'id' && c.toLowerCase() !== 'id_alat');
      const valuesBlob = m[3].trim();
      const rowMatches = [...valuesBlob.matchAll(/\(([^)]+)\)/g)];
      let added = 0;
      for (const rm of rowMatches) {
        const vals = rm[1].split(',').map(v => v.trim().replace(/^['"]|['"]$/g, ''));
        const rowObj = {};
        if (tbl.columns.length > 0 && (tbl.columns[0].toLowerCase() === 'id' || tbl.columns[0].toLowerCase() === 'id_alat') && vals.length < tbl.columns.length) {
          rowObj[tbl.columns[0]] = tbl.rows.length + 1;
        }
        colList.forEach((col, idx) => {
          rowObj[col] = vals[idx] !== undefined ? vals[idx] : '';
        });
        tbl.rows.push(rowObj);
        added++;
      }
      return { output: `Query OK, ${added} row(s) affected (0.01 sec)` };
    }

    m = stmt.match(/^SELECT\s+(.+?)\s+FROM\s+`?([A-Za-z0-9_]+)`?/i);
    if (m) {
      if (!this.mysqlState.activeDb) return { error: 'ERROR 1046 (3D000): No database selected' };
      const tblName = m[2];
      const tbl = this.mysqlState.databases[this.mysqlState.activeDb].tables[tblName];
      if (!tbl) return { error: `ERROR 1146 (42S02): Table '${this.mysqlState.activeDb}.${tblName}' doesn't exist` };
      if (tbl.rows.length === 0) return { output: `Empty set (0.00 sec)` };

      const headers = tbl.columns.length ? tbl.columns : Object.keys(tbl.rows[0]);
      const lines = [headers.join(' | '), '-'.repeat(headers.join(' | ').length)];
      for (const r of tbl.rows) {
        lines.push(headers.map(h => r[h] !== undefined ? r[h] : '').join(' | '));
      }
      lines.push(`${tbl.rows.length} row(s) in set (0.00 sec)`);
      return { output: lines.join('\n') };
    }

    m = stmt.match(/^CREATE\s+USER\s+(?:IF\s+NOT\s+EXISTS\s+)?'([^']+)'@'([^']+)'\s+IDENTIFIED\s+BY\s+'([^']*)'/i);
    if (m) {
      this.mysqlState.users[m[1]] = { host: m[2], password: m[3], grants: [] };
      return { output: `Query OK, 0 rows affected (0.01 sec)` };
    }

    m = stmt.match(/^GRANT\s+.+?\s+ON\s+`?([A-Za-z0-9_*]+)`?\.\*\s+TO\s+'([^']+)'@'([^']+)'/i);
    if (m) {
      const dbTarget = m[1];
      const userName = m[2];
      if (!this.mysqlState.users[userName]) {
        return { error: `ERROR 1410 (42000): You are not allowed to create a user with GRANT` };
      }
      this.mysqlState.users[userName].grants.push(`${dbTarget}.*`);
      return { output: `Query OK, 0 rows affected (0.01 sec)` };
    }

    if (/^FLUSH\s+PRIVILEGES/i.test(stmt)) {
      return { output: `Query OK, 0 rows affected (0.00 sec)` };
    }

    if (/^(DESC|DESCRIBE)\s+`?([A-Za-z0-9_]+)`?/i.test(stmt)) {
      const tblName = stmt.split(/\s+/)[1].replace(/`/g, '');
      const tbl = this.mysqlState.activeDb && this.mysqlState.databases[this.mysqlState.activeDb].tables[tblName];
      if (!tbl) return { error: `ERROR 1146 (42S02): Table doesn't exist` };
      return { output: `Columns: ${tbl.columns.join(', ')}` };
    }

    return { error: `ERROR 1064 (42000): Syntax SQL tidak dikenali atau belum didukung di simulator: '${stmt}'` };
  }

  updateServiceBadges() {
    const updateOne = (id, inst, run) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (!inst) {
        el.textContent = 'Not Installed';
        el.className = 'text-amber';
      } else if (run) {
        el.textContent = 'Active';
        el.className = 'green-text';
      } else {
        el.textContent = 'Stopped';
        el.className = 'text-danger';
      }
    };
    updateOne('apacheStatusPill', this.state.apacheInstalled, this.state.apacheRunning);
    updateOne('mysqlStatusPill', this.state.mysqlInstalled, this.state.mysqlRunning);
    updateOne('squidStatusPill', this.state.squidInstalled, this.state.squidRunning);
  }
}

window.J6TerminalEngine = J6TerminalEngine;
