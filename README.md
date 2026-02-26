# Company Profile Dynamic Website

Website company profile sederhana yang dibuat menggunakan:

* Next.js
* MySQL
* Tailwind CSS

Sudah termasuk sistem blog + halaman admin untuk kelola artikel.

---

## ✨ Fitur

* Desain modern dan simpel
* Blog (tambah, edit, hapus artikel)
* Kategori blog
* Halaman admin

---

## 📁 Struktur Project

```
company-profile/
├── src/
│   ├── app/
│   ├── components/
│   └── lib/
├── database.sql
├── .env.local
├── package.json
└── tailwind.config.js
```

---

## 🚀 Cara Menjalankan Project

Pastikan kamu sudah **clone atau download** project ini dulu.

```bash
git clone https://github.com/alinurd/company-profile.git
```

Lalu masuk ke folder project:

```bash
cd company-profile
```

---

### 1️⃣ Install Dependency

```bash
npm install
```

Tunggu sampai proses install selesai.

---

### 2️⃣ Setup Database

Buat database baru di MySQL:

```sql
CREATE DATABASE company_profile;
```

Lalu import file `database.sql`:

```bash
mysql -u root -p < database.sql
```

Atau bisa juga lewat MySQL Workbench / Adminer (import manual).

---

### 3️⃣ Atur File `.env.local`

copy .env.example menjadi `.env.local` lalu sesuaikan configurasinya:
```bash
cp .env.example .env.local
```

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password_kamu
DB_NAME=company_profile
DB_PORT=3306
NODE_ENV=development
```

Sesuaikan dengan konfigurasi MySQL kamu.

---

### 4️⃣ Jalankan Server

```bash
npm run dev
```

 buka di browser:

```
http://localhost:3000
```


## 🌍 Daftar Halaman

### Halaman Publik

* `/` → Home
* `/about` → Tentang Perusahaan
* `/services` → Layanan
* `/blog` → Daftar Artikel
* `/blog/[slug]` → Detail Artikel
* `/contact` → Kontak

### Halaman Admin

* `/admin/blog` → Kelola artikel

---

## 🔌 API Endpoint

Ambil semua artikel:

```
GET /api/blog
```

Tambah artikel:

```
POST /api/blog
```

Update artikel:

```
PUT /api/blog/{id}
```

Hapus artikel:

```
DELETE /api/blog/{id}
```

Ambil kategori:

```
GET /api/categories
```

---

## 🗄️ Struktur Database

### Tabel `categories`

Berisi daftar kategori blog.

### Tabel `posts`

Berisi artikel blog.
Setiap artikel wajib punya kategori.

---

## ⚠️ Catatan

Project ini masih versi sederhana:

* Sistem login & autentikasi admin masih dummy (belum terhubung ke database)
* Validasi masih dasar

Kalau mau dipakai untuk production, sebaiknya tambahkan:

* Login & autentikasi yang proper
* Validasi backend
* HTTPS
* Keamanan tambahan
* dan tambahkan feature lainnya

---

## 🛠 Teknologi yang Dipakai

* Next.js
* React
* MySQL
* Tailwind CSS

---

## 📌 Penutup

Template ini cocok untuk:

* Website company profile
* Website agency
* Website startup
* Website dengan blog

---

## 👨‍💻 Developer

**Ali Nurdin**
🌐 Website: [https://aalinurdin.my.id/](https://aalinurdin.my.id/)
📧 Email: [alidevs1405@gmail.com](mailto:alidevs1405@gmail.com)

---
