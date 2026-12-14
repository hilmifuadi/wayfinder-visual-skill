// Demo data. /wayfinder-visual sync overwrites this file in your own map folder.
window.WAYFINDER_DATA = {
 "meta": {
  "title": "AlertBuddy jadi SaaS multi-tenant",
  "destination": "Spesifikasi lengkap siap dibangun: AlertBuddy sebagai layanan multi-tenant untuk klien luar",
  "tracker": "contoh data (demo)",
  "fog": [
   "Integrasi dengan ITSM klien (ServiceNow, Jira)",
   "Model kemitraan reseller",
   "Lokalisasi bahasa Inggris",
   "Marketplace aturan alert buatan komunitas"
  ],
  "syncedAt": "2026-12-14T11:05:07.044Z"
 },
 "tickets": [
  {
   "id": "001",
   "n": 1,
   "title": "Model tenant: satu DB atau skema per tenant?",
   "type": "grilling",
   "blockedBy": [],
   "status": "resolved",
   "resolvedAt": "2026-11-03",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Tenant: Model tenant: satu DB atau skema per tenant?"
  },
  {
   "id": "002",
   "n": 2,
   "title": "Batas isolasi data antar tenant",
   "type": "grilling",
   "blockedBy": [
    "001"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-04",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Tenant: Batas isolasi data antar tenant"
  },
  {
   "id": "003",
   "n": 3,
   "title": "Benchmark Postgres schema-per-tenant",
   "type": "research",
   "blockedBy": [
    "002"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-06",
   "answer": "Riset selesai, pilihan resmi dan terdokumentasi dipakai.",
   "question": "Bagian Tenant: Benchmark Postgres schema-per-tenant"
  },
  {
   "id": "004",
   "n": 4,
   "title": "Cara migrasi data klien lama",
   "type": "grilling",
   "blockedBy": [
    "003",
    "002"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-07",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Tenant: Cara migrasi data klien lama"
  },
  {
   "id": "005",
   "n": 5,
   "title": "Siapkan DB staging multi-tenant",
   "type": "task",
   "blockedBy": [
    "004",
    "001"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-08",
   "answer": "Sudah dikerjakan, hasilnya tercatat di tiket.",
   "question": "Bagian Tenant: Siapkan DB staging multi-tenant"
  },
  {
   "id": "006",
   "n": 6,
   "title": "Penamaan tenant & subdomain",
   "type": "grilling",
   "blockedBy": [
    "005"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-09",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Tenant: Penamaan tenant & subdomain"
  },
  {
   "id": "007",
   "n": 7,
   "title": "Kuota host per tenant",
   "type": "grilling",
   "blockedBy": [
    "006"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-10",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Tenant: Kuota host per tenant"
  },
  {
   "id": "008",
   "n": 8,
   "title": "Hapus tenant: soft atau hard delete?",
   "type": "grilling",
   "blockedBy": [
    "007",
    "005"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-09",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Tenant: Hapus tenant: soft atau hard delete?"
  },
  {
   "id": "009",
   "n": 9,
   "title": "Ekspor data tenant",
   "type": "prototype",
   "blockedBy": [
    "008"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-11",
   "answer": "Prototipe dicoba tim piket, varian B dipilih.",
   "question": "Bagian Tenant: Ekspor data tenant"
  },
  {
   "id": "010",
   "n": 10,
   "title": "Backup per tenant",
   "type": "research",
   "blockedBy": [
    "009"
   ],
   "status": "open",
   "question": "Bagian Tenant: Backup per tenant"
  },
  {
   "id": "011",
   "n": 11,
   "title": "Pemulihan satu tenant tanpa ganggu lain",
   "type": "grilling",
   "blockedBy": [
    "010"
   ],
   "status": "open",
   "question": "Bagian Tenant: Pemulihan satu tenant tanpa ganggu lain"
  },
  {
   "id": "012",
   "n": 12,
   "title": "Uji beban 50 tenant",
   "type": "task",
   "blockedBy": [
    "011"
   ],
   "status": "open",
   "question": "Bagian Tenant: Uji beban 50 tenant"
  },
  {
   "id": "013",
   "n": 13,
   "title": "Arsitektur cache lintas tenant",
   "type": "research",
   "blockedBy": [
    "012"
   ],
   "status": "open",
   "question": "Bagian Tenant: Arsitektur cache lintas tenant"
  },
  {
   "id": "014",
   "n": 14,
   "title": "Ambang alert default per tenant",
   "type": "grilling",
   "blockedBy": [
    "013",
    "005"
   ],
   "status": "open",
   "question": "Bagian Tenant: Ambang alert default per tenant"
  },
  {
   "id": "015",
   "n": 15,
   "title": "Spesifikasi lapisan tenant final",
   "type": "grilling",
   "blockedBy": [
    "014"
   ],
   "status": "open",
   "question": "Bagian Tenant: Spesifikasi lapisan tenant final"
  },
  {
   "id": "016",
   "n": 16,
   "title": "SSO wajib atau opsional?",
   "type": "grilling",
   "blockedBy": [],
   "status": "resolved",
   "resolvedAt": "2026-11-11",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Auth: SSO wajib atau opsional?"
  },
  {
   "id": "017",
   "n": 17,
   "title": "Bandingkan Keycloak vs Auth0",
   "type": "research",
   "blockedBy": [
    "016",
    "002"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-12",
   "answer": "Riset selesai, pilihan resmi dan terdokumentasi dipakai.",
   "question": "Bagian Auth: Bandingkan Keycloak vs Auth0"
  },
  {
   "id": "018",
   "n": 18,
   "title": "Peran: admin, piket, viewer",
   "type": "grilling",
   "blockedBy": [
    "017"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-12",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Auth: Peran: admin, piket, viewer"
  },
  {
   "id": "019",
   "n": 19,
   "title": "Alur undangan anggota",
   "type": "prototype",
   "blockedBy": [
    "018"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-14",
   "answer": "Prototipe dicoba tim piket, varian B dipilih.",
   "question": "Bagian Auth: Alur undangan anggota"
  },
  {
   "id": "020",
   "n": 20,
   "title": "Kebijakan sesi & timeout",
   "type": "grilling",
   "blockedBy": [
    "019",
    "018"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-13",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Auth: Kebijakan sesi & timeout"
  },
  {
   "id": "021",
   "n": 21,
   "title": "MFA untuk admin",
   "type": "grilling",
   "blockedBy": [
    "020"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-15",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Auth: MFA untuk admin"
  },
  {
   "id": "022",
   "n": 22,
   "title": "Audit log siapa melakukan apa",
   "type": "grilling",
   "blockedBy": [
    "021"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-16",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Auth: Audit log siapa melakukan apa"
  },
  {
   "id": "023",
   "n": 23,
   "title": "Daftar akun uji Keycloak",
   "type": "task",
   "blockedBy": [
    "022"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-16",
   "answer": "Sudah dikerjakan, hasilnya tercatat di tiket.",
   "question": "Bagian Auth: Daftar akun uji Keycloak"
  },
  {
   "id": "024",
   "n": 24,
   "title": "Token API untuk integrasi",
   "type": "grilling",
   "blockedBy": [
    "023",
    "019"
   ],
   "status": "open",
   "question": "Bagian Auth: Token API untuk integrasi"
  },
  {
   "id": "025",
   "n": 25,
   "title": "Reset password mandiri",
   "type": "prototype",
   "blockedBy": [
    "024"
   ],
   "status": "open",
   "question": "Bagian Auth: Reset password mandiri"
  },
  {
   "id": "026",
   "n": 26,
   "title": "Login lewat Telegram?",
   "type": "research",
   "blockedBy": [
    "025"
   ],
   "status": "open",
   "question": "Bagian Auth: Login lewat Telegram?"
  },
  {
   "id": "027",
   "n": 27,
   "title": "Hak akses lintas tenant untuk tim NOC",
   "type": "grilling",
   "blockedBy": [
    "026"
   ],
   "status": "open",
   "question": "Bagian Auth: Hak akses lintas tenant untuk tim NOC"
  },
  {
   "id": "028",
   "n": 28,
   "title": "Spesifikasi auth final",
   "type": "grilling",
   "blockedBy": [
    "027"
   ],
   "status": "open",
   "question": "Bagian Auth: Spesifikasi auth final"
  },
  {
   "id": "029",
   "n": 29,
   "title": "Agen tetap .NET atau Go?",
   "type": "research",
   "blockedBy": [],
   "status": "resolved",
   "resolvedAt": "2026-11-18",
   "answer": "Riset selesai, pilihan resmi dan terdokumentasi dipakai.",
   "question": "Bagian Agent: Agen tetap .NET atau Go?"
  },
  {
   "id": "030",
   "n": 30,
   "title": "Format paket metrik baru",
   "type": "grilling",
   "blockedBy": [
    "029",
    "024"
   ],
   "status": "open",
   "question": "Bagian Agent: Format paket metrik baru"
  },
  {
   "id": "031",
   "n": 31,
   "title": "Kompresi & batching kiriman",
   "type": "research",
   "blockedBy": [
    "030"
   ],
   "status": "open",
   "question": "Bagian Agent: Kompresi & batching kiriman"
  },
  {
   "id": "032",
   "n": 32,
   "title": "Auto-update agen",
   "type": "grilling",
   "blockedBy": [
    "031"
   ],
   "status": "open",
   "question": "Bagian Agent: Auto-update agen"
  },
  {
   "id": "033",
   "n": 33,
   "title": "Agen di server tanpa internet",
   "type": "grilling",
   "blockedBy": [
    "032"
   ],
   "status": "open",
   "question": "Bagian Agent: Agen di server tanpa internet"
  },
  {
   "id": "034",
   "n": 34,
   "title": "Prototipe agen ringan",
   "type": "prototype",
   "blockedBy": [
    "033"
   ],
   "status": "open",
   "question": "Bagian Agent: Prototipe agen ringan"
  },
  {
   "id": "035",
   "n": 35,
   "title": "Sertifikat mTLS per agen",
   "type": "research",
   "blockedBy": [
    "034",
    "033"
   ],
   "status": "open",
   "question": "Bagian Agent: Sertifikat mTLS per agen"
  },
  {
   "id": "036",
   "n": 36,
   "title": "Rotasi sertifikat",
   "type": "grilling",
   "blockedBy": [
    "035",
    "029"
   ],
   "status": "open",
   "question": "Bagian Agent: Rotasi sertifikat"
  },
  {
   "id": "037",
   "n": 37,
   "title": "Dukungan AIX dan Solaris",
   "type": "research",
   "blockedBy": [
    "036",
    "031"
   ],
   "status": "open",
   "question": "Bagian Agent: Dukungan AIX dan Solaris"
  },
  {
   "id": "038",
   "n": 38,
   "title": "Siapkan lab 5 OS berbeda",
   "type": "task",
   "blockedBy": [
    "037",
    "036"
   ],
   "status": "open",
   "question": "Bagian Agent: Siapkan lab 5 OS berbeda"
  },
  {
   "id": "039",
   "n": 39,
   "title": "Batas CPU & RAM agen",
   "type": "grilling",
   "blockedBy": [
    "038"
   ],
   "status": "open",
   "question": "Bagian Agent: Batas CPU & RAM agen"
  },
  {
   "id": "040",
   "n": 40,
   "title": "Spesifikasi agen final",
   "type": "grilling",
   "blockedBy": [
    "039"
   ],
   "status": "open",
   "question": "Bagian Agent: Spesifikasi agen final"
  },
  {
   "id": "041",
   "n": 41,
   "title": "Mesin aturan alert: DSL atau UI?",
   "type": "grilling",
   "blockedBy": [],
   "status": "resolved",
   "resolvedAt": "2026-11-18",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Alert: Mesin aturan alert: DSL atau UI?"
  },
  {
   "id": "042",
   "n": 42,
   "title": "Prototipe editor aturan",
   "type": "prototype",
   "blockedBy": [
    "041",
    "007"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-20",
   "answer": "Prototipe dicoba tim piket, varian B dipilih.",
   "question": "Bagian Alert: Prototipe editor aturan"
  },
  {
   "id": "043",
   "n": 43,
   "title": "Dedup & jeda alert berulang",
   "type": "grilling",
   "blockedBy": [
    "042"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-19",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Alert: Dedup & jeda alert berulang"
  },
  {
   "id": "044",
   "n": 44,
   "title": "Eskalasi berjenjang",
   "type": "grilling",
   "blockedBy": [
    "043"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-20",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Alert: Eskalasi berjenjang"
  },
  {
   "id": "045",
   "n": 45,
   "title": "Jadwal piket per tenant",
   "type": "grilling",
   "blockedBy": [
    "044",
    "041"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-20",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Alert: Jadwal piket per tenant"
  },
  {
   "id": "046",
   "n": 46,
   "title": "Saluran: Telegram, WA, email",
   "type": "research",
   "blockedBy": [
    "045"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-23",
   "answer": "Riset selesai, pilihan resmi dan terdokumentasi dipakai.",
   "question": "Bagian Alert: Saluran: Telegram, WA, email"
  },
  {
   "id": "047",
   "n": 47,
   "title": "Daftar akun WhatsApp Business",
   "type": "task",
   "blockedBy": [
    "046"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-22",
   "answer": "Sudah dikerjakan, hasilnya tercatat di tiket.",
   "question": "Bagian Alert: Daftar akun WhatsApp Business"
  },
  {
   "id": "048",
   "n": 48,
   "title": "Template pesan alert",
   "type": "prototype",
   "blockedBy": [
    "047"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-24",
   "answer": "Prototipe dicoba tim piket, varian B dipilih.",
   "question": "Bagian Alert: Template pesan alert"
  },
  {
   "id": "049",
   "n": 49,
   "title": "Mode senyap saat maintenance",
   "type": "grilling",
   "blockedBy": [
    "048",
    "047"
   ],
   "status": "claimed",
   "assignee": "andi",
   "claimedAt": "2026-12-02T00:00:00.000Z",
   "question": "Bagian Alert: Mode senyap saat maintenance"
  },
  {
   "id": "050",
   "n": 50,
   "title": "Korelasi alert sebab-akibat",
   "type": "research",
   "blockedBy": [
    "049",
    "043"
   ],
   "status": "open",
   "question": "Bagian Alert: Korelasi alert sebab-akibat"
  },
  {
   "id": "051",
   "n": 51,
   "title": "Ringkasan harian otomatis",
   "type": "grilling",
   "blockedBy": [
    "050",
    "046"
   ],
   "status": "open",
   "question": "Bagian Alert: Ringkasan harian otomatis"
  },
  {
   "id": "052",
   "n": 52,
   "title": "Uji kebisingan alert 1 minggu",
   "type": "task",
   "blockedBy": [
    "051"
   ],
   "status": "open",
   "question": "Bagian Alert: Uji kebisingan alert 1 minggu"
  },
  {
   "id": "053",
   "n": 53,
   "title": "Spesifikasi alert final",
   "type": "grilling",
   "blockedBy": [
    "052"
   ],
   "status": "open",
   "question": "Bagian Alert: Spesifikasi alert final"
  },
  {
   "id": "054",
   "n": 54,
   "title": "Halaman utama untuk piket malam",
   "type": "prototype",
   "blockedBy": [],
   "status": "resolved",
   "resolvedAt": "2026-11-23",
   "answer": "Prototipe dicoba tim piket, varian B dipilih.",
   "question": "Bagian Dashboard: Halaman utama untuk piket malam"
  },
  {
   "id": "055",
   "n": 55,
   "title": "Tampilan host & status",
   "type": "prototype",
   "blockedBy": [
    "054",
    "018"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-25",
   "answer": "Prototipe dicoba tim piket, varian B dipilih.",
   "question": "Bagian Dashboard: Tampilan host & status"
  },
  {
   "id": "056",
   "n": 56,
   "title": "Grafik histori 90 hari",
   "type": "grilling",
   "blockedBy": [
    "055"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-25",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Dashboard: Grafik histori 90 hari"
  },
  {
   "id": "057",
   "n": 57,
   "title": "Mode TV di ruang NOC",
   "type": "prototype",
   "blockedBy": [
    "056",
    "054"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-27",
   "answer": "Prototipe dicoba tim piket, varian B dipilih.",
   "question": "Bagian Dashboard: Mode TV di ruang NOC"
  },
  {
   "id": "058",
   "n": 58,
   "title": "Tema gelap & kontras",
   "type": "grilling",
   "blockedBy": [
    "057",
    "055"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-27",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Dashboard: Tema gelap & kontras"
  },
  {
   "id": "059",
   "n": 59,
   "title": "Navigasi lintas tenant",
   "type": "prototype",
   "blockedBy": [
    "058"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-28",
   "answer": "Prototipe dicoba tim piket, varian B dipilih.",
   "question": "Bagian Dashboard: Navigasi lintas tenant"
  },
  {
   "id": "060",
   "n": 60,
   "title": "Pencarian global",
   "type": "grilling",
   "blockedBy": [
    "059",
    "056"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-28",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Dashboard: Pencarian global"
  },
  {
   "id": "061",
   "n": 61,
   "title": "Komponen tabel besar",
   "type": "research",
   "blockedBy": [
    "060"
   ],
   "status": "claimed",
   "assignee": "sari",
   "claimedAt": "2026-12-02T00:00:00.000Z",
   "question": "Bagian Dashboard: Komponen tabel besar"
  },
  {
   "id": "062",
   "n": 62,
   "title": "Versi HP",
   "type": "prototype",
   "blockedBy": [
    "061",
    "060"
   ],
   "status": "open",
   "question": "Bagian Dashboard: Versi HP"
  },
  {
   "id": "063",
   "n": 63,
   "title": "Halaman laporan bulanan",
   "type": "prototype",
   "blockedBy": [
    "062"
   ],
   "status": "open",
   "question": "Bagian Dashboard: Halaman laporan bulanan"
  },
  {
   "id": "064",
   "n": 64,
   "title": "Spesifikasi dashboard final",
   "type": "grilling",
   "blockedBy": [
    "063"
   ],
   "status": "open",
   "question": "Bagian Dashboard: Spesifikasi dashboard final"
  },
  {
   "id": "065",
   "n": 65,
   "title": "Model harga: per host atau per tenant?",
   "type": "grilling",
   "blockedBy": [],
   "status": "resolved",
   "resolvedAt": "2026-11-30",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Billing: Model harga: per host atau per tenant?"
  },
  {
   "id": "066",
   "n": 66,
   "title": "Riset harga kompetitor",
   "type": "research",
   "blockedBy": [
    "065",
    "007"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-29",
   "answer": "Riset selesai, pilihan resmi dan terdokumentasi dipakai.",
   "question": "Bagian Billing: Riset harga kompetitor"
  },
  {
   "id": "067",
   "n": 67,
   "title": "Payment gateway lokal",
   "type": "research",
   "blockedBy": [
    "066"
   ],
   "status": "resolved",
   "resolvedAt": "2026-11-30",
   "answer": "Riset selesai, pilihan resmi dan terdokumentasi dipakai.",
   "question": "Bagian Billing: Payment gateway lokal"
  },
  {
   "id": "068",
   "n": 68,
   "title": "Daftar akun Midtrans sandbox",
   "type": "task",
   "blockedBy": [
    "067"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-01",
   "answer": "Sudah dikerjakan, hasilnya tercatat di tiket.",
   "question": "Bagian Billing: Daftar akun Midtrans sandbox"
  },
  {
   "id": "069",
   "n": 69,
   "title": "Masa uji coba gratis",
   "type": "grilling",
   "blockedBy": [
    "068"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-02",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Billing: Masa uji coba gratis"
  },
  {
   "id": "070",
   "n": 70,
   "title": "Faktur pajak otomatis",
   "type": "research",
   "blockedBy": [
    "069"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-04",
   "answer": "Riset selesai, pilihan resmi dan terdokumentasi dipakai.",
   "question": "Bagian Billing: Faktur pajak otomatis"
  },
  {
   "id": "071",
   "n": 71,
   "title": "Apa yang terjadi saat telat bayar?",
   "type": "grilling",
   "blockedBy": [
    "070"
   ],
   "status": "claimed",
   "assignee": "joko",
   "claimedAt": "2026-12-12T00:00:00.000Z",
   "question": "Bagian Billing: Apa yang terjadi saat telat bayar?"
  },
  {
   "id": "072",
   "n": 72,
   "title": "Halaman langganan",
   "type": "prototype",
   "blockedBy": [
    "071"
   ],
   "status": "open",
   "question": "Bagian Billing: Halaman langganan"
  },
  {
   "id": "073",
   "n": 73,
   "title": "Diskon kontrak tahunan",
   "type": "grilling",
   "blockedBy": [
    "072"
   ],
   "status": "open",
   "question": "Bagian Billing: Diskon kontrak tahunan"
  },
  {
   "id": "074",
   "n": 74,
   "title": "Spesifikasi billing final",
   "type": "grilling",
   "blockedBy": [
    "073"
   ],
   "status": "open",
   "question": "Bagian Billing: Spesifikasi billing final"
  },
  {
   "id": "075",
   "n": 75,
   "title": "Hosting: VPS sendiri atau cloud?",
   "type": "grilling",
   "blockedBy": [],
   "status": "resolved",
   "resolvedAt": "2026-12-04",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Infra: Hosting: VPS sendiri atau cloud?"
  },
  {
   "id": "076",
   "n": 76,
   "title": "Biaya cloud 12 bulan",
   "type": "research",
   "blockedBy": [
    "075",
    "001"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-04",
   "answer": "Riset selesai, pilihan resmi dan terdokumentasi dipakai.",
   "question": "Bagian Infra: Biaya cloud 12 bulan"
  },
  {
   "id": "077",
   "n": 77,
   "title": "Topologi HA dua zona",
   "type": "research",
   "blockedBy": [
    "076"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-06",
   "answer": "Riset selesai, pilihan resmi dan terdokumentasi dipakai.",
   "question": "Bagian Infra: Topologi HA dua zona"
  },
  {
   "id": "078",
   "n": 78,
   "title": "Siapkan cluster staging",
   "type": "task",
   "blockedBy": [
    "077"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-06",
   "answer": "Sudah dikerjakan, hasilnya tercatat di tiket.",
   "question": "Bagian Infra: Siapkan cluster staging"
  },
  {
   "id": "079",
   "n": 79,
   "title": "Strategi deploy tanpa downtime",
   "type": "grilling",
   "blockedBy": [
    "078",
    "076"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-06",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Infra: Strategi deploy tanpa downtime"
  },
  {
   "id": "080",
   "n": 80,
   "title": "Observabilitas platform sendiri",
   "type": "grilling",
   "blockedBy": [
    "079"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-08",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Infra: Observabilitas platform sendiri"
  },
  {
   "id": "081",
   "n": 81,
   "title": "Rencana pemulihan bencana",
   "type": "grilling",
   "blockedBy": [
    "080",
    "076"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-07",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Infra: Rencana pemulihan bencana"
  },
  {
   "id": "082",
   "n": 82,
   "title": "Uji failover",
   "type": "task",
   "blockedBy": [
    "081"
   ],
   "status": "open",
   "question": "Bagian Infra: Uji failover"
  },
  {
   "id": "083",
   "n": 83,
   "title": "Retensi data metrik",
   "type": "grilling",
   "blockedBy": [
    "082"
   ],
   "status": "open",
   "question": "Bagian Infra: Retensi data metrik"
  },
  {
   "id": "084",
   "n": 84,
   "title": "Enkripsi saat disimpan",
   "type": "research",
   "blockedBy": [
    "083",
    "081"
   ],
   "status": "open",
   "question": "Bagian Infra: Enkripsi saat disimpan"
  },
  {
   "id": "085",
   "n": 85,
   "title": "Spesifikasi infra final",
   "type": "grilling",
   "blockedBy": [
    "084",
    "078"
   ],
   "status": "open",
   "question": "Bagian Infra: Spesifikasi infra final"
  },
  {
   "id": "086",
   "n": 86,
   "title": "Perlu sertifikasi ISO 27001?",
   "type": "research",
   "blockedBy": [],
   "status": "resolved",
   "resolvedAt": "2026-12-08",
   "answer": "Riset selesai, pilihan resmi dan terdokumentasi dipakai.",
   "question": "Bagian Legal: Perlu sertifikasi ISO 27001?"
  },
  {
   "id": "087",
   "n": 87,
   "title": "Perjanjian pemrosesan data",
   "type": "grilling",
   "blockedBy": [
    "086",
    "002"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-09",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Legal: Perjanjian pemrosesan data"
  },
  {
   "id": "088",
   "n": 88,
   "title": "Lokasi data harus di Indonesia?",
   "type": "research",
   "blockedBy": [
    "087"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-10",
   "answer": "Riset selesai, pilihan resmi dan terdokumentasi dipakai.",
   "question": "Bagian Legal: Lokasi data harus di Indonesia?"
  },
  {
   "id": "089",
   "n": 89,
   "title": "Kebijakan privasi",
   "type": "grilling",
   "blockedBy": [
    "088",
    "086"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-11",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Legal: Kebijakan privasi"
  },
  {
   "id": "090",
   "n": 90,
   "title": "SLA dan kompensasi",
   "type": "grilling",
   "blockedBy": [
    "089"
   ],
   "status": "resolved",
   "resolvedAt": "2026-12-12",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Legal: SLA dan kompensasi"
  },
  {
   "id": "091",
   "n": 91,
   "title": "Konsultasi notaris kontrak",
   "type": "task",
   "blockedBy": [
    "090",
    "088"
   ],
   "status": "claimed",
   "assignee": "andi",
   "claimedAt": "2026-12-12T00:00:00.000Z",
   "question": "Bagian Legal: Konsultasi notaris kontrak"
  },
  {
   "id": "092",
   "n": 92,
   "title": "Lisensi pustaka pihak ketiga",
   "type": "research",
   "blockedBy": [
    "091",
    "088"
   ],
   "status": "open",
   "question": "Bagian Legal: Lisensi pustaka pihak ketiga"
  },
  {
   "id": "093",
   "n": 93,
   "title": "Spesifikasi legal final",
   "type": "grilling",
   "blockedBy": [
    "092"
   ],
   "status": "open",
   "question": "Bagian Legal: Spesifikasi legal final"
  },
  {
   "id": "094",
   "n": 94,
   "title": "Klien pilot pertama siapa?",
   "type": "grilling",
   "blockedBy": [],
   "status": "resolved",
   "resolvedAt": "2026-12-13",
   "answer": "Diputuskan setelah grilling dengan tim; opsi paling sederhana menang.",
   "question": "Bagian Rilis: Klien pilot pertama siapa?"
  },
  {
   "id": "095",
   "n": 95,
   "title": "Rencana onboarding klien pilot",
   "type": "grilling",
   "blockedBy": [
    "094",
    "053"
   ],
   "status": "open",
   "question": "Bagian Rilis: Rencana onboarding klien pilot"
  },
  {
   "id": "096",
   "n": 96,
   "title": "Dokumentasi pengguna",
   "type": "grilling",
   "blockedBy": [
    "095"
   ],
   "status": "open",
   "question": "Bagian Rilis: Dokumentasi pengguna"
  },
  {
   "id": "097",
   "n": 97,
   "title": "Materi pelatihan tim NOC",
   "type": "prototype",
   "blockedBy": [
    "096",
    "095"
   ],
   "status": "open",
   "question": "Bagian Rilis: Materi pelatihan tim NOC"
  },
  {
   "id": "098",
   "n": 98,
   "title": "Kriteria siap rilis",
   "type": "grilling",
   "blockedBy": [
    "097"
   ],
   "status": "open",
   "question": "Bagian Rilis: Kriteria siap rilis"
  },
  {
   "id": "099",
   "n": 99,
   "title": "Rencana migrasi AlertBuddy lama",
   "type": "grilling",
   "blockedBy": [
    "098"
   ],
   "status": "open",
   "question": "Bagian Rilis: Rencana migrasi AlertBuddy lama"
  },
  {
   "id": "100",
   "n": 100,
   "title": "Spesifikasi rilis final",
   "type": "grilling",
   "blockedBy": [
    "099",
    "015",
    "028",
    "040",
    "053",
    "064",
    "074",
    "085",
    "093"
   ],
   "status": "open",
   "question": "Bagian Rilis: Spesifikasi rilis final"
  },
  {
   "id": "901",
   "n": 901,
   "title": "Versi on-premise untuk bank",
   "type": "grilling",
   "status": "out",
   "blockedBy": [],
   "answer": "Di luar tujuan: SaaS dulu, on-premise jadi upaya terpisah."
  },
  {
   "id": "902",
   "n": 902,
   "title": "Aplikasi mobile native",
   "type": "grilling",
   "status": "out",
   "blockedBy": [],
   "answer": "Di luar tujuan: web responsif cukup untuk rilis pertama."
  }
 ],
 "history": [
  {
   "date": "2026-11-04",
   "total": 84,
   "resolved": 2
  },
  {
   "date": "2026-11-05",
   "total": 84,
   "resolved": 2
  },
  {
   "date": "2026-11-06",
   "total": 85,
   "resolved": 3
  },
  {
   "date": "2026-11-07",
   "total": 85,
   "resolved": 4
  },
  {
   "date": "2026-11-08",
   "total": 86,
   "resolved": 5
  },
  {
   "date": "2026-11-09",
   "total": 86,
   "resolved": 7
  },
  {
   "date": "2026-11-10",
   "total": 86,
   "resolved": 8
  },
  {
   "date": "2026-11-11",
   "total": 87,
   "resolved": 10
  },
  {
   "date": "2026-11-12",
   "total": 87,
   "resolved": 12
  },
  {
   "date": "2026-11-13",
   "total": 88,
   "resolved": 13
  },
  {
   "date": "2026-11-14",
   "total": 88,
   "resolved": 14
  },
  {
   "date": "2026-11-15",
   "total": 88,
   "resolved": 15
  },
  {
   "date": "2026-11-16",
   "total": 89,
   "resolved": 17
  },
  {
   "date": "2026-11-17",
   "total": 89,
   "resolved": 17
  },
  {
   "date": "2026-11-18",
   "total": 90,
   "resolved": 19
  },
  {
   "date": "2026-11-19",
   "total": 90,
   "resolved": 20
  },
  {
   "date": "2026-11-20",
   "total": 90,
   "resolved": 23
  },
  {
   "date": "2026-11-21",
   "total": 91,
   "resolved": 23
  },
  {
   "date": "2026-11-22",
   "total": 91,
   "resolved": 24
  },
  {
   "date": "2026-11-23",
   "total": 92,
   "resolved": 26
  },
  {
   "date": "2026-11-24",
   "total": 92,
   "resolved": 27
  },
  {
   "date": "2026-11-25",
   "total": 92,
   "resolved": 29
  },
  {
   "date": "2026-11-26",
   "total": 93,
   "resolved": 29
  },
  {
   "date": "2026-11-27",
   "total": 93,
   "resolved": 31
  },
  {
   "date": "2026-11-28",
   "total": 94,
   "resolved": 33
  },
  {
   "date": "2026-11-29",
   "total": 94,
   "resolved": 34
  },
  {
   "date": "2026-11-30",
   "total": 94,
   "resolved": 36
  },
  {
   "date": "2026-12-01",
   "total": 95,
   "resolved": 37
  },
  {
   "date": "2026-12-02",
   "total": 95,
   "resolved": 38
  },
  {
   "date": "2026-12-03",
   "total": 96,
   "resolved": 38
  },
  {
   "date": "2026-12-04",
   "total": 96,
   "resolved": 41
  },
  {
   "date": "2026-12-05",
   "total": 96,
   "resolved": 41
  },
  {
   "date": "2026-12-06",
   "total": 97,
   "resolved": 44
  },
  {
   "date": "2026-12-07",
   "total": 97,
   "resolved": 45
  },
  {
   "date": "2026-12-08",
   "total": 98,
   "resolved": 47
  },
  {
   "date": "2026-12-09",
   "total": 98,
   "resolved": 48
  },
  {
   "date": "2026-12-10",
   "total": 98,
   "resolved": 49
  },
  {
   "date": "2026-12-11",
   "total": 99,
   "resolved": 50
  },
  {
   "date": "2026-12-12",
   "total": 99,
   "resolved": 51
  },
  {
   "date": "2026-12-13",
   "total": 100,
   "resolved": 52
  },
  {
   "date": "2026-12-14",
   "total": 100,
   "resolved": 52
  }
 ]
};
