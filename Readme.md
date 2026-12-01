# Tugas 9 - Autentikasi & Otorisasi

## Identitas
- Nama : Anji Sohib Alawi
- NIM  : F1D02310105
- Kasus ETS : Destinasi Wisata Lombok

## Cara Menjalankan
1. Pastikan Node.js, npm, dan MySQL/MariaDB sudah terpasang dan server database sedang berjalan.
2. Buat database bernama `wisata_lombok` melalui phpMyAdmin atau MySQL.
3. Pilih database tersebut, lalu jalankan file SQL berikut melalui tab **Import** atau **SQL**, secara berurutan:
   - `prisma/migrations/20261129162148_init_wisata/migration.sql`
   - `prisma/migrations/20261201012958_tambah_user/migration.sql`
4. Periksa konfigurasi koneksi database di `src/config/prisma.js`. Nilai bawaan proyek memakai `localhost:3306`, user `root`, password kosong, dan database `wisata_lombok`; sesuaikan jika konfigurasi MySQL berbeda.
5. Buat file `.env` di folder utama proyek dan isi `JWT_SECRET` dengan string rahasia acak. `PORT` boleh diisi, atau gunakan port bawaan `3000`.
   ```env
   PORT=3000
   JWT_SECRET=ganti_dengan_string_rahasia_acak
   ```
6. Jalankan perintah berikut dari folder utama proyek:
   ```bash
   npm install
   npx prisma generate
   npm run seed
   npm run dev
   ```
7. API berjalan di `http://localhost:3000` (atau port yang diatur pada `.env`). Coba `GET /` untuk memastikan server aktif. Permintaan contoh tersedia di `request.http` dan dapat dijalankan menggunakan ekstensi REST Client di VS Code.

## Akun Uji
Daftarkan akun uji berikut satu kali melalui `POST /auth/register`. Jika email sudah pernah didaftarkan, gunakan akun yang ada atau ganti dengan email uji lain.

| Email | Password | Cara membuat |
|---|---|---|
| `uji.auth@example.com` | `UjiAman123!` | `POST /auth/register` |

Setelah registrasi, kirim `POST /auth/login` dengan kredensial yang sama. Salin token dari respons login untuk mengakses endpoint yang memerlukan autentikasi. Token pada implementasi saat ini kedaluwarsa setelah 5 detik, jadi segera gunakan token yang baru diterbitkan.

## Struktur Proyek
[Pohon folder; tandai file baru/diubah dan 1 kalimat tugas tiap file]

## Endpoint
| Method | URL | Akses | Status berhasil |
|---|---|---|---|
| GET | `/` | Publik | 200 |
| POST | `/auth/register` | Publik | 201 |
| POST | `/auth/login` | Publik | 200 |
| GET | `/auth/saya` | Wajib login | 200 |
| GET | `/wisata` | Publik | 200 |
| GET | `/wisata/:id` | Publik | 200 |
| GET | `/wisata/:id/ulasan` | Publik | 200 |
| POST | `/wisata` | Wajib login | 201 |
| POST | `/wisata/:id/ulasan` | Wajib login | 201 |
| PUT | `/wisata/:id` | Wajib login | 200 |
| DELETE | `/wisata/:id` | Wajib login | 200 |

Untuk akses wajib login, sertakan header `Authorization: Bearer <token>` dari hasil login. Tanpa token atau dengan token tidak valid/kedaluwarsa, middleware mengembalikan 401.

## Pengujian

### Request.http
(screeenshot/request.http.png)

### GET wisata publik dan POST tanpa token
![GET wisata publik berhasil, sedangkan POST wisata tanpa token ditolak](screeenshot/request3,4.png)

**Keterangan:** `GET /wisata` berhasil dengan status 200 tanpa login, sedangkan `POST /wisata` tanpa token ditolak dengan status 401.

### POST wisata dengan token
![POST wisata dengan token berhasil](screeenshot/request5.png)

**Keterangan:** `POST /wisata` dengan token Bearer yang valid berhasil menambahkan data dan mengembalikan status 201.

### Memeriksa tabel users
![Tabel users di phpMyAdmin](screeenshot/phpMyadmin.png)

**Keterangan:** Tabel `users` menyimpan hash password, bukan password dalam bentuk teks biasa.

## Dua Percobaan
### Percobaan 1: Menguji token palsu
![Request menggunakan token palsu ditolak](screeenshot/TokenPalsu.png)

Payload pada JWT bisa dibaca dan diubah karena isinya tidak dienkripsi, melainkan hanya diubah ke format Base64URL. Meskipun begitu, token tidak bisa digunakan sembarangan karena server tetap memeriksa signature untuk memastikan token belum diubah. Jika isi token dimanipulasi, signature-nya tidak lagi cocok sehingga server menolak token tersebut.

![Akses menggunakan token kedaluwarsa atau tidak valid ditolak](screeenshot/kadaluarsa.png)

Server bisa mengetahui token sudah kedaluwarsa karena JWT memiliki informasi waktu kedaluwarsa (exp) di dalam payload token. Saat token dibuat, server menentukan batas waktu penggunaannya, misalnya 2 jam atau 5 detik. Ketika token dikirim kembali, server memeriksa waktu kedaluwarsa tersebut dan membandingkannya dengan waktu saat ini. Jika waktunya sudah melewati batas, token akan ditolak meskipun server tidak menyimpan catatan token sebelumnya.

## Deklarasi Penggunaan AI
| Bagian | Alat AI | Dipakai untuk apa | Cara saya memeriksa hasilnya |
|--------|---------|-------------------|------------------------------|
| Struktur dan autentikasi JWT (`auth.controller.js`, `auth.service.js`, `middleware/auth.js`) | ChatGPT | Menanyakan bagaimana struktur autentikasi disusun, serta meminta penjelasan alur hash password, pembuatan token saat login, dan pemeriksaan token Bearer. | Mencocokkan peran tiap file dengan kode, lalu menguji akses tanpa token/token palsu atau kedaluwarsa (401) dan request terlindungi dengan token valid. |
| Data pengguna (`prisma/schema.prisma`, `user.model.js`) | ChatGPT | Menanyakan data apa yang perlu disimpan untuk akun pengguna dan bagaimana password disimpan dengan aman. | Memeriksa field pada model `User` dan tabel `users`, termasuk memastikan password tersimpan sebagai hash dan tidak dikirim pada respons registrasi. |
| Dokumentasi `Readme.md` | ChatGPT | Membantu menyusun cara menjalankan aplikasi, akun uji, daftar endpoint, keterangan pengujian, serta kesimpulan dan kendala. | Mencocokkan isi README dengan script `package.json`, route dan konfigurasi proyek, file `request.http`, serta screenshot pengujian. |

Pernyataan: [Saya menggunakan AI pada bagian yang tertulis di tabel. Bagian lain saya kerjakan sendiri.]

## Kesimpulan & Kendala
Password di-hash menggunakan bcrypt, bukan dienkripsi, karena hash tidak dapat dikembalikan menjadi password asli. Saat login, password yang dikirim dibandingkan dengan hash yang tersimpan sehingga kebocoran database tidak langsung mengungkap password pengguna. Pesan kegagalan login dibuat sama untuk email yang tidak terdaftar maupun password yang salah agar pihak lain tidak dapat mengetahui email mana yang sudah terdaftar.

Endpoint publik dapat dipanggil tanpa login, misalnya untuk melihat daftar dan detail destinasi wisata. Endpoint yang mengubah data serta `/auth/saya` mewajibkan login. Server memvalidasi token JWT dari header Bearer dengan memeriksa tanda tangan menggunakan `JWT_SECRET` dan masa berlakunya; token tidak perlu disimpan di database.

Kendala yang saya temui adalah kesulitan memahami alur password di-hash agar tersimpan sebagai hash, bukan teks biasa. Saya menelusuri proses registrasi: `bcrypt.hash` mengubah password sebelum disimpan, sedangkan saat login `bcrypt.compare` mencocokkan password yang dimasukkan dengan hash di database. Saya memeriksa field `passwordHash` pada tabel `users` untuk memastikan yang tersimpan adalah hash dan bukan password asli.