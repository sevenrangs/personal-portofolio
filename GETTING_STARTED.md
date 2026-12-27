# 🚀 GETTING STARTED - Quick Start Guide

**Panduan cepat untuk mulai menggunakan Portfolio Website ini dalam 5 menit!**

---

## ⚡ 5 Menit Setup

### Step 1: Buka File (30 detik)
```bash
# Buka folder fadhilPortofolio di VS Code atau text editor favorit Anda
# Double-click index.html atau
# Klik kanan → Open with → Browser
```

### Step 2: Lihat Website Berjalan (10 detik)
Website sudah langsung berjalan! Selamat 🎉

### Step 3: Ubah Nama (30 detik)
**File: `index.html`**

Cari baris ini (sekitar baris 45):
```html
<h1 class="hero-name">Fadhil</h1>
```

Ubah menjadi nama Anda:
```html
<h1 class="hero-name">NAMA ANDA</h1>
```

### Step 4: Update Contact Links (2 menit)
**File: `index.html`** (Scroll ke bagian Contact)

Ganti email, LinkedIn, GitHub, Instagram Anda:
```html
<a href="mailto:email@anda.com" class="contact-card">
    <p class="contact-detail">email@anda.com</p>
</a>
```

### Step 5: Ganti Foto Avatar (1 menit)
**File: `index.html`** (Cari avatar-placeholder)

```html
<img src="LETAKKAN_LINK_FOTO_ANDA_DI_SINI" alt="Avatar">
```

Contoh:
```html
<!-- Opsi 1: Upload foto ke subfolder -->
<img src="img/profil.jpg" alt="Avatar">

<!-- Opsi 2: Gunakan link online -->
<img src="https://i.pravatar.cc/280?img=1" alt="Avatar">
```

---

## 🎨 Perubahan Populer

### ✏️ Ubah Warna Tema

**File: `style.css` (Cari `:root {`)**

```css
:root {
    --accent-yellow: #FFD700;   /* Ubah warna ini */
    --accent-blue: #1E90FF;     /* Atau ini */
    --accent-red: #FF1493;      /* Atau ini */
}
```

**Contoh kombinasi warna alternative:**

**Purple Theme:**
```css
--accent-yellow: #9D4EDD;
--accent-blue: #7209B7;
--accent-red: #B5179E;
```

**Green Theme:**
```css
--accent-yellow: #52B788;
--accent-blue: #2D6A4F;
--accent-red: #95D5B2;
```

**Orange Theme:**
```css
--accent-yellow: #FF9F43;
--accent-blue: #FF6348;
--accent-red: #FD7E14;
```

### 📝 Ubah Skill

Buka `index.html`, cari "Skill & Expertise" section.

**Tambah skill baru:**
```html
<div class="skill-card">
    <div class="skill-icon">🔥</div>  <!-- Ubah emoji -->
    <h3 class="skill-name">React</h3>  <!-- Nama skill -->
    <p class="skill-level">Intermediate</p>
</div>
```

**Hapus skill:** Hapus block `<div class="skill-card">` nya saja.

### 🎬 Ubah Kecepatan Typing

**File: `script.js`** (Cari `const speed`)

```javascript
const speed = 50;  // Semakin kecil = semakin cepat
```

- Cepat: `const speed = 30;`
- Normal: `const speed = 50;`
- Lambat: `const speed = 80;`

### 🌙 Toggle Dark Mode

Fitur dark mode sudah aktif! Cukup klik tombol 🌙/☀️ di navbar.

---

## 📂 File Structure Explained

```
📁 fadhilPortofolio/
├── 📄 index.html      ← Buka file ini di browser
├── 🎨 style.css       ← Ubah warna, font, layout di sini
├── ⚙️ script.js        ← Fitur interaktif ada di sini
├── 📖 README.md       ← Dokumentasi lengkap
└── 📋 GETTING_STARTED.md  ← File ini
```

**Di mana edit apa:**
- **Konten** (nama, deskripsi, projects) → `index.html`
- **Warna, font, spacing** → `style.css`
- **Animasi, dark mode, interaksi** → `script.js`

---

## 💡 Most Asked Questions

### Q: Bagaimana cara menambah project baru?
**A:** Buka `index.html`, cari section "Projects", copy-paste block project card, dan ubah kontennya.

### Q: Bagaimana cara mengganti background warna?
**A:** Edit di `style.css`:
```css
body {
    background-color: var(--primary-bg);  /* Light mode */
}

body.dark-mode {
    --primary-bg: var(--dark-bg);  /* Dark mode */
}
```

### Q: Dark mode tidak tersimpan?
**A:** Website menggunakan localStorage. Pastikan:
1. Browser support localStorage (semua modern browser support)
2. Private/Incognito mode dimatikan (localStorage tidak bekerja di mode ini)

### Q: Bagaimana cara deploy ke internet?
**A:** Gunakan salah satu dari:
- **Vercel** (free, mudah): https://vercel.com
- **Netlify** (free, mudah): https://netlify.com
- **GitHub Pages** (free): https://pages.github.com
- **Shared Hosting** (berbayar): Hostinger, Niagahoster, dll

### Q: Bisa pakai gambar sendiri di Projects?
**A:** Ya! Buka `index.html`, section Projects, ganti:
```html
<img src="data:image/svg+xml,..." alt="Project">
```
Menjadi:
```html
<img src="path/ke/gambar/anda.jpg" alt="Project">
```

---

## 🔧 Common Customizations

### 1️⃣ Mengganti Logo Nama

**File: `index.html` (Navbar)**
```html
<div class="logo">
    <a href="#hero">FADHIL</a>  <!-- Ubah ke nama Anda -->
</div>
```

### 2️⃣ Menambah Social Media Baru

**File: `index.html` (Contact Section)**
```html
<a href="https://twitter.com/username" target="_blank" class="contact-card">
    <span class="contact-icon">𝕏</span>
    <span class="contact-text">Twitter/X</span>
    <p class="contact-detail">@username</p>
</a>
```

### 3️⃣ Mengubah Border Ketebalan

**File: `style.css`**
```css
:root {
    --border-width: 4px;  /* Ubah ke 3px, 5px, 6px, dll */
}
```

### 4️⃣ Mengubah Shadow Effect

**File: `style.css`**
```css
:root {
    --shadow-offset-x: 6px;   /* Ubah ke 8px, 10px, dll */
    --shadow-offset-y: 6px;   /* Ubah ke 8px, 10px, dll */
}
```

### 5️⃣ Mengganti Emoji Skills

Buka `index.html`, section Skills. Ganti emoji dengan yang lain:
```html
<div class="skill-icon">⚡</div>  <!-- Ganti emoji ini -->
```

**Sumber emoji:** https://emojipedia.org

---

## 🚨 Debugging Tips

### Issue: Website tidak muncul warna
**Solusi:**
1. Refresh page: `Ctrl+F5` (Windows) atau `Cmd+Shift+R` (Mac)
2. Buka DevTools: `F12`
3. Lihat Console tab untuk error

### Issue: Menu hamburger tidak berfungsi
**Solusi:**
1. Cek bahwa browser window size < 767px
2. Buka Console (F12) lihat error
3. Pastikan `script.js` terhubung: Cek ke HTML
```html
<script src="script.js"></script>
```

### Issue: Dark mode tidak bekerja
**Solusi:**
1. Pastikan localStorage aktif
2. Jangan gunakan Private/Incognito mode
3. Cek Console untuk error

---

## ✅ Checklist Sebelum Upload

Sebelum upload ke internet, pastikan:

- [ ] Nama dan foto profil sudah benar
- [ ] About section sudah diisi
- [ ] Skills sudah diupdate
- [ ] Projects sudah ditambahkan
- [ ] Contact links (email, LinkedIn, GitHub) sudah benar
- [ ] CV link sudah bekerja
- [ ] Test di mobile (F12 → Toggle Device Toolbar)
- [ ] Dark mode sudah dicek
- [ ] Semua link eksternal bekerja
- [ ] Tidak ada placeholder text yang tertinggal

---

## 🎯 Next: Lanjutkan ke Dokumentasi Lengkap

Jika sudah selesai dengan quick start ini, baca **README.md** untuk:
- Customization guide yang lebih detail
- Advanced tips & tricks
- Browser compatibility
- Troubleshooting lebih lanjut

---

## 📞 Need Help?

1. **Lihat README.md** - Dokumentasi lengkap
2. **Search di web** - Gunakan search engine
3. **MDN Web Docs** - https://developer.mozilla.org
4. **Stack Overflow** - https://stackoverflow.com

---

**Selamat! Website portfolio Anda siap digunakan! 🎉**

Mulai dari sini:
1. Ubah nama Anda
2. Update contact links
3. Tambahkan projects
4. Share ke orang-orang! 🚀
