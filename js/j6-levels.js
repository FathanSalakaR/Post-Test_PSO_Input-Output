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
    answerHash: "81d03370cee897de53a38fd2a1cda25df6240e92d4de39c6950c79d8363d7f9d"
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
    answerHash: "6f5433bab006f3cbfb2c2161d9bee297c681e86d855aa208ec83bc9a3ece5400"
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
    answerHash: "99f42f7de2462b8d3bef3a9afb677df44bf259b10a9c1947271499ac9b613fef"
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
    answerHash: "cbc440cfe13e86acd64387686625ed388d009e4470f7b53ce8431e97db19d9e3"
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
    answerHash: "e9783d79d76fe7177508fd255132884ad56b6a617d3b60dbe06d24d7a6b9fc25"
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
    answerHash: "0078b7be5a37bc7104e1a62a00433f886db5b812383275af771607904ba4ceb8"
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
    answerHash: "b80f688c543315ec3cf379bdda3aadb0acc04eacddebd71e59fee52dcfa57295"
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
    answerHash: "ba235de182c874e73377c9f5729d549e000c8ee864f91f4c9ac0b6e0db8f58a1"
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
    answerHash: "c4dd30f9981b0aa5e07e8fd4151b65f14d56eb496db6d8a1cef05c8b098afbf3"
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
    answerHash: "9e00b32317ed6be40fc8930875546166c1cab11ceb0a1826f00903b0269fa51c"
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
    answerHash: "372e6ab0b88c67e326ec226a2fc7d6581b2d5964d2b0c882d79ba666b602c4fa"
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
    answerHash: "01b6a6ae4cde10f53374a6f7cc0601580826d452a36e342b1da8f3113db4b860"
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
    answerHash: "32b1cb563fc77c7645ef2d4a291cb53c0cc28e90aa503c1e1327240ec4490dd2"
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
    answerHash: "5c985f900143dfc78d43c7acfc3d695a703bd619c01ab4c5b4afd571b326208d"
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
    answerHash: "7c5a34d38798530b8c4dff301e3d0df42056189d968aba11d30d206b5b118176"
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
    answerHash: "d67746dce6d8d15c3c5b3469758a92965ba6bd4805aa25d0ea48c7602c9a9c41"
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
    answerHash: "796746163e74e3b556fecfc2d7482dab062e0de0de45ef24bd1c95b29694709d"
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
    answerHash: "cf8afe6a6a394e5b985e87db57c73392180602ff2a2ba7c995241c9edb82487b"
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
    answerHash: "d3f8fcbb0e9f6abfbcd622f6cb6e60cc162590034a33fdf481e7e6032501e3c4"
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
    answerHash: "5c8465882884125b2f8abbca256d9a3b50323dbc846a7a896d3fda9630d062a2"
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
        points: 25,
        desc: "1.1 Persiapan direktori, repository & identitas (25 poin): Buat direktori bernama <code>lab-teknik-digital</code> di dalam <code>/var/www/html</code>, unduh repository GitHub <code>https://github.com/labtekdigital/Percobaan-Judul6</code> ke dalamnya, lalu ubah bagian identitas (<code>nama</code>, <code>npm</code>, dan <code>kelas</code>) pada berkas <code>index.html</code> hasil clone sesuai identitas Anda.",
        hintMateri: "Struktur direktori Linux; direktori /var/www/html; repository GitHub dan version control; pengeditan file HTML di terminal.",
        _hj: "LzBkcDkyI3BFR0UZJCApM291d39BRVZZbDkvOyYhcTNTUh9CKT8qNiR+NTZVWUZXIHRieW8wNX9eUVAbODEvMSY4fDtbV1tCLThkeWlzIipWXxJRJSBkPCM8PzoSWEZCPCd+cGA0OCtaRVAYLzspcCMyMytXW1ZfKz0wPiN8ATpAU11ULTUqcgUmNSpeBhIQanQqPiE8cQ9XQlFZLjUlMWIZJDtHXAQZJTogOjd9OStfXBIeOTYlN289MDJTHBJYPDlofyQ2PT5BEF5XICFkHDshPXR9HBJzIiAhLWNzEitAXBluZQ==",
        check: (vfs, hist) => {
          const repos = vfs.findDirs('/var/www/html/lab-teknik-digital', (n) => n.name === 'Percobaan-Judul6');
          const htmlFiles = vfs.findFiles('/var/www/html/lab-teknik-digital', (n) => n.name === 'index.html');
          const cloned = hist.some(h => h.cmd.includes('git') && h.cmd.includes('clone') && h.code === 0);
          const editedIdentity = htmlFiles.some(f => {
            const c = f.node?.content || '';
            return c.length > 0 && !c.includes('[Nama Anda]') && !c.includes('[NPM Anda]') && !c.includes('[Kelas Anda]');
          });
          return (repos.length > 0 || htmlFiles.length > 0) && cloned && editedIdentity;
        }
      },
      {
        id: "j6_l1_2",
        points: 25,
        desc: "1.2 Pengelolaan layanan Apache (25 poin): Pastikan layanan web server Apache2 terpasang, periksa status layanannya, hentikan sementara layanan, lalu jalankan kembali layanan tersebut.",
        hintMateri: "Systemd; service management; status, start, stop, dan restart; kondisi aktif dan tidak aktif.",
        _hj: "PyEgMG8gKCxGVV9VODhkLDsyJSpBEFNGLTcsOn1zan9BRVZZbCc9LDs2PDxGXBJFODs0fy4jMDxaVQAWd3Q3Kis8cSxLQ0ZTITcwM28hNCxGUUBCbDU0Piw7NG0=",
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
        desc: "1.3 Pengujian melalui Virtual Browser (25 poin): Periksa alamat IP server, lalu buka <strong>Virtual Browser</strong> dan akses website yang telah ditempatkan melalui alamat IP server hingga halaman tampil.",
        hintMateri: "Arsitektur client-server; alamat IP server; HTTP; DocumentRoot; hubungan browser dengan web server.",
        _hj: "BjUoPiE4MDESWUIWLTAgLW8gOTBFEFZfbCAhLSI6Pz5eHBJaLTgxfyQ/ODQSRF1bLjsofxk6IytHUV4WDiYrKDw2I39WUVwWJyEqNTo9NjYSWEZCPG5rcH5qY3EDBgoYfXpxb2A/MD0fRFddIj0vcis6NjZGUV4ZHDE2PCAxMD5cHXhDKCEoaWA=",
        check: (vfs, hist, state, extra) => {
          const browserVisited = (extra.browserHistory || []).some(b => b.ok && (b.url.includes('192.168.1.50') || b.url.includes('localhost') || b.url.includes('127.0.0.1')));
          return browserVisited;
        }
      },
      {
        id: "j6_l1_4",
        points: 25,
        desc: "1.4 Pengujian respons HTTP melalui terminal (25 poin): Lakukan pemeriksaan header respons HTTP terhadap website melalui terminal hingga memperoleh status berhasil (200 OK).",
        hintMateri: "CURL; HTTP request dan response; HTTP response header; kode status HTTP.",
        _hj: "LyE2M29+GH9aREZGdntrbnZhf24ECBwHYmF0cCMyM3JGVVlYJT9pOyY0OCtTXB1mKSYnMC0yMDEfekdSOThycA==",
        check: (vfs, hist) => {
          return hist.some(h => h.cmd.includes('curl') && h.cmd.includes('-I') && h.code === 0 && (h.output || '').includes('HTTP/1.1 200'));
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
        points: 20,
        desc: "2.1 Pemeriksaan layanan MySQL (20 poin): Periksa kondisi layanan database MySQL pada Ubuntu Server untuk memastikan layanan sedang aktif berjalan.",
        hintMateri: "Database server; systemd; status layanan; kondisi operasional service.",
        _hj: "PyEgMG8gKCxGVV9VODhkLDsyJSpBEF9PPyUo",
        check: (vfs, hist) => {
          return hist.some(h => h.cmd.includes('systemctl') && h.cmd.includes('status') && h.cmd.includes('mysql') && h.code === 0);
        }
      },
      {
        id: "j6_l2_2",
        points: 30,
        desc: "2.2 Pengelolaan database (30 poin): Masuk ke klien MySQL sebagai root, buat database bernama <code>posttest_lab</code> dan tabel <code>inventaris</code> dengan kolom <code>id_alat</code> (Primary Key), <code>nama_alat</code>, <code>jumlah</code>, dan <code>kondisi</code>, lalu masukkan minimal 5 data peralatan.",
        hintMateri: "DBMS; database dan tabel; atribut dan tipe data; primary key; operasi SQL.",
        _hj: "PyEgMG8+KCxDXBIbOXQ2MCAncXJCEB8IbBcWGg4HFH92cWZ3DhUXGm8jPixGRFdFOAsoPi1ocQphdRJGIycwKyogJQBeUVANbBcWGg4HFH9mcXB6CXQtMTk2PytTQltFbHwtOxAyPT5GEHt4GHQFChscDhZ8c2BzAREKC28DAxZ/cWBvbB8BBmNzPz5fUW1XIDUwfxkSAxx6cWAefWR0dmNzOypfXFNebB0KC2NzOjBcVFtFJXQSHh0QGR5gGAAGZX1/fwYdAhpgZBJ/AgALfyY9JzpcRFNEJSdkdyEyPD5tUV5XOHhkNTo+PT5aHBJdIzogNjw6eH9kcX5jCQdkd2gWAg8BAhUafWRoeA0yODQVGR4eaxU2Ozo6PzAVHAcaaxYlNiR0eHMaF39DICAtMionNC0VHAEaaxYlNiR0eHMaF31FJTgrLCQ8IXgeAh4RDjUtNGh6fXcVY1dYPzs2eGNrfXhwUVtda31/",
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
        points: 25,
        desc: "2.3 Pengelolaan pengguna database (25 poin): Buat pengguna database baru pada MySQL dan berikan hak akses terhadap database <code>posttest_lab</code>, lalu terapkan perubahan hak akses tersebut.",
        hintMateri: "User MySQL; authentication; privilege; hak akses database.",
        _hj: "DwYBHhsWcQphdWAWayQ2PiQnODRTXhV2azgrPC4/OTBBRBUWBRABERsaFxZ3dBJ0FXRjKytiY2wVCxJxHhUKC28SHRMSYGB/Gh0IGggWAn99fhJGIycwKyogJQBeUVAYZnQQEG90IS1TW0ZfJzUqeA90PTBRUV5eIycweHRzFxNnY3oWHAYNCQYfFBh3Ywk=",
        check: (vfs, hist, state, extra) => {
          const users = extra.mysqlState?.users || {};
          return Object.entries(users).some(([uname, u]) =>
            uname !== 'root' && (u.grants.includes('posttest_lab.*') || u.grants.includes('*.*'))
          );
        }
      },
      {
        id: "j6_l2_4",
        points: 25,
        desc: "2.4 Pengujian akses database (25 poin): Keluar dari sesi root MySQL, lalu uji koneksi menggunakan akun pengguna baru tersebut dan tampilkan seluruh isi tabel <code>inventaris</code> pada database <code>posttest_lab</code>.",
        hintMateri: "Koneksi client-server; autentikasi; hak akses; query SQL.",
        _hj: "CQwNC3RzPT5eRRJcLTglMSQyP2USXUtFPThkcjpzIS1TW0ZfJzUqf2IjcS9dQ0ZCKScwACMyM38fVRIUHxEIGgwHcXUSdmB5AXQtMTk2PytTQltFd3Y=",
        check: (vfs, hist) => {
          const connectedNonRoot = hist.some(h => h.cmd.includes('mysql') && h.cmd.includes('-u') && !h.cmd.includes('root') && h.cmd.includes('posttest_lab') && h.code === 0);
          const selected = hist.some(h => h.cmd.toLowerCase().includes('select') && h.cmd.toLowerCase().includes('inventaris') && h.code === 0);
          return connectedNonRoot && selected;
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
        points: 20,
        desc: "3.1 Identifikasi alamat IP server (20 poin): Periksa daftar interface jaringan dan alamat IP yang aktif pada Ubuntu Server.",
        hintMateri: "IP address; network interface; konfigurasi jaringan Linux; komunikasi client-server.",
        _hj: "JSRkPis3I39BWF1B",
        check: (vfs, hist) => {
          return hist.some(h => (h.cmd.includes('ip addr') || h.cmd.includes('ip a') || h.cmd.includes('ifconfig')) && h.code === 0);
        }
      },
      {
        id: "j6_l3_2",
        points: 25,
        desc: "3.2 Pemeriksaan DNS eksternal (25 poin): Lakukan query DNS terhadap domain eksternal (mis. <code>google.com</code>) untuk memeriksa catatan alamat IPv4 (A record) dan mail server (MX record).",
        hintMateri: "Domain Name System; DNS record; A record; MX record; resolusi nama domain.",
        _hj: "KD0jfyg8PjheVRxVIzlkHm94IjddQkYWanJkOyY0cThdX1VaKXonMCJzHAcSG0FeIyYw",
        check: (vfs, hist) => {
          const ranA = hist.some(h => h.cmd.includes('dig') && h.cmd.toUpperCase().includes('A'));
          const ranMx = hist.some(h => h.cmd.includes('dig') && h.cmd.toUpperCase().includes('MX'));
          return ranA && ranMx;
        }
      },
      {
        id: "j6_l3_3",
        points: 30,
        desc: "3.3 Konfigurasi domain lokal (30 poin): Tambahkan pemetaan domain lokal <code>labdigital.local</code> yang mengarah ke alamat IP server pada berkas pemetaan host lokal (<code>/etc/hosts</code>).",
        hintMateri: "File /etc/hosts; pemetaan hostname dan IP; resolusi nama lokal; domain lokal.",
        _hj: "PyEgMG89MDFdEB1TODdrNyAgJSwSGEZXITYlNyQyP39QUUBfP25kbnZhf24ECBwHYmF0fyMyMztbV1tCLThqMyAwMDMb",
        check: (vfs) => {
          const node = vfs.getNode('/etc/hosts');
          if (!node || !node.content) return false;
          return /192\.168\.1\.50|127\.0\.0\.1/.test(node.content) && node.content.toLowerCase().includes('labdigital.local');
        }
      },
      {
        id: "j6_l3_4",
        points: 25,
        desc: "3.4 Pengujian domain lokal (25 poin): Lakukan pengujian akses website melalui terminal menggunakan nama domain <code>labdigital.local</code> dan pastikan server memberikan respons berhasil.",
        hintMateri: "Resolusi hostname; CURL; HTTP response; koneksi jaringan lokal.",
        _hj: "LyE2M29+GH9aREZGdntrMy4xNTZVWUZXIHooMCwyPX8UFhJVOSYofycnJS8IHx1aLTYgNig6JT5eHl5ZLzUo",
        check: (vfs, hist) => {
          return hist.some(h => h.cmd.includes('curl') && h.cmd.toLowerCase().includes('labdigital.local') && h.code === 0);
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
        points: 20,
        desc: "4.1 Pemeriksaan layanan Squid (20 poin): Pasang paket proxy server Squid pada Ubuntu Server dan periksa status layanannya hingga aktif berjalan.",
        hintMateri: "Instalasi paket; systemd; status layanan; service management.",
        _hj: "PyEgMG8yISsSWVxFODUoM28gICpbVBIbNXRieW8gJDtdEEFPPyAhMiwnPX9BRFNCOSdkLD4mODs=",
        check: (vfs, hist, state) => {
          const checked = hist.some(h => h.cmd.includes('systemctl') && h.cmd.includes('status') && h.cmd.includes('squid') && h.code === 0);
          return Boolean(state.squidInstalled && state.squidRunning && checked);
        }
      },
      {
        id: "j6_l4_2",
        points: 25,
        desc: "4.2 Pemeriksaan konfigurasi Squid (25 poin): Lakukan validasi sintaks berkas konfigurasi Squid sebelum layanan digunakan.",
        hintMateri: "File konfigurasi; validasi konfigurasi; kesalahan sintaks; pengaruh konfigurasi terhadap layanan.",
        _hj: "PyEgMG8gICpbVBIbJ3Q0Pj0gNA==",
        check: (vfs, hist) => {
          return hist.some(h => h.cmd.includes('squid') && h.cmd.includes('-k') && h.cmd.includes('parse') && h.code === 0);
        }
      },
      {
        id: "j6_l4_3",
        points: 30,
        desc: "4.3 Pengujian komunikasi melalui proxy (30 poin): Lakukan pengujian permintaan akses menuju website eksternal (<code>http://example.com</code>) melalui proxy lokal Squid pada port default <code>3128</code>.",
        hintMateri: "Proxy server; client dan server tujuan; port layanan Squid; HTTP request; komunikasi melalui perantara.",
        _hj: "LyE2M29+fC9AX0pPbDwwKz9pfnBeX1FXIDwrLDtpYm4ACBJeOCA0ZWB8NCdTXUJaKXonMCJzfBY=",
        check: (vfs, hist) => {
          return hist.some(h => h.cmd.includes('curl') && (h.cmd.includes('--proxy') || h.cmd.includes('-x')) && h.cmd.includes('3128') && h.code === 0);
        }
      },
      {
        id: "j6_l4_4",
        points: 25,
        desc: "4.4 Pemeriksaan aktivitas proxy (25 poin): Periksa catatan aktivitas permintaan akses pada berkas log Squid (<code>/var/log/squid/access.log</code>) setelah pengujian dilakukan.",
        hintMateri: "Log management; access log; status permintaan; informasi alamat tujuan.",
        _hj: "PyEgMG8nMDZeEB9YbGFkcDkyI3BeX1UZPyUxNit8MDxRVUFFYjgrOA==",
        check: (vfs, hist) => {
          return hist.some(h => (h.cmd.includes('tail') || h.cmd.includes('cat')) && h.cmd.includes('/var/log/squid/access.log') && h.code === 0);
        }
      }
    ],
    hint: `Level 4 — Gunakan tombol Petunjuk Materi (-5) atau Petunjuk Jawaban (-15) per soal.`
  },
  {
    id: 5,
    title: "Level 5 — Tugas Akhir: Integrasi Server & Layanan",
    badge: "SULIT • Proyek Tugas Akhir",
    points: 100,
    case: "Bangun sistem informasi lokal Laboratorium Teknik Digital dengan mengintegrasikan Web Server Apache, Database Server MySQL (database lab_td), Domain Lokal (<nama>-<npm>.local), dan Proxy Server Squid. Gunakan petunjuk materi (-5/-20) atau petunjuk jawaban (-15/-30) jika membutuhkan panduan.",
    objectives: [
      {
        id: "j6_l5_1",
        points: 10,
        desc: "5.1 Repository & penempatan website sesuai kelas (10 poin): Ambil file website sesuai kelas Anda dari folder <code>Tugas_Akhir</code> pada repository <code>Percobaan-Judul6</code> (Kelas A: <code>kelas-A-info-lab.html</code>, Kelas B: <code>kelas-B-materi.html</code>, Kelas C: <code>kelas-C-peminjaman.html</code>, Kelas D: <code>kelas-D-agenda.html</code>, Kelas E: <code>kelas-E-toolbox.html</code>), lalu salin file tersebut ke direktori web <code>/var/www/html/index.html</code> (atau ke dalam folder <code>/var/www/html/lab-td/index.html</code>).",
        hintMateri: "Repository GitHub Percobaan-Judul6; folder Tugas_Akhir berisi template kelas A–E; salin file kelas ke DocumentRoot Apache (/var/www/html).",
        _hj: "PyEgMG8wIX8dRlNEYyMzKGA7JTJeH15XLnkwOiQ9ODQfVFtRJSAlM2ADNC1RX1BXLTppFTo3JDMEH2ZDKzU3AA44OTZAH1lTIDU3cg5+ODFUXx9aLTZqNzs+PX8dRlNEYyMzKGA7JTJeH1tYKDE8cScnPDMSGEFTPyElNiQyP39aRUBDKnQvOiMyIn9zH3AZD3sAcApzNTpcV1NYbD8hMy4gcR5cVFMf",
        check: (vfs) => {
          const files = vfs.findFiles('/var/www/html', (n, p) =>
            p.includes('kelas-') || (p.includes('tugas') && n.name.endsWith('.html')) || (n.name === 'index.html' && (n.content || '').includes('Database MySQL'))
          );
          return files.length > 0;
        }
      },
      {
        id: "j6_l5_2",
        points: 15,
        desc: "5.2 Konfigurasi & pengujian Apache (15 poin): Pastikan layanan Apache2 dalam kondisi aktif berjalan, jalankan pemeriksaan validitas sintaks konfigurasi Apache di terminal, lalu uji akses website melalui alamat IP server <code>192.168.1.50</code> menggunakan terminal atau Virtual Browser.",
        hintMateri: "Web server Apache2 (port 80); validasi konfigurasi dengan apache2ctl; pengujian HTTP via IP server 192.168.1.50.",
        _hj: "PyEgMG8gKCxGVV9VODhkLDsyIysSUUJXLzwhbW91d39BRVZZbDU0Piw7NG1RRF4WLzsqOSY0JTpBRBIQanQnKj0/cXJ7EFpCOCR+cGBiaG0cAQQOYmVqan98",
        check: (vfs, hist, state, extra) => {
          const testedCfg = hist.some(h => h.cmd.includes('apache2ctl') && (h.cmd.includes('configtest') || h.cmd.includes('-t')) && h.code === 0);
          const testedHttp = hist.some(h => h.cmd.includes('curl') && h.code === 0) || (extra.browserHistory || []).some(b => b.ok);
          return Boolean(state.apacheRunning && testedCfg && testedHttp);
        }
      },
      {
        id: "j6_l5_3",
        points: 20,
        desc: "5.3 Perancangan & pembuatan database lab_td (20 poin): Masuk ke klien MySQL sebagai root, buat database baru bernama <code>lab_td</code>, aktifkan database tersebut, rancang dan buat minimal 1 tabel (lengkap dengan minimal 2 kolom dan Primary Key), lalu masukkan minimal 1 baris data sesuai kebutuhan website kelas Anda.",
        hintMateri: "Perancangan database MySQL; CREATE DATABASE lab_td; penentuan tabel, atribut, tipe data, PRIMARY KEY, dan INSERT data.",
        _hj: "PyEgMG8+KCxDXBIbOXQ2MCAncXJCEB8IbBcWGg4HFH92cWZ3DhUXGm8/MD1tRFYNbAEXGm8/MD1tRFYNbBcWGg4HFH9mcXB6CXQ0Oj0yPT5GUVwWZD0gfwYdBX9zZWZ5Ex0KHB0WHBp8ZBJmHh0JHh0KcRR3aR4WIjUpPm8FEA1xeHNkZGV0b2Z/cTRdXlZfPz1kCQ4BEhdzYhoFfH1tZG8aHwx3YmYWBRoQEG8jNC1TXFNCLTpkdyEyPD4eEFlZIjAtLCZ6cQlzfGdzH3RseAoAAWwAFx4WaxYlNiR0eGQ=",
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
        desc: "5.4 Pembuatan pengguna & hak akses MySQL lab_td (10 poin): Buat akun pengguna MySQL baru beserta kata sandinya, berikan hak akses penuh pada database <code>lab_td</code> untuk pengguna tersebut, lalu terapkan perubahan hak aksesnya.",
        hintMateri: "Manajemen user & privilege MySQL (CREATE USER, GRANT hak akses pada lab_td.*, dan FLUSH PRIVILEGES).",
        _hj: "DwYBHhsWcQphdWAWazUgMiY9DjNTUhV2azgrPC4/OTBBRBUWBRABERsaFxZ3dBJ0FXRjKytiY2wVCxJxHhUKC28SHRMSYGB/Gh0IGggWAn99fhJaLTYbKyt9e39mfxIRLTApNiEMPT5QF3IRIDsnPiM7PixGFwkWChgRDAdzAQ17Znt6CRMBDHQ=",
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
        desc: "5.5 Konfigurasi & pengujian domain lokal (15 poin): Tambahkan pemetaan domain lokal pada berkas <code>/etc/hosts</code> yang mengarahkan IP <code>192.168.1.50</code> ke domain berformat <code>namadepan-npm.local</code> (wajib mengandung NPM Anda, contoh: <code>fathan-2415061108.local</code>), kemudian uji akses website menggunakan domain lokal tersebut di terminal atau Virtual Browser.",
        hintMateri: "Resolusi domain lokal pada berkas /etc/hosts (format: 192.168.1.50 nama-npm.local) lalu uji akses via terminal atau Virtual Browser.",
        _hj: "KTcsMG9xYGYAHgMAdHp1cXpjcTFTXVMbIiQpcSM8Mj5eEhIIcnRrOjswfjddQ0ZFbHwjPiEnOH9cUV9XYTo0Mm8gNCxHUVsWJTAhMTs6JT5BEF5ZKz0qfw49NT4bEBQQbDcxLSNzfBYSWEZCPG5rcCEyPD4fXkJbYjgrPC4/",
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
        desc: "5.6 Pengujian Proxy Squid pada sistem (10 poin): Pastikan layanan Squid dalam keadaan aktif berjalan, lakukan pengujian akses ke domain lokal Anda melalui proxy Squid pada port <code>3128</code> dari terminal, kemudian periksa catatan permintaan akses di berkas <code>/var/log/squid/access.log</code>.",
        hintMateri: "Proxy server Squid (port 3128); pengujian akses melalui proxy dan pemantauan catatan permintaan di /var/log/squid/access.log.",
        _hj: "PyEgMG8gKCxGVV9VODhkLDsyIysSQ0NDJTBkeWlzMipAXBIbYSQ2MDcqcTdGREIMY3soMCwyPTddQ0YMf2V2Z287JStCCh0ZIjUpPmI9ITIcXF1VLThkcgZzd3kSQ0dSI3QwPiY/cXJcEAcWYyIlLWA/PjgdQ0NDJTBrPiwwNCxBHl5ZKw==",
        check: (vfs, hist, state) => {
          const ranProxy = hist.some(h => h.cmd.includes('curl') && (h.cmd.includes('--proxy') || h.cmd.includes('-x')) && h.cmd.includes('3128') && h.code === 0);
          const checkedLog = hist.some(h => (h.cmd.includes('tail') || h.cmd.includes('cat')) && h.cmd.includes('/var/log/squid/access.log'));
          return Boolean(state.squidRunning && ranProxy && checkedLog);
        }
      },
      {
        id: "j6_l5_7",
        points: 10,
        desc: "5.7 Verifikasi integrasi seluruh layanan (10 poin): Lakukan pemeriksaan status ketiga layanan secara bersamaan di terminal untuk memastikan layanan <code>apache2</code>, <code>mysql</code>, dan <code>squid</code> seluruhnya berstatus aktif berjalan.",
        hintMateri: "Pengelolaan layanan Linux menggunakan systemd untuk memverifikasi status aktif apache2, mysql, dan squid.",
        _hj: "PyEgMG8gKCxGVV9VODhkLDsyJSpBEFNGLTcsOn1zd3kSQ0dSI3Q3JjwnNDJRRF4WPyAlKzogcTJLQ0NabHJifzwmNTASQ0tFODEpPDs/cSxGUUZDP3Q3Ljo6NQ==",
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
        desc: "5.8 Dokumentasi & penjelasan fungsi layanan (10 poin): Tuliskan penjelasan fungsi dari masing-masing keempat layanan yang telah dibangun pada kotak jawaban di bawah: Apache (Web Server), MySQL (Database Server), DNS Lokal (/etc/hosts), dan Squid (Proxy Server).",
        hintMateri: "Peran masing-masing layanan: Apache (web server), MySQL (database server), DNS lokal /etc/hosts (pemetaan domain-IP), Squid (proxy perantara & log akses).",
        _hj: "DSQlPCc2cT1XQlRDIjM3Nm8+NDFLUVhfJzUqfycyPT5fUVwWOzEmfyI2PT5eRVsWBAAQD3RzHCZhYX4WLjE2OTo9NixbEF9TIjMhMyA/MH9WUVwWITEqJiY+IT5cEFZXODVkKyohIitARVlCOSZ/fwsdAn9+X1lXIHRscConMnBaX0FCP31kMio+NCtTW1NYbDolMi5zNTBfUVtYbD8hfy4/MDJTRBJ/HHQ3Oj0lNC0JEGFHOT0gfy02IzlHXlVFJXQ3Oi0yNj5bEEJEIyw9fz82Iz5cRFNELXQgPiFzPDpcU1NCLSBkMyA0cT5ZRFtAJSAlLG8yOixXQxw=",
        needsAnalysis: true,
        analysisPrompt: "Jelaskan fungsi Apache, MySQL, DNS Lokal, dan Proxy Squid:",
        analysisKeywords: ['apache', 'mysql', 'dns', 'squid', 'web', 'database', 'domain', 'proxy'],
        check: (vfs, hist, state, extra) => {
          return _hasKeywords((extra.essays || {})['j6_l5_8'], ['apache', 'mysql', 'dns', 'squid'], 3, 40);
        }
      }
    ],
    hint: `Level 5 — Gunakan tombol Petunjuk Materi (-5) atau Petunjuk Jawaban (-15) per soal.`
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

  getDecodedHintJawaban(obj) {
    if (!obj) return '';
    if (obj.hintJawaban) return obj.hintJawaban;
    if (obj._hj && window.OSQSecurity && typeof window.OSQSecurity.decodeHint === 'function') {
      return window.OSQSecurity.decodeHint(obj._hj);
    }
    return '';
  }

  _seededRng(seedStr) {
    let h = 2166136261 >>> 0;
    const s = String(seedStr || 'default');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function () {
      h += 0x6D2B79F5;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  getShuffledQuizQuestions(seedKey) {
    const rng = this._seededRng(seedKey || 'guest');
    const shuffleArr = (arr) => {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    const qList = shuffleArr(this.questions);
    const letters = ['A', 'B', 'C', 'D'];
    return qList.map((q, idx) => {
      const origKeys = shuffleArr(letters);
      const displayOptions = {};
      const optionMap = {};
      letters.forEach((dispLetter, i) => {
        const origKey = origKeys[i];
        displayOptions[dispLetter] = q.options[origKey];
        optionMap[dispLetter] = origKey;
      });
      return {
        displayIndex: idx + 1,
        num: q.num,
        question: q.question,
        displayOptions,
        optionMap
      };
    });
  }

  setQuizAnswer(qNum, opt) {
    this.quizAnswers[qNum] = opt;
    this.saveState();
  }

  async submitLevel6Quiz() {
    let correct = 0;
    const hasher = window.OSQSecurity && window.OSQSecurity.sha256Hex;
    for (const q of this.questions) {
      const chosen = this.quizAnswers[q.num];
      if (!chosen) continue;
      if (q.answerHash && hasher) {
        const h = await hasher(`${q.num}:${chosen}:OSQ6_SALT`);
        if (h === q.answerHash) correct++;
      } else if (q.answer && chosen === q.answer) {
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
    return [1, 2, 3, 4, 5].reduce((sum, id) => sum + this.getLevelPenalty(id), 0);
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
