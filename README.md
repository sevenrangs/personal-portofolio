# 🎨 Portfolio Website - Neubrutalism Design

Website portfolio personal dengan desain **Neubrutalism** yang modern, fresh, dan Gen Z friendly. Dibuat dengan **HTML**, **CSS**, dan **JavaScript** murni (tanpa framework).

---

## 📋 Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Struktur File](#struktur-file)
- [Cara Menggunakan](#cara-menggunakan)
- [Customization Guide](#customization-guide)
- [Tips & Trik](#tips--trik)
- [Browser Support](#browser-support)

---

## ✨ Fitur Utama

### 🌙 Dark/Light Mode Toggle
- Switch antara tema terang dan gelap dengan mudah
- Preferensi disimpan di localStorage (ingat pilihan user)
- Smooth transition antar tema

### 📱 Responsive Design
- Fully responsive untuk desktop, tablet, dan mobile
- Hamburger menu otomatis muncul di mobile
- Mobile-first approach dengan media queries

### ⌨️ Hamburger Menu (Mobile)
- Menu navigasi yang elegant untuk mobile
- Animasi hamburger icon yang smooth
- Auto-close ketika link diklik

### ✍️ Typing Effect
- Efek mengetik pada tagline hero section
- Memberikan kesan animasi yang interaktif
- Fully customizable speed dan text

### 🎬 Scroll Reveal Animation
- Elemen muncul dengan animasi smooth saat di-scroll
- Intersection Observer API untuk performa optimal
- Tidak membuat page lag

### 🎯 Smooth Scrolling
- Navigasi yang smooth ke setiap section
- Highlight link navbar yang sedang aktif
- Responsive terhadap viewport

### 🎨 Neubrutalism Design
- Border tebal hitam (3px-5px)
- Shadow tebal dengan offset
- Kombinasi warna: putih, hitam, kuning, biru, merah
- Typography bold dan modern

---

## 📁 Struktur File

```
fadhilPortofolio/
├── index.html          # File HTML utama
├── style.css           # File CSS (styling Neubrutalism)
├── script.js           # File JavaScript (interaktif)
└── README.md           # Dokumentasi ini
```

### Struktur HTML Sections:
1. **Navbar** - Navigasi & Dark Mode Toggle
2. **Hero Section** - Intro, nama, role, CTA buttons, avatar
3. **About Section** - Deskripsi, pendidikan, minat
4. **Skills Section** - Skill cards dengan hover effect
5. **Projects Section** - Portfolio project cards
6. **Experience Section** - Organisasi, internship, freelance
7. **Contact Section** - Email, LinkedIn, GitHub, Instagram
8. **Footer** - Copyright & social links

---

## 🚀 Cara Menggunakan

### 1. Setup Awal
- Buka folder `fadhilPortofolio` di text editor (VS Code, Sublime, dsb)
- Tidak ada instalasi atau build process yang dibutuhkan
- Langsung buka `index.html` di browser

### 2. Menjalankan Website
**Opsi 1: Direct Open**
```bash
# Buka file index.html dengan double-click
# atau klik kanan → Open with Browser
```

**Opsi 2: Live Server (Recommended)**
```bash
# Jika menggunakan VS Code, install extension "Live Server"
# Klik kanan pada index.html → Open with Live Server
```

**Opsi 3: Terminal**
```bash
# Jika punya Python
python -m http.server 8000
# Buka: http://localhost:8000

# Atau jika punya Node.js + http-server
npx http-server
```

---

## 🎨 Customization Guide

### 1. **Ubah Nama & Profil**

**File: `index.html`**

```html
<!-- Line 45-46: Ganti nama -->
<p class="hero-greeting">Halo, saya adalah</p>
<h1 class="hero-name">NAMA ANDA DI SINI</h1>

<!-- Line 47: Ganti role -->
<h2 class="hero-role">Role/Jurusan Anda</h2>

<!-- Line 52: Ganti tagline -->
<span class="typing-text">Your custom tagline here</span>
```

### 2. **Ganti Avatar/Foto Profil**

**File: `index.html` (Line ~164)**

```html
<!-- Ganti src dengan path ke foto Anda -->
<img src="path/ke/foto/anda.jpg" alt="Avatar">

<!-- Atau gunakan placeholder online -->
<img src="https://via.placeholder.com/280?text=Avatar" alt="Avatar">
```

### 3. **Update Warna (Theme Customization)**

**File: `style.css` (Line 4-30)**

```css
:root {
    /* Ubah warna ini sesuai keinginan */
    --accent-yellow: #FFD700;   /* Kuning */
    --accent-blue: #1E90FF;     /* Biru */
    --accent-red: #FF1493;      /* Merah */
    --accent-dark-blue: #4169E1; /* Biru tua */
    
    /* Contoh: Ubah menjadi ungu */
    --accent-yellow: #9D4EDD;
    --accent-blue: #7209B7;
    --accent-red: #B5179E;
}
```

### 4. **Edit About Section**

**File: `index.html` (Line ~200-240)**

```html
<!-- Ganti deskripsi -->
<p class="about-description">
    Deskripsi Anda di sini...
</p>

<!-- Update minat -->
<li>Minat Anda 1</li>
<li>Minat Anda 2</li>
<li>Minat Anda 3</li>
```

### 5. **Update Skills**

**File: `index.html` (Line ~260-310)**

```html
<!-- Tambah/ubah skill card -->
<div class="skill-card">
    <div class="skill-icon">📝</div>  <!-- Ubah emoji -->
    <h3 class="skill-name">Skill Name</h3>  <!-- Ubah nama skill -->
    <p class="skill-level">Level</p>  <!-- Ubah level -->
</div>
```

### 6. **Tambah/Edit Projects**

**File: `index.html` (Line ~340-400)**

```html
<!-- Template project card -->
<div class="project-card">
    <div class="project-image">
        <img src="path/ke/image.jpg" alt="Project">
    </div>
    <div class="project-content">
        <h3 class="project-title">Nama Project</h3>
        <p class="project-description">Deskripsi project...</p>
        <div class="project-tech">
            <span class="tech-badge">Tech 1</span>
            <span class="tech-badge">Tech 2</span>
        </div>
        <div class="project-links">
            <a href="https://github.com" class="project-link">GitHub</a>
            <a href="https://demo.com" class="project-link">Demo</a>
        </div>
    </div>
</div>
```

### 7. **Update Experience**

**File: `index.html` (Line ~420-470)**

```html
<div class="experience-card">
    <div class="experience-icon">🏆</div>  <!-- Ubah emoji -->
    <h3 class="experience-title">Title</h3>
    <p class="experience-subtitle">Subtitle</p>
    <p class="experience-description">Deskripsi pengalaman...</p>
    <p class="experience-date">2024</p>
</div>
```

### 8. **Update Contact Links**

**File: `index.html` (Line ~490-530)**

```html
<!-- Email -->
<a href="mailto:email@anda.com" class="contact-card">
    <span class="contact-icon">📧</span>
    <span class="contact-text">Email</span>
    <p class="contact-detail">email@anda.com</p>
</a>

<!-- LinkedIn -->
<a href="https://linkedin.com/in/username" target="_blank" class="contact-card">
    <span class="contact-icon">💼</span>
    <span class="contact-text">LinkedIn</span>
    <p class="contact-detail">linkedin.com/in/username</p>
</a>
```

### 9. **Edit Footer**

**File: `index.html` (Line ~550-580)**

```html
<!-- Ubah nama dan info -->
<h3>Nama Anda</h3>
<p>Role/Deskripsi Anda</p>

<!-- Update social links -->
<a href="https://linkedin.com" target="_blank">LinkedIn</a>
<a href="https://github.com" target="_blank">GitHub</a>
<a href="https://instagram.com" target="_blank">Instagram</a>

<!-- Update copyright -->
<p>&copy; 2024 Nama Anda. All rights reserved.</p>
```

### 10. **Ubah Kecepatan Typing Effect**

**File: `script.js` (Line ~97)**

```javascript
const speed = 50;  // Milliseconds per character
// Ubah 50 menjadi angka yang lebih kecil = lebih cepat
// Ubah menjadi angka yang lebih besar = lebih lambat
// Contoh: const speed = 30; (lebih cepat)
```

---

## 📝 Tips & Trik

### 1. **Menambah Elemen Baru**
Saat menambah elemen baru yang ingin memiliki scroll reveal animation, tambahkan class `reveal`:

```html
<div class="reveal">
    <!-- Elemen yang akan di-animate -->
</div>
```

Kemudian tambahkan ke selector di `script.js` (line ~131):
```javascript
...document.querySelectorAll('.elemen-baru-anda')
```

### 2. **Custom Cursor**
Jika ingin menggunakan custom cursor, uncomment fungsi `initCustomCursor()` di `script.js` (line ~171).

### 3. **Mengubah Border Width**
Jika ingin border yang lebih tebal/tipis, ubah di `style.css`:
```css
:root {
    --border-width: 4px; /* Ubah ke 3px, 5px, dsb */
}
```

### 4. **Mengubah Shadow Effect**
```css
:root {
    --shadow-offset-x: 6px;  /* Horizontal offset */
    --shadow-offset-y: 6px;  /* Vertical offset */
}
```

### 5. **Mengubah Spacing/Padding**
Semua spacing sudah tersentralisasi di CSS variables:
```css
:root {
    --spacing-xs: 8px;
    --spacing-sm: 16px;
    --spacing-md: 24px;
    --spacing-lg: 32px;
    --spacing-xl: 48px;
    --spacing-xxl: 64px;
}
```

### 6. **Mengubah Font**
```css
:root {
    --font-main: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif;
    /* Ganti dengan font pilihan Anda */
}
```

Atau import dari Google Fonts di `<head>` bagian `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700;900&display=swap" rel="stylesheet">
```

### 7. **Download CV Button**
Ganti link di `index.html` untuk Download CV:
```html
<a href="path/ke/cv/anda.pdf" class="btn btn-secondary" download>Download CV</a>
```

### 8. **Menambah Social Media**
Tambahkan contact card baru di contact section atau footer:
```html
<a href="https://twitter.com/username" target="_blank" class="contact-card">
    <span class="contact-icon">𝕏</span>
    <span class="contact-text">Twitter</span>
    <p class="contact-detail">@username</p>
</a>
```

---

## 🔍 Browser Support

Website ini kompatibel dengan:

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | Latest | ✅ Full |
| Firefox | Latest | ✅ Full |
| Safari | Latest | ✅ Full |
| Edge | Latest | ✅ Full |
| Opera | Latest | ✅ Full |
| IE 11 | - | ❌ Limited |

**Note:** Untuk IE 11, beberapa fitur seperti Intersection Observer mungkin tidak berfungsi sempurna.

---

## 🛠️ Troubleshooting

### 1. **Dark Mode tidak menyimpan preferensi**
- Periksa apakah localStorage diaktifkan di browser
- Cek console (F12 → Console) untuk error

### 2. **Typing effect tidak jalan**
- Pastikan element dengan class `typing-text` ada di HTML
- Cek console untuk error

### 3. **Scroll reveal animation tidak muncul**
- Scroll reveal hanya bekerja saat element masuk viewport
- Coba tambah class `reveal` pada element

### 4. **Hamburger menu tidak menutup**
- Cek apakah ada error di console
- Pastikan JavaScript file terhubung dengan baik

### 5. **Styling tidak diterapkan**
- Refresh page (Ctrl+F5 atau Cmd+Shift+R)
- Clear browser cache
- Pastikan file CSS terhubung: `<link rel="stylesheet" href="style.css">`

---

## 📚 Referensi & Resources

### Design Inspiration
- Neubrutalism: https://en.wikipedia.org/wiki/Brutalism
- Design Trends 2024: https://www.webdesign.org

### Tools Rekomendasi
- **Color Palette**: Coolors.co, Adobe Color
- **Font Pairing**: Google Fonts, Fontjoy
- **Icon**: Emojipedia, Font Awesome, Icon Icons
- **Image Placeholder**: Placeholder.com, Unsplash

### Learning Resources
- MDN Web Docs: https://developer.mozilla.org
- CSS-Tricks: https://css-tricks.com
- JavaScript.info: https://javascript.info

---

## 📄 License

Bebas digunakan untuk keperluan personal maupun komersial.

---

## 💡 Tips Maintenance

1. **Backup Regular** - Simpan backup file secara berkala
2. **Test Responsiveness** - Test di berbagai device/screen size
3. **Update Links** - Pastikan semua external links aktif dan valid
4. **Optimize Images** - Compress image untuk performa lebih baik
5. **Mobile First** - Test selalu di mobile terlebih dahulu

---

## 🎯 Next Steps (Optional Enhancement)

Berikut beberapa enhancement yang bisa ditambahkan di masa depan:

- [ ] Contact form dengan email notification
- [ ] Blog section
- [ ] Animation library (AOS, Gsap)
- [ ] PWA (Progressive Web App)
- [ ] SEO optimization
- [ ] Analytics integration
- [ ] Performance optimization (image lazy loading, etc)
- [ ] CMS integration

---

**Dibuat dengan ❤️ untuk D4 Smart City Information Systems Students**

*Happy coding! Jika ada pertanyaan, silakan cek documentation atau search di web.* 🚀
