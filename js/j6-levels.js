/**
 * Level, Evaluation, Dual-Hint & 20-MCQ Engine for OS-QUEST Post-Test Judul 6
 * Materi: Server dan Layanan (Apache2, MySQL, DNS/hosts, Squid, Integrasi Tugas Akhir, 20 PG)
 */

const J6_LEVEL6_QUESTIONS = [
  {
    num: 1,
    question: "Seorang administrator menjalankan perintah untuk mengaktifkan layanan Apache. Setelah itu, administrator mematikan dan menyalakan kembali server Ubuntu. Apache ternyata tidak berjalan secara otomatis. Berdasarkan mekanisme pengelolaan layanan Linux, penyebab paling tepat adalah ...",
    options: {
      A: "Layanan yang dijalankan secara manual otomatis dihapus ketika sistem dimatikan.",
      B: "Perintah menjalankan layanan tidak selalu mengatur layanan agar aktif secara otomatis saat booting.",
      C: "Apache hanya dapat berjalan apabila terminal administrator tetap terbuka.",
      D: "Systemd tidak mendukung pengelolaan layanan Apache."
    },
    answer: "B"
  },
  {
    num: 2,
    question: "Pada Ubuntu Server, administrator ingin memastikan sebuah layanan berjalan tanpa mengubah kondisi layanan tersebut. Tindakan yang paling tepat adalah ...",
    options: {
      A: "Menggunakan perintah stop kemudian start.",
      B: "Menggunakan perintah disable kemudian enable.",
      C: "Menggunakan pemeriksaan status layanan.",
      D: "Menghapus dan memasang kembali paket layanan."
    },
    answer: "C"
  },
  {
    num: 3,
    question: "Perhatikan kondisi berikut: Apache berstatus aktif; website dapat diakses menggunakan browser; hasil curl -I menunjukkan HTTP 302 Found. Kesimpulan yang paling tepat adalah ...",
    options: {
      A: "Apache gagal menjalankan proses web server.",
      B: "Server mengalihkan permintaan menuju alamat atau lokasi lain.",
      C: "Browser berhasil mengakses website, sehingga respons 302 tidak mungkin terjadi.",
      D: "Server mengalami kerusakan database."
    },
    answer: "B"
  },
  {
    num: 4,
    question: "Seorang administrator ingin menjalankan layanan pada Ubuntu Server yang masih menggunakan mekanisme SysV Init. Berdasarkan materi pengelolaan layanan Linux, pasangan alat yang paling sesuai adalah ...",
    options: {
      A: "systemctl dan journalctl saja.",
      B: "dig dan host.",
      C: "curl dan wget.",
      D: "service dan skrip pada /etc/init.d/."
    },
    answer: "D"
  },
  {
    num: 5,
    question: "Sebuah layanan menggunakan systemd untuk mengelola prosesnya. Administrator ingin memastikan layanan tidak dijalankan secara otomatis ketika sistem booting berikutnya, tetapi tidak ingin menghentikan layanan yang sedang berjalan. Tindakan yang sesuai adalah ...",
    options: {
      A: "Menggunakan stop.",
      B: "Menggunakan disable.",
      C: "Menggunakan restart.",
      D: "Menggunakan status."
    },
    answer: "B"
  },
  {
    num: 6,
    question: "Sebuah organisasi ingin menyediakan layanan yang memungkinkan komputer klien mengakses halaman web melalui jaringan. Di antara jenis server berikut, layanan yang secara langsung menangani kebutuhan tersebut adalah ...",
    options: {
      A: "Database server.",
      B: "Email server.",
      C: "Web server.",
      D: "File server."
    },
    answer: "C"
  },
  {
    num: 7,
    question: "Sebuah aplikasi web membutuhkan sistem untuk menyimpan informasi pelanggan, inventaris, dan catatan transaksi agar dapat diolah kembali. Jenis layanan server yang paling tepat untuk kebutuhan tersebut adalah ...",
    options: {
      A: "Proxy server.",
      B: "Database server.",
      C: "DNS server.",
      D: "Game server."
    },
    answer: "B"
  },
  {
    num: 8,
    question: "Sebuah perusahaan menggunakan sistem yang menyimpan data semi-terstruktur dan membutuhkan dukungan tipe JSON serta JSONB. Berdasarkan karakteristik DBMS pada modul, pilihan yang paling sesuai adalah ...",
    options: {
      A: "Apache.",
      B: "MySQL.",
      C: "Squid.",
      D: "PostgreSQL."
    },
    answer: "D"
  },
  {
    num: 9,
    question: "Administrator membuat database inventaris dan ingin setiap peralatan memiliki identitas unik. Apabila atribut identitas tidak ditentukan dengan benar, masalah yang paling mungkin terjadi adalah ...",
    options: {
      A: "Data tidak memiliki penanda unik yang dapat digunakan untuk membedakan setiap baris secara konsisten.",
      B: "Server tidak dapat menerjemahkan nama domain.",
      C: "Apache tidak dapat membaca file HTML.",
      D: "Squid tidak dapat menggunakan port default."
    },
    answer: "A"
  },
  {
    num: 10,
    question: "Sebuah aplikasi menggunakan MySQL. Administrator telah membuat database dan tabel, tetapi aplikasi masih gagal mengakses data menggunakan akun khusus aplikasi. Hal yang paling relevan untuk diperiksa adalah ...",
    options: {
      A: "MX record domain aplikasi.",
      B: "Port default Squid.",
      C: "Hak akses atau privilege pengguna terhadap database.",
      D: "Kepemilikan access log Apache."
    },
    answer: "C"
  },
  {
    num: 11,
    question: "Ketika administrator melakukan pencarian A record sebuah domain, informasi yang diperoleh berbeda dengan pencarian MX record. Pernyataan yang benar adalah ...",
    options: {
      A: "A record menyimpan informasi mail server, sedangkan MX record menyimpan alamat IPv4.",
      B: "A record berkaitan dengan alamat IPv4, sedangkan MX record berkaitan dengan mail server.",
      C: "Keduanya hanya digunakan untuk menyimpan alamat server database.",
      D: "Keduanya berfungsi untuk menjalankan layanan Apache."
    },
    answer: "B"
  },
  {
    num: 12,
    question: "Administrator telah menambahkan domain lokal ke file /etc/hosts pada Ubuntu Server. Namun, komputer lain tidak dapat menggunakan domain tersebut untuk mengakses server. Penjelasan yang paling tepat adalah ...",
    options: {
      A: "File /etc/hosts pada satu komputer otomatis dibagikan kepada seluruh komputer jaringan.",
      B: "Domain lokal hanya dapat digunakan apabila MySQL aktif.",
      C: "Squid harus dijalankan sebelum konfigurasi hosts dapat digunakan.",
      D: "Pemetaan pada /etc/hosts berlaku pada sistem yang memiliki konfigurasi tersebut dan tidak otomatis diterapkan ke seluruh klien."
    },
    answer: "D"
  },
  {
    num: 13,
    question: "Sebuah server memiliki layanan Apache dan Squid. Administrator mengubah konfigurasi Apache, tetapi Squid tidak mengalami perubahan perilaku. Hal ini terjadi karena ...",
    options: {
      A: "Apache dan Squid merupakan layanan berbeda dengan konfigurasi dan fungsi masing-masing.",
      B: "Apache selalu menjadi bagian dari proses Squid.",
      C: "Squid hanya bekerja ketika Apache dihentikan.",
      D: "Seluruh konfigurasi server Linux disimpan pada satu file yang sama."
    },
    answer: "A"
  },
  {
    num: 14,
    question: "Administrator melakukan pemeriksaan konfigurasi Squid sebelum menjalankan layanan. Tujuan utama tindakan tersebut adalah ...",
    options: {
      A: "Memeriksa seluruh data yang tersimpan dalam MySQL.",
      B: "Mengubah alamat IP server secara otomatis.",
      C: "Memastikan konfigurasi dapat dibaca dan tidak terdapat kesalahan sintaks yang mengganggu layanan.",
      D: "Menghapus seluruh permintaan akses lama pada log."
    },
    answer: "C"
  },
  {
    num: 15,
    question: "Sebuah klien menggunakan proxy lokal Squid dengan port default. Ketika klien mengirimkan permintaan melalui proxy, komponen yang pertama kali menerima permintaan tersebut adalah ...",
    options: {
      A: "Database MySQL.",
      B: "Layanan Apache pada server tujuan.",
      C: "DNS record MX.",
      D: "Layanan Squid pada komputer yang bertindak sebagai proxy."
    },
    answer: "D"
  },
  {
    num: 16,
    question: "Setelah melakukan pengujian menggunakan Squid, administrator menemukan catatan permintaan pada access.log. Informasi tersebut paling tepat digunakan untuk ...",
    options: {
      A: "Mengetahui struktur tabel dan atribut database.",
      B: "Memeriksa aktivitas permintaan akses yang melewati proxy.",
      C: "Mengetahui daftar seluruh file dalam direktori web Apache.",
      D: "Mengubah hak akses seluruh pengguna Linux."
    },
    answer: "B"
  },
  {
    num: 17,
    question: "Administrator menjalankan curl -I terhadap sebuah website dan memperoleh respons HTTP 404 Not Found. Sementara itu, halaman utama website dapat diakses dengan normal. Kesimpulan yang paling tepat adalah ...",
    options: {
      A: "Seluruh layanan Apache telah berhenti.",
      B: "Server kehilangan seluruh alamat IP.",
      C: "Sumber daya atau alamat yang diminta tidak ditemukan, tetapi hal tersebut tidak otomatis berarti seluruh web server gagal.",
      D: "MySQL tidak dapat membuat tabel baru."
    },
    answer: "C"
  },
  {
    num: 18,
    question: "Sebuah website menggunakan Apache untuk menyediakan halaman dan MySQL untuk menyimpan informasi inventaris. Ketika MySQL mengalami gangguan, halaman statis masih dapat ditampilkan, tetapi informasi inventaris gagal dimuat. Hal ini menunjukkan bahwa ...",
    options: {
      A: "Apache dan MySQL memiliki fungsi berbeda dan aplikasi dapat bergantung pada keduanya untuk fitur yang berbeda.",
      B: "Apache secara otomatis menggantikan seluruh fungsi MySQL.",
      C: "MySQL hanya digunakan untuk mengatur nama domain.",
      D: "Semua halaman website harus selalu dihasilkan langsung oleh MySQL."
    },
    answer: "A"
  },
  {
    num: 19,
    question: "Administrator menemukan bahwa Apache gagal dijalankan setelah dilakukan perubahan konfigurasi. Agar dapat mengetahui penyebab kegagalan secara lebih tepat, tindakan yang paling relevan adalah ...",
    options: {
      A: "Menghapus database MySQL.",
      B: "Mengganti seluruh nama domain lokal.",
      C: "Menghapus access log Squid.",
      D: "Memeriksa validitas konfigurasi Apache dan membaca informasi kesalahan pada error log."
    },
    answer: "D"
  },
  {
    num: 20,
    question: "Sebuah laboratorium menjalankan Apache, MySQL, DNS lokal, dan Squid pada lingkungan Ubuntu Server. Setelah server mengalami gangguan, administrator harus memastikan seluruh layanan kembali berfungsi. Pendekatan yang paling tepat adalah ...",
    options: {
      A: "Memastikan hanya Apache aktif karena seluruh layanan lain tidak bergantung pada server.",
      B: "Memeriksa status setiap layanan, memvalidasi konfigurasi, memeriksa log, dan menguji fungsi masing-masing layanan.",
      C: "Menjalankan restart seluruh layanan berulang kali tanpa memeriksa penyebab gangguan.",
      D: "Menghapus seluruh konfigurasi dan memasang ulang sistem operasi."
    },
    answer: "B"
  }
];

function _hasKeywords(text, keywords, minMatches = 1, minLength = 25) {
  if (!text) return false;
  const clean = text.trim().toLowerCase();
  if (clean.length < minLength) return false;
  const hits = keywords.filter(k => clean.includes(k.toLowerCase()));
  return hits.length >= minMatches;
}

const J6_LEVELS = [
  {
    id: 1,
    title: "Level 1 — Web Server Apache",
    badge: "MUDAH • Acuan: Percobaan 1",
    points: 100,
    case: "Sebuah laboratorium membutuhkan website yang dapat diakses melalui jaringan lokal. Anda ditugaskan mempersiapkan layanan Apache2 dan melakukan deployment website dari repository GitHub: https://github.com/labtekdigital/Percobaan-Judul6",
    objectives: [
      {
        id: "j6_l1_1",
        points: 20,
        desc: "1.1 Persiapan direktori & repository (20 poin): Buat direktori khusus di dalam <code>/var/www/html</code> (mis. <code>lab-teknik-digital</code>), lalu lakukan <code>git clone https://github.com/labtekdigital/Percobaan-Judul6</code> ke dalamnya (dan ubah identitas pada <code>index.html</code> bila perlu).",
        hintMateri: "Struktur direktori Linux; direktori /var/www/html; repository GitHub dan version control; hak akses serta kepemilikan file.",
        hintJawaban: "cd /var/www/html && sudo mkdir lab-teknik-digital && cd lab-teknik-digital && sudo git clone https://github.com/labtekdigital/Percobaan-Judul6",
        check: (vfs, hist) => {
          const repos = vfs.findDirs('/var/www/html', (n) => n.name === 'Percobaan-Judul6');
          const hasHtml = vfs.findFiles('/var/www/html', (n, p) => n.name === 'index.html' && p !== '/var/www/html/index.html').length > 0;
          const cloned = hist.some(h => h.cmd.includes('git') && h.cmd.includes('clone') && h.code === 0);
          return (repos.length > 0 || hasHtml) && cloned;
        }
      },
      {
        id: "j6_l1_2",
        points: 20,
        desc: "1.2 Pengelolaan layanan Apache (20 poin): Pastikan Apache terpasang, periksa statusnya (<code>systemctl status apache2</code>), hentikan (<code>stop</code>), lalu jalankan kembali (<code>start</code> / <code>restart</code>).",
        hintMateri: "Systemd; service management; status, start, stop, dan restart; kondisi aktif dan tidak aktif.",
        hintJawaban: "sudo systemctl status apache2 ; sudo systemctl stop apache2 ; sudo systemctl restart apache2",
        check: (vfs, hist, state) => {
          const checkedStatus = hist.some(h => h.cmd.includes('systemctl') && h.cmd.includes('status') && h.cmd.includes('apache'));
          const stopped = hist.some(h => h.cmd.includes('systemctl') && h.cmd.includes('stop') && h.cmd.includes('apache'));
          const started = hist.some(h => h.cmd.includes('systemctl') && (h.cmd.includes('start') || h.cmd.includes('restart')) && h.cmd.includes('apache'));
          return Boolean(state.apacheInstalled && state.apacheRunning && checkedStatus && stopped && started);
        }
      },
      {
        id: "j6_l1_3",
        points: 25,
        desc: "1.3 Pengujian melalui Virtual Browser (25 poin): Periksa IP server (<code>ip addr show</code>), lalu buka <strong>Virtual Browser</strong> dan akses website pada <code>http://192.168.1.50/...</code> hingga halaman tampil.",
        hintMateri: "Arsitektur client-server; alamat IP server; HTTP; DocumentRoot; hubungan browser dengan web server.",
        hintJawaban: "Jalankan ip addr show di terminal, lalu klik tombol Virtual Browser dan kunjungi http://192.168.1.50/lab-teknik-digital/Percobaan-Judul6/",
        check: (vfs, hist, state, extra) => {
          const browserVisited = (extra.browserHistory || []).some(b => b.ok && (b.url.includes('192.168.1.50') || b.url.includes('localhost') || b.url.includes('127.0.0.1')));
          return browserVisited;
        }
      },
      {
        id: "j6_l1_4",
        points: 20,
        desc: "1.4 Pengujian respons HTTP menggunakan CURL (20 poin): Jalankan <code>curl -I http://192.168.1.50/...</code> di terminal dan jelaskan arti kode status HTTP yang diperoleh.",
        hintMateri: "CURL; HTTP request dan response; HTTP response header; kode status HTTP.",
        hintJawaban: "curl -I http://192.168.1.50/lab-teknik-digital/Percobaan-Judul6/ — Kode 200 OK berarti permintaan berhasil dan halaman ditemukan.",
        needsAnalysis: true,
        analysisPrompt: "Jelaskan arti kode status HTTP yang diperoleh dari hasil curl -I:",
        analysisKeywords: ['200', 'ok', 'berhasil', 'ditemukan', 'header', '404', 'http', 'sukses'],
        check: (vfs, hist, state, extra) => {
          const ranCurl = hist.some(h => h.cmd.includes('curl') && h.cmd.includes('-I') && h.code === 0 && (h.output || '').includes('HTTP/1.1 200'));
          const essayOk = _hasKeywords((extra.essays || {})['j6_l1_4'], ['200', 'ok', 'berhasil', 'sukses', 'ditemukan', 'header', 'respons'], 1, 20);
          return ranCurl && essayOk;
        }
      },
      {
        id: "j6_l1_5",
        points: 15,
        desc: "1.5 Analisis hasil pengujian (15 poin): Jelaskan hubungan antara keberhasilan akses website melalui Virtual Browser dengan hasil pemeriksaan <code>curl -I</code>. Apakah keduanya memiliki fungsi yang sama?",
        hintMateri: "Pengujian dari sisi client; HTTP header; tampilan website; troubleshooting web server.",
        hintJawaban: "Browser menampilkan tampilan visual halaman web, sedangkan curl -I hanya memeriksa header respons HTTP. Keduanya saling melengkapi untuk troubleshooting.",
        needsAnalysis: true,
        analysisPrompt: "Tuliskan analisis hubungan Virtual Browser vs curl -I:",
        analysisKeywords: ['browser', 'header', 'tampilan', 'curl', 'melengkapi', 'berbeda', 'http', 'visual', 'isi'],
        check: (vfs, hist, state, extra) => {
          return _hasKeywords((extra.essays || {})['j6_l1_5'], ['browser', 'header', 'tampilan', 'curl', 'melengkapi', 'berbeda', 'isi', 'respons'], 2, 30);
        }
      }
    ],
    hint: `Level 1 — Gunakan tombol Petunjuk Materi (-5) atau Petunjuk Jawaban (-15) per soal.`
  },
  {
    id: 2,
    title: "Level 2 — Database Server MySQL",
    badge: "MENENGAH • Acuan: Percobaan 2",
    points: 100,
    case: "Sebuah laboratorium menggunakan MySQL untuk menyimpan informasi inventaris peralatan. Anda ditugaskan mengelola database posttest_lab, membuat pengguna baru, menguji akses, dan menganalisis keamanan privilege.",
    objectives: [
      {
        id: "j6_l2_1",
        points: 15,
        desc: "2.1 Pemeriksaan layanan MySQL (15 poin): Periksa kondisi layanan MySQL (<code>sudo systemctl status mysql</code>) dan jelaskan informasi status yang diperoleh.",
        hintMateri: "Database server; systemd; status layanan; kondisi operasional service.",
        hintJawaban: "sudo systemctl status mysql — Status active (running) menunjukkan layanan MySQL sedang berjalan aktif.",
        needsAnalysis: true,
        analysisPrompt: "Jelaskan informasi kondisi layanan dari systemctl status mysql:",
        analysisKeywords: ['active', 'running', 'berjalan', 'aktif', 'pid', 'loaded', 'inactive', 'failed'],
        check: (vfs, hist, state, extra) => {
          const ranStatus = hist.some(h => h.cmd.includes('systemctl') && h.cmd.includes('status') && h.cmd.includes('mysql') && h.code === 0);
          const essayOk = _hasKeywords((extra.essays || {})['j6_l2_1'], ['active', 'running', 'aktif', 'berjalan', 'pid', 'loaded'], 1, 20);
          return ranStatus && essayOk;
        }
      },
      {
        id: "j6_l2_2",
        points: 25,
        desc: "2.2 Pengelolaan database (25 poin): Masuk ke MySQL (<code>sudo mysql -u root -p</code>), buat database <code>posttest_lab</code> dan tabel <code>inventaris</code> (atribut: <code>id_alat</code> PK, <code>nama_alat</code>, <code>jumlah</code>, <code>kondisi</code>), lalu masukkan minimal 5 data inventaris.",
        hintMateri: "DBMS; database dan tabel; atribut dan tipe data; primary key; operasi SQL.",
        hintJawaban: "CREATE DATABASE posttest_lab; USE posttest_lab; CREATE TABLE inventaris (id_alat INT AUTO_INCREMENT PRIMARY KEY, nama_alat VARCHAR(100), jumlah INT, kondisi VARCHAR(20)); INSERT INTO inventaris (nama_alat, jumlah, kondisi) VALUES ('ESP32',10,'Baik'),('Arduino',5,'Baik'),('Multimeter',3,'Baik'),('Osiloskop',2,'Baik'),('Sensor',8,'Baik');",
        check: (vfs, hist, state, extra) => {
          const db = extra.mysqlState?.databases?.posttest_lab;
          const tbl = db?.tables?.inventaris;
          if (!tbl) return false;
          const cols = (tbl.columns || []).map(c => c.toLowerCase());
          const hasCols = cols.includes('id_alat') && cols.includes('nama_alat') && cols.includes('jumlah') && cols.includes('kondisi');
          return hasCols && (tbl.rows || []).length >= 5;
        }
      },
      {
        id: "j6_l2_3",
        points: 20,
        desc: "2.3 Pengelolaan pengguna database (20 poin): Buat pengguna database baru (<code>CREATE USER</code>) dan berikan hak akses (<code>GRANT</code>) terhadap database <code>posttest_lab</code> serta <code>FLUSH PRIVILEGES;</code>.",
        hintMateri: "User MySQL; authentication; privilege; hak akses database.",
        hintJawaban: "CREATE USER 'praktikan'@'localhost' IDENTIFIED BY 'td123'; GRANT ALL PRIVILEGES ON posttest_lab.* TO 'praktikan'@'localhost'; FLUSH PRIVILEGES;",
        check: (vfs, hist, state, extra) => {
          const users = extra.mysqlState?.users || {};
          return Object.entries(users).some(([uname, u]) =>
            uname !== 'root' && (u.grants.includes('posttest_lab.*') || u.grants.includes('*.*'))
          );
        }
      },
      {
        id: "j6_l2_4",
        points: 20,
        desc: "2.4 Pengujian akses database (20 poin): Keluar dari root (<code>EXIT;</code>) lalu uji koneksi menggunakan pengguna baru (<code>mysql -u &lt;user&gt; -p posttest_lab</code>) dan jalankan <code>SELECT * FROM inventaris;</code>.",
        hintMateri: "Koneksi client-server; autentikasi; hak akses; query SQL.",
        hintJawaban: "EXIT; lalu jalankan: mysql -u praktikan -p posttest_lab -e \"SELECT * FROM inventaris;\"",
        check: (vfs, hist) => {
          const connectedNonRoot = hist.some(h => h.cmd.includes('mysql') && h.cmd.includes('-u') && !h.cmd.includes('root') && h.cmd.includes('posttest_lab') && h.code === 0);
          const selected = hist.some(h => h.cmd.toLowerCase().includes('select') && h.cmd.toLowerCase().includes('inventaris') && h.code === 0);
          return connectedNonRoot && selected;
        }
      },
      {
        id: "j6_l2_5",
        points: 20,
        desc: "2.5 Analisis keamanan database (20 poin): Jelaskan risiko memberikan seluruh hak akses database kepada setiap pengguna dan bagaimana seharusnya administrator mengatur hak akses tersebut.",
        hintMateri: "Keamanan database; least privilege; privilege MySQL; pemisahan akun administrator dan aplikasi.",
        hintJawaban: "Hak akses penuh memungkinkan user mengubah/menghapus data di luar tanggung jawabnya. Terapkan prinsip least privilege: beri hak akses seperlunya dan pisahkan akun admin dengan aplikasi.",
        needsAnalysis: true,
        analysisPrompt: "Tuliskan analisis risiko hak akses penuh & solusi pengaturannya:",
        analysisKeywords: ['risiko', 'hapus', 'ubah', 'least privilege', 'kebutuhan', 'batas', 'admin', 'aplikasi', 'akses', 'aman', 'keamanan'],
        check: (vfs, hist, state, extra) => {
          return _hasKeywords((extra.essays || {})['j6_l2_5'], ['hapus', 'ubah', 'privilege', 'kebutuhan', 'seperlunya', 'batas', 'admin', 'aplikasi', 'risiko', 'keamanan'], 2, 30);
        }
      }
    ],
    hint: `Level 2 — Gunakan tombol Petunjuk Materi (-5) atau Petunjuk Jawaban (-15) per soal.`
  },
  {
    id: 3,
    title: "Level 3 — DNS dan Domain Lokal",
    badge: "MENENGAH • Acuan: Percobaan 3",
    points: 100,
    case: "Pengguna kesulitan mengingat alamat IP server Ubuntu. Anda ditugaskan mengidentifikasi IP, menguji DNS record eksternal, memetakan domain lokal labdigital.local, serta menganalisis troubleshooting DNS.",
    objectives: [
      {
        id: "j6_l3_1",
        points: 15,
        desc: "3.1 Identifikasi alamat IP server (15 poin): Jalankan <code>ip addr show</code> untuk memeriksa IP Ubuntu Server dan jelaskan fungsinya dalam komunikasi jaringan.",
        hintMateri: "IP address; network interface; konfigurasi jaringan Linux; komunikasi client-server.",
        hintJawaban: "ip addr show — 127.0.0.1 adalah loopback lokal, sedangkan 192.168.1.50 pada eth0 adalah IP untuk komunikasi jaringan client-server.",
        needsAnalysis: true,
        analysisPrompt: "Jelaskan fungsi alamat IP server yang ditemukan:",
        analysisKeywords: ['192.168', '127.0.0.1', 'loopback', 'interface', 'jaringan', 'komunikasi', 'identitas', 'alamat', 'client', 'server'],
        check: (vfs, hist, state, extra) => {
          const ranIp = hist.some(h => (h.cmd.includes('ip addr') || h.cmd.includes('ip a') || h.cmd.includes('ifconfig')) && h.code === 0);
          const essayOk = _hasKeywords((extra.essays || {})['j6_l3_1'], ['ip', 'loopback', '192.168', 'jaringan', 'komunikasi', 'server', 'alamat'], 1, 20);
          return ranIp && essayOk;
        }
      },
      {
        id: "j6_l3_2",
        points: 20,
        desc: "3.2 Analisis DNS (20 poin): Lakukan pemeriksaan A record (<code>dig google.com A +short</code>) dan MX record (<code>dig google.com MX +short</code>), lalu jelaskan perbedaan informasi keduanya.",
        hintMateri: "Domain Name System; DNS record; A record; MX record; resolusi nama domain.",
        hintJawaban: "dig google.com A +short & dig google.com MX +short — A record menyimpan alamat IPv4 domain, sedangkan MX record menyimpan alamat mail server.",
        needsAnalysis: true,
        analysisPrompt: "Jelaskan perbedaan informasi A record dan MX record:",
        analysisKeywords: ['ipv4', 'ip', 'mail', 'email', 'surat', 'server', 'a record', 'mx'],
        check: (vfs, hist, state, extra) => {
          const ranA = hist.some(h => h.cmd.includes('dig') && h.cmd.toUpperCase().includes('A'));
          const ranMx = hist.some(h => h.cmd.includes('dig') && h.cmd.toUpperCase().includes('MX'));
          const essayOk = _hasKeywords((extra.essays || {})['j6_l3_2'], ['ip', 'ipv4', 'mail', 'email', 'server'], 2, 25);
          return ranA && ranMx && essayOk;
        }
      },
      {
        id: "j6_l3_3",
        points: 25,
        desc: "3.3 Konfigurasi domain lokal (25 poin): Tambahkan pemetaan domain <code>labdigital.local</code> yang mengarah ke alamat IP server <code>192.168.1.50</code> (atau <code>127.0.0.1</code>) ke dalam file <code>/etc/hosts</code>.",
        hintMateri: "File /etc/hosts; pemetaan hostname dan IP; resolusi nama lokal; domain lokal.",
        hintJawaban: "sudo nano /etc/hosts (atau echo \"192.168.1.50 labdigital.local\" >> /etc/hosts)",
        check: (vfs) => {
          const node = vfs.getNode('/etc/hosts');
          if (!node || !node.content) return false;
          return /192\.168\.1\.50|127\.0\.0\.1/.test(node.content) && node.content.toLowerCase().includes('labdigital.local');
        }
      },
      {
        id: "j6_l3_4",
        points: 20,
        desc: "3.4 Pengujian domain lokal (20 poin): Uji resolusi domain melalui terminal menggunakan <code>curl -I http://labdigital.local</code> dan <code>curl http://labdigital.local</code>.",
        hintMateri: "Resolusi hostname; CURL; HTTP response; koneksi jaringan lokal.",
        hintJawaban: "curl -I http://labdigital.local && curl http://labdigital.local",
        check: (vfs, hist) => {
          return hist.some(h => h.cmd.includes('curl') && h.cmd.toLowerCase().includes('labdigital.local') && h.code === 0);
        }
      },
      {
        id: "j6_l3_5",
        points: 20,
        desc: "3.5 Analisis troubleshooting DNS (20 poin): Kondisi: website dapat diakses lewat IP, gagal lewat domain lokal, dan Apache aktif. Analisis kemungkinan penyebab dan bagian yang harus diperiksa.",
        hintMateri: "DNS dan web server; resolusi hostname; konfigurasi hosts; pemetaan IP dan domain; troubleshooting jaringan.",
        hintJawaban: "Masalah ada pada resolusi nama domain, bukan Apache. Periksa file /etc/hosts pada klien, pastikan nama domain dan alamat IP sudah dipetakan dengan benar tanpa typo/IP lama.",
        needsAnalysis: true,
        analysisPrompt: "Tuliskan analisis penyebab & bagian yang harus diperiksa:",
        analysisKeywords: ['/etc/hosts', 'hosts', 'resolusi', 'pemetaan', 'ip', 'domain', 'klien', 'client', 'typo', 'salah'],
        check: (vfs, hist, state, extra) => {
          return _hasKeywords((extra.essays || {})['j6_l3_5'], ['hosts', 'resolusi', 'ip', 'domain', 'pemetaan', 'klien', 'client'], 2, 30);
        }
      }
    ],
    hint: `Level 3 — Gunakan tombol Petunjuk Materi (-5) atau Petunjuk Jawaban (-15) per soal.`
  },
  {
    id: 4,
    title: "Level 4 — Proxy Server Squid",
    badge: "MENENGAH–SULIT • Acuan: Percobaan 4",
    points: 100,
    case: "Laboratorium menerapkan proxy server Squid pada Ubuntu Server untuk menjadi perantara komunikasi antara klien dan server tujuan serta memantau aktivitas permintaan melalui log.",
    objectives: [
      {
        id: "j6_l4_1",
        points: 15,
        desc: "4.1 Pemeriksaan layanan Squid (15 poin): Pasang Squid (<code>sudo apt install squid -y</code>) dan periksa status layanan (<code>sudo systemctl status squid</code>) hingga aktif.",
        hintMateri: "Instalasi paket; systemd; status layanan; service management.",
        hintJawaban: "sudo apt install squid -y && sudo systemctl status squid",
        check: (vfs, hist, state) => {
          const checked = hist.some(h => h.cmd.includes('systemctl') && h.cmd.includes('status') && h.cmd.includes('squid') && h.code === 0);
          return Boolean(state.squidInstalled && state.squidRunning && checked);
        }
      },
      {
        id: "j6_l4_2",
        points: 20,
        desc: "4.2 Pemeriksaan konfigurasi Squid (20 poin): Jalankan validasi konfigurasi (<code>sudo squid -k parse</code>) dan jelaskan mengapa validasi diperlukan sebelum layanan dijalankan.",
        hintMateri: "File konfigurasi; validasi konfigurasi; kesalahan sintaks; pengaruh konfigurasi terhadap layanan.",
        hintJawaban: "sudo squid -k parse — Untuk mendeteksi kesalahan sintaks konfigurasi lebih awal agar layanan Squid tidak gagal berjalan saat start/restart.",
        needsAnalysis: true,
        analysisPrompt: "Jelaskan mengapa validasi konfigurasi Squid diperlukan:",
        analysisKeywords: ['sintaks', 'syntax', 'error', 'kesalahan', 'gagal', 'valid', 'konfigurasi', 'berjalan', 'mencegah'],
        check: (vfs, hist, state, extra) => {
          const ranParse = hist.some(h => h.cmd.includes('squid') && h.cmd.includes('-k') && h.cmd.includes('parse') && h.code === 0);
          const essayOk = _hasKeywords((extra.essays || {})['j6_l4_2'], ['sintaks', 'syntax', 'kesalahan', 'error', 'gagal', 'valid', 'konfigurasi'], 1, 20);
          return ranParse && essayOk;
        }
      },
      {
        id: "j6_l4_3",
        points: 25,
        desc: "4.3 Pengujian komunikasi melalui proxy (25 poin): Uji akses via proxy Squid (<code>curl --proxy http://localhost:3128 http://example.com -I</code>) dan jelaskan perbedaan jalur akses langsung vs melalui proxy.",
        hintMateri: "Proxy server; client dan server tujuan; port layanan Squid; HTTP request; komunikasi melalui perantara.",
        hintJawaban: "curl --proxy http://localhost:3128 http://example.com -I — Akses langsung mengirim request langsung ke server tujuan; melalui proxy, request diterima Squid (port 3128) lalu diteruskan ke server tujuan.",
        needsAnalysis: true,
        analysisPrompt: "Jelaskan perbedaan jalur komunikasi langsung vs melalui proxy:",
        analysisKeywords: ['perantara', 'langsung', 'teruskan', 'diteruskan', '3128', 'squid', 'klien', 'tujuan', 'proxy'],
        check: (vfs, hist, state, extra) => {
          const ranProxy = hist.some(h => h.cmd.includes('curl') && (h.cmd.includes('--proxy') || h.cmd.includes('-x')) && h.cmd.includes('3128') && h.code === 0);
          const essayOk = _hasKeywords((extra.essays || {})['j6_l4_3'], ['perantara', 'langsung', 'teruskan', 'squid', '3128', 'tujuan', 'klien'], 2, 25);
          return ranProxy && essayOk;
        }
      },
      {
        id: "j6_l4_4",
        points: 20,
        desc: "4.4 Pemeriksaan aktivitas proxy (20 poin): Periksa log aktivitas Squid (<code>sudo tail -n 5 /var/log/squid/access.log</code>) dan identifikasi informasi yang tercatat pada log tersebut.",
        hintMateri: "Log management; access log; status permintaan; informasi alamat tujuan.",
        hintJawaban: "sudo tail -n 5 /var/log/squid/access.log — Log mencatat timestamp, IP klien, status HTTP/TCP (mis. TCP_MISS/200), ukuran respons, metode (HEAD/GET), dan URL tujuan.",
        needsAnalysis: true,
        analysisPrompt: "Identifikasi informasi yang diperoleh dari access.log Squid:",
        analysisKeywords: ['waktu', 'timestamp', 'ip', 'status', '200', 'url', 'tujuan', 'metode', 'get', 'head', 'permintaan'],
        check: (vfs, hist, state, extra) => {
          const ranTail = hist.some(h => (h.cmd.includes('tail') || h.cmd.includes('cat')) && h.cmd.includes('/var/log/squid/access.log') && h.code === 0);
          const essayOk = _hasKeywords((extra.essays || {})['j6_l4_4'], ['waktu', 'timestamp', 'ip', 'status', 'url', 'tujuan', 'metode', 'permintaan', '200', 'tcp_miss'], 2, 20);
          return ranTail && essayOk;
        }
      },
      {
        id: "j6_l4_5",
        points: 20,
        desc: "4.5 Analisis troubleshooting proxy (20 poin): Pengguna dapat mengakses website secara langsung, tetapi gagal ketika menggunakan Squid. Jelaskan kemungkinan penyebab dan hal yang harus diperiksa.",
        hintMateri: "Komunikasi melalui proxy; status layanan Squid; port; konfigurasi proxy; log aktivitas.",
        hintJawaban: "Periksa status Squid (systemctl status squid), cek sintaks konfigurasi (squid -k parse), pastikan port 3128 sesuai/terbuka, dan periksa ACL/penolakan pada access.log.",
        needsAnalysis: true,
        analysisPrompt: "Tuliskan analisis penyebab & langkah pemeriksaan troubleshooting proxy:",
        analysisKeywords: ['systemctl', 'status', 'port', '3128', 'konfigurasi', 'squid -k parse', 'access.log', 'log', 'acl', 'mati', 'ditolak'],
        check: (vfs, hist, state, extra) => {
          return _hasKeywords((extra.essays || {})['j6_l4_5'], ['status', 'port', '3128', 'konfigurasi', 'log', 'acl', 'squid'], 2, 30);
        }
      }
    ],
    hint: `Level 4 — Gunakan tombol Petunjuk Materi (-5) atau Petunjuk Jawaban (-15) per soal.`
  },
  {
    id: 5,
    title: "Level 5 — Tugas Akhir: Integrasi Server & Layanan",
    badge: "SULIT • Proyek Tugas Akhir (Tanpa Penalti Petunjuk)",
    points: 100,
    noPenaltyHints: true,
    case: "Bangun sistem informasi lokal Laboratorium Teknik Digital dengan mengintegrasikan Apache, MySQL (database lab_td), domain lokal <nama>-<npm>.local, dan Proxy Squid. (Petunjuk materi gratis tersedia di bawah).",
    objectives: [
      {
        id: "j6_l5_1",
        points: 10,
        desc: "5.1 Repository & penempatan website sesuai kelas (10 poin): Ambil file website kelas Anda dari folder <code>Tugas_Akhir/</code> pada repo <code>Percobaan-Judul6</code> (mis. <code>kelas-A-info-lab.html</code> .. <code>kelas-E-toolbox.html</code>) dan salin ke direktori web <code>/var/www/html/...</code> (sebagai <code>index.html</code> atau nama file kelas).",
        check: (vfs) => {
          const files = vfs.findFiles('/var/www/html', (n, p) =>
            p.includes('kelas-') || (p.includes('tugas') && n.name.endsWith('.html')) || (p !== '/var/www/html/index.html' && n.name === 'index.html' && (n.content || '').includes('Database MySQL'))
          );
          return files.length > 0;
        }
      },
      {
        id: "j6_l5_2",
        points: 15,
        desc: "5.2 Konfigurasi & pengujian Apache (15 poin): Pastikan layanan <code>apache2</code> aktif, jalankan <code>sudo apache2ctl configtest</code>, dan uji akses website via IP/Virtual Browser.",
        check: (vfs, hist, state, extra) => {
          const testedCfg = hist.some(h => h.cmd.includes('apache2ctl') && (h.cmd.includes('configtest') || h.cmd.includes('-t')) && h.code === 0);
          const testedHttp = hist.some(h => h.cmd.includes('curl') && h.code === 0) || (extra.browserHistory || []).some(b => b.ok);
          return Boolean(state.apacheRunning && testedCfg && testedHttp);
        }
      },
      {
        id: "j6_l5_3",
        points: 20,
        desc: "5.3 Perancangan & pembuatan database lab_td (20 poin): Buat database MySQL bernama <code>lab_td</code>, buat minimal 1 tabel (dengan <code>PRIMARY KEY</code>), dan masukkan minimal 1 data sesuai kebutuhan website kelas Anda.",
        check: (vfs, hist, state, extra) => {
          const db = extra.mysqlState?.databases?.lab_td;
          if (!db) return false;
          const tbls = Object.values(db.tables || {});
          return tbls.some(t => (t.columns || []).length >= 2 && (t.rows || []).length >= 1);
        }
      },
      {
        id: "j6_l5_4",
        points: 10,
        desc: "5.4 Pembuatan pengguna & hak akses MySQL lab_td (10 poin): Buat user MySQL baru, berikan hak akses pada <code>lab_td.*</code> (<code>GRANT</code> + <code>FLUSH PRIVILEGES</code>).",
        check: (vfs, hist, state, extra) => {
          const users = extra.mysqlState?.users || {};
          return Object.entries(users).some(([uname, u]) =>
            uname !== 'root' && (u.grants.includes('lab_td.*') || u.grants.includes('*.*'))
          );
        }
      },
      {
        id: "j6_l5_5",
        points: 15,
        desc: "5.5 Konfigurasi & pengujian domain lokal (15 poin): Tambahkan pemetaan domain berformat <code>nama-npm.local</code> (harus mengandung NPM Anda) ke <code>/etc/hosts</code> dan uji aksesnya dengan <code>curl</code> atau Virtual Browser.",
        check: (vfs, hist, state, extra) => {
          const hosts = (vfs.getNode('/etc/hosts')?.content || '').toLowerCase();
          const npm = (extra.student?.npm || '').toLowerCase().trim();
          const hasDomain = npm
            ? new RegExp(`[a-z0-9._-]+-${npm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\.local`).test(hosts)
            : /[a-z0-9._-]+-\d+\.local/.test(hosts);
          const testedDomain = hist.some(h => h.cmd.includes('curl') && h.cmd.includes('.local') && (!npm || h.cmd.includes(npm)) && h.code === 0) ||
            (extra.browserHistory || []).some(b => b.ok && b.url.includes('.local') && (!npm || b.url.includes(npm)));
          return hasDomain && testedDomain;
        }
      },
      {
        id: "j6_l5_6",
        points: 10,
        desc: "5.6 Pengujian Proxy Squid pada sistem (10 poin): Pastikan Squid berjalan dan lakukan pengujian akses website via proxy (<code>curl --proxy http://localhost:3128 ...</code>) serta cek log Squid.",
        check: (vfs, hist, state) => {
          const ranProxy = hist.some(h => h.cmd.includes('curl') && (h.cmd.includes('--proxy') || h.cmd.includes('-x')) && h.cmd.includes('3128') && h.code === 0);
          const checkedLog = hist.some(h => (h.cmd.includes('tail') || h.cmd.includes('cat')) && h.cmd.includes('/var/log/squid/access.log'));
          return Boolean(state.squidRunning && ranProxy && checkedLog);
        }
      },
      {
        id: "j6_l5_7",
        points: 10,
        desc: "5.7 Verifikasi integrasi seluruh layanan (10 poin): Pastikan <code>systemctl status apache2</code>, <code>mysql</code>, dan <code>squid</code> seluruhnya dalam keadaan aktif berjalan (Active).",
        check: (vfs, hist, state) => {
          const sApache = hist.some(h => h.cmd.includes('systemctl') && h.cmd.includes('status') && h.cmd.includes('apache'));
          const sMysql = hist.some(h => h.cmd.includes('systemctl') && h.cmd.includes('status') && h.cmd.includes('mysql'));
          const sSquid = hist.some(h => h.cmd.includes('systemctl') && h.cmd.includes('status') && h.cmd.includes('squid'));
          return Boolean(state.apacheRunning && state.mysqlRunning && state.squidRunning && sApache && sMysql && sSquid);
        }
      },
      {
        id: "j6_l5_8",
        points: 10,
        desc: "5.8 Dokumentasi & penjelasan fungsi layanan (10 poin): Jelaskan secara ringkas fungsi masing-masing layanan: Apache, MySQL, DNS Lokal (/etc/hosts), dan Proxy Squid pada sistem yang Anda bangun.",
        needsAnalysis: true,
        analysisPrompt: "Jelaskan fungsi Apache, MySQL, DNS Lokal, dan Proxy Squid:",
        analysisKeywords: ['apache', 'mysql', 'dns', 'squid', 'web', 'database', 'domain', 'proxy'],
        check: (vfs, hist, state, extra) => {
          return _hasKeywords((extra.essays || {})['j6_l5_8'], ['apache', 'mysql', 'dns', 'squid'], 3, 40);
        }
      }
    ],
    hint: `[Petunjuk Materi Level 5 — Gratis]\n• Arsitektur client-server: Apache (port 80) menyajikan halaman web dari /var/www/html.\n• Database Server MySQL: Rancang DB 'lab_td' (CREATE DATABASE lab_td; USE lab_td; CREATE TABLE ...; INSERT INTO ...;) & buat user khusus (CREATE USER, GRANT ALL ON lab_td.*, FLUSH PRIVILEGES;).\n• Domain Lokal: Petakan "192.168.1.50 nama-npm.local" pada /etc/hosts.\n• Proxy Server Squid (port 3128): Uji via "curl --proxy http://localhost:3128 http://nama-npm.local" dan periksa "/var/log/squid/access.log".\n• Verifikasi seluruh layanan aktif: systemctl status apache2 / mysql / squid.`
  },
  {
    id: 6,
    title: "Level 6 — Uji Pemahaman Materi (20 PG)",
    badge: "SANGAT SULIT • Evaluasi Teori (Tanpa Petunjuk)",
    points: 100,
    isQuizLevel: true,
    noHints: true,
    case: "Evaluasi teori server dan layanan Linux dalam bentuk 20 soal pilihan ganda berbasis situasi (5 poin/soal, maksimal 100 poin). Kerjakan pada panel kuis di sebelah kanan.",
    objectives: [
      {
        id: "j6_l6_quiz",
        points: 100,
        desc: "Selesaikan 20 soal Pilihan Ganda di panel kanan dan tekan tombol <strong>Kumpulkan &amp; Nilai Level 6</strong>.",
        check: (vfs, hist, state, extra) => Boolean(extra.quizSubmitted)
      }
    ],
    hint: ""
  }
];

class J6QuestManager {
  constructor() {
    this.levels = J6_LEVELS;
    this.questions = J6_LEVEL6_QUESTIONS;
    this.currentLevelIndex = 0;
    this.unlockedLevels = [1];
    this.completedLevels = [];
    this.completedObjectivesByLevel = {};
    this.hintsByLevel = {}; // { [lvlId]: { materi: [], jawaban: [], allMateri: false, allJawaban: false } }
    this.essays = {}; // { [objId]: string }
    this.quizAnswers = {}; // { [qNum]: 'A'|'B'|'C'|'D' }
    this.quizSubmitted = false;
    this.quizScore = 0;
    this.commandHistory = [];
    this.browserHistory = [];
    this.loadState();
  }

  loadState() {
    try {
      const saved = localStorage.getItem('ltd_posttest_j6_save_v1');
      if (saved) {
        const p = JSON.parse(saved);
        this.currentLevelIndex = p.currentLevelIndex || 0;
        this.unlockedLevels = p.unlockedLevels || [1];
        this.completedLevels = p.completedLevels || [];
        this.completedObjectivesByLevel = p.completedObjectivesByLevel || {};
        this.hintsByLevel = p.hintsByLevel || {};
        this.essays = p.essays || {};
        this.quizAnswers = p.quizAnswers || {};
        this.quizSubmitted = Boolean(p.quizSubmitted);
        this.quizScore = p.quizScore || 0;
      }
    } catch (e) {
      console.warn('Could not load J6 state:', e);
    }
  }

  saveState() {
    try {
      localStorage.setItem('ltd_posttest_j6_save_v1', JSON.stringify({
        currentLevelIndex: this.currentLevelIndex,
        unlockedLevels: this.unlockedLevels,
        completedLevels: this.completedLevels,
        completedObjectivesByLevel: this.completedObjectivesByLevel,
        hintsByLevel: this.hintsByLevel,
        essays: this.essays,
        quizAnswers: this.quizAnswers,
        quizSubmitted: this.quizSubmitted,
        quizScore: this.quizScore
      }));
    } catch (e) {
      console.warn('Could not save J6 state:', e);
    }
  }

  getCurrentLevel() {
    return this.levels[this.currentLevelIndex] || this.levels[0];
  }

  isLevelUnlocked(levelId) {
    return this.unlockedLevels.includes(levelId);
  }

  isLevelComplete(levelId) {
    return this.completedLevels.includes(levelId);
  }

  selectLevel(levelId) {
    const idx = this.levels.findIndex(l => l.id === levelId);
    if (idx !== -1 && this.unlockedLevels.includes(levelId)) {
      this.currentLevelIndex = idx;
      this.saveState();
      return true;
    }
    return false;
  }

  recordCommand(cmd, output, code) {
    this.commandHistory.push({ cmd, output, code, timestamp: Date.now() });
  }

  recordBrowserVisit(url, ok) {
    this.browserHistory.push({ url, ok, timestamp: Date.now() });
  }

  setEssay(objId, text) {
    this.essays[objId] = text;
    this.saveState();
  }

  setQuizAnswer(qNum, opt) {
    this.quizAnswers[qNum] = opt;
    this.saveState();
  }

  submitLevel6Quiz() {
    let correct = 0;
    for (const q of this.questions) {
      if (this.quizAnswers[q.num] === q.answer) {
        correct++;
      }
    }
    this.quizScore = correct * 5;
    this.quizSubmitted = true;
    this.completedObjectivesByLevel[6] = ['j6_l6_quiz'];
    if (!this.completedLevels.includes(6)) {
      this.completedLevels.push(6);
    }
    this.saveState();
    return { correct, total: this.questions.length, score: this.quizScore };
  }

  _getLevelHintRec(levelId) {
    if (!this.hintsByLevel[levelId]) {
      this.hintsByLevel[levelId] = { materi: [], jawaban: [], allMateri: false, allJawaban: false };
    }
    return this.hintsByLevel[levelId];
  }

  isHintUnlocked(levelId, objId, kind) {
    const rec = this._getLevelHintRec(levelId);
    if (kind === 'materi') return rec.allMateri || rec.materi.includes(objId);
    if (kind === 'jawaban') return rec.allJawaban || rec.jawaban.includes(objId);
    return false;
  }

  unlockHintChoice(levelId, kind, objId = null) {
    const lvl = this.levels.find(l => l.id === levelId);
    if (!lvl || lvl.noHints) return false;
    const rec = this._getLevelHintRec(levelId);

    if (lvl.noPenaltyHints) {
      rec.allMateri = true;
      this.saveState();
      return true;
    }

    if (kind === 'single_materi' && objId) {
      if (!rec.materi.includes(objId)) rec.materi.push(objId);
    } else if (kind === 'single_jawaban' && objId) {
      if (!rec.jawaban.includes(objId)) rec.jawaban.push(objId);
    } else if (kind === 'all_materi') {
      rec.allMateri = true;
    } else if (kind === 'all_jawaban') {
      rec.allJawaban = true;
    }
    this.saveState();
    return true;
  }

  getLevelPenalty(levelId) {
    const lvl = this.levels.find(l => l.id === levelId);
    if (!lvl || lvl.noPenaltyHints || lvl.noHints) return 0;
    const rec = this._getLevelHintRec(levelId);

    let penalty = 0;
    if (rec.allJawaban) {
      penalty += 30;
      if (rec.allMateri) penalty += 20;
      // Individual materi on same level are subsumed by allJawaban (higher tier per soal)
    } else {
      const jawabSet = new Set(rec.jawaban);
      penalty += jawabSet.size * 15;
      if (rec.allMateri) {
        penalty += 20;
      } else {
        const materiOnly = rec.materi.filter(id => !jawabSet.has(id));
        penalty += materiOnly.length * 5;
      }
    }
    return penalty;
  }

  getTotalPenalty() {
    return [1, 2, 3, 4].reduce((sum, id) => sum + this.getLevelPenalty(id), 0);
  }

  getLevelPureScore(levelId) {
    const lvl = this.levels.find(l => l.id === levelId);
    if (!lvl) return 0;
    if (levelId === 6) return this.quizSubmitted ? this.quizScore : 0;
    const doneIds = this.completedObjectivesByLevel[levelId] || [];
    return lvl.objectives.reduce((sum, obj) => sum + (doneIds.includes(obj.id) ? (obj.points || 0) : 0), 0);
  }

  getLevelNetScore(levelId) {
    const pure = this.getLevelPureScore(levelId);
    const pen = this.getLevelPenalty(levelId);
    return Math.max(0, pure - pen);
  }

  getTotalSixHundred() {
    return this.levels.reduce((sum, l) => sum + this.getLevelNetScore(l.id), 0);
  }

  getFinalAverageScore() {
    return Number((this.getTotalSixHundred() / 6).toFixed(1));
  }

  getNetScore() {
    return this.getFinalAverageScore();
  }

  getPureScore() {
    return this.getTotalSixHundred();
  }

  getCompletedLevelsCount() {
    return this.completedLevels.length;
  }

  evaluateCurrentLevel(vfs, terminalState, extra = {}) {
    const current = this.getCurrentLevel();
    const doneList = this.completedObjectivesByLevel[current.id] || [];
    const objResults = [];

    const evalExtra = Object.assign({
      essays: this.essays,
      browserHistory: this.browserHistory,
      quizSubmitted: this.quizSubmitted
    }, extra);

    for (const obj of current.objectives) {
      let passed = doneList.includes(obj.id);
      if (!passed) {
        try {
          passed = obj.check(vfs, this.commandHistory, terminalState, evalExtra);
        } catch (e) {
          passed = false;
        }
        if (passed) doneList.push(obj.id);
      }
      objResults.push({ id: obj.id, passed });
    }

    this.completedObjectivesByLevel[current.id] = doneList;
    const allDone = current.objectives.every(o => doneList.includes(o.id));

    if (allDone && !this.completedLevels.includes(current.id)) {
      this.completedLevels.push(current.id);
      const nextLvl = this.levels[this.currentLevelIndex + 1];
      if (nextLvl && !this.unlockedLevels.includes(nextLvl.id)) {
        this.unlockedLevels.push(nextLvl.id);
      }
    }

    this.saveState();
    return {
      allDone,
      objResults,
      currentLevel: current,
      hasNext: this.currentLevelIndex < this.levels.length - 1
    };
  }

  advanceToNextLevel() {
    if (this.currentLevelIndex < this.levels.length - 1) {
      const nextId = this.levels[this.currentLevelIndex + 1].id;
      if (this.unlockedLevels.includes(nextId)) {
        this.currentLevelIndex++;
        this.saveState();
        return true;
      }
    }
    return false;
  }

  resetAll() {
    localStorage.removeItem('ltd_posttest_j6_save_v1');
    this.currentLevelIndex = 0;
    this.unlockedLevels = [1];
    this.completedLevels = [];
    this.completedObjectivesByLevel = {};
    this.hintsByLevel = {};
    this.essays = {};
    this.quizAnswers = {};
    this.quizSubmitted = false;
    this.quizScore = 0;
    this.commandHistory = [];
    this.browserHistory = [];
  }
}

window.J6_LEVELS = J6_LEVELS;
window.J6_LEVEL6_QUESTIONS = J6_LEVEL6_QUESTIONS;
window.J6QuestManager = J6QuestManager;
window.questManager = new J6QuestManager();
