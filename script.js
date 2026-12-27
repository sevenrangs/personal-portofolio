/* ============================================
   PORTFOLIO JAVASCRIPT
   Fitur: Dark/Light Mode, Hamburger Menu, 
   Scroll Reveal, Typing Effect, Smooth Scroll
   ============================================ */

// ============================================
// 1. DARK/LIGHT MODE TOGGLE
// ============================================

/**
 * Inisialisasi tema berdasarkan preferensi yang disimpan
 * Cek localStorage untuk tema yang dipilih sebelumnya
 */
function initTheme() {
    // Ambil tema dari localStorage, default ke light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
}

/**
 * Toggle antara dark dan light mode
 */
function toggleTheme() {
    const body = document.body;
    const isDarkMode = body.classList.toggle('dark-mode');
    
    // Simpan preferensi ke localStorage
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
}

// Event listener untuk tombol theme toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

// ============================================
// 2. HAMBURGER MENU TOGGLE
// ============================================

/**
 * Toggle hamburger menu untuk mobile
 */
function toggleMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    }
}

/**
 * Tutup menu ketika link diklik
 */
function closeMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
}

// Event listener untuk hamburger menu
const menuToggle = document.getElementById('menuToggle');
if (menuToggle) {
    menuToggle.addEventListener('click', toggleMenu);
}

// Tutup menu ketika ada link yang diklik
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// ============================================
// 3. TYPING TEXT EFFECT
// ============================================

/**
 * Efek typing pada hero tagline
 * Untuk memberikan animasi text yang menarik
 */
function initTypingEffect() {
    const typingElement = document.querySelector('.typing-text');
    
    if (!typingElement) return;
    
    const fullText = typingElement.textContent;
    const speed = 50; // Milliseconds per character
    
    let index = 0;
    
    // Kosongkan text terlebih dahulu
    typingElement.textContent = '';
    
    /**
     * Fungsi untuk mengetik karakter satu per satu
     */
    function type() {
        if (index < fullText.length) {
            typingElement.textContent += fullText.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    // Tunggu sebentar sebelum memulai typing
    setTimeout(type, 500);
}

// ============================================
// 4. SCROLL REVEAL ANIMATION
// ============================================

/**
 * Observer untuk mendeteksi kapan elemen masuk viewport
 * dan trigger animasi reveal
 */
const observerOptions = {
    threshold: 0.1, // Trigger ketika 10% elemen terlihat
    rootMargin: '0px 0px -100px 0px' // Trigger 100px sebelum elemen terlihat
};

/**
 * Callback untuk intersection observer
 * Menambahkan class 'active' ketika elemen terlihat
 */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Tambahkan class active untuk animasi
            entry.target.classList.add('active');
            
            // Optional: stop observing setelah animasi dimulai
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

/**
 * Inisialisasi scroll reveal untuk elemen-elemen
 */
function initScrollReveal() {
    // Tambahkan class 'reveal' ke elemen-elemen yang ingin di-animate
    const revealElements = [
        ...document.querySelectorAll('.about-description'),
        ...document.querySelectorAll('.about-item'),
        ...document.querySelectorAll('.skill-card'),
        ...document.querySelectorAll('.project-card'),
        ...document.querySelectorAll('.experience-card'),
        ...document.querySelectorAll('.contact-card')
    ];
    
    revealElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// ============================================
// 5. SMOOTH SCROLL (Enhancement)
// ============================================

/**
 * Smooth scroll sudah diatur di CSS dengan scroll-behavior: smooth
 * Tapi kita bisa tambahkan smooth scroll manual untuk browser yang tidak support
 */
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Override default link behavior untuk smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            smoothScroll(href);
        }
    });
});

// ============================================
// 6. ACTIVE NAVBAR LINK INDICATOR
// ============================================

/**
 * Update navbar link yang aktif berdasarkan scroll position
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.style.borderBottomColor = 'transparent';
            
            if (link.getAttribute('href') === `#${current}`) {
                link.style.borderBottomColor = 'var(--accent-blue)';
            }
        });
    });
}

// ============================================
// 7. CUSTOM CURSOR (Optional)
// ============================================

/**
 * Implementasi custom cursor untuk efek yang lebih menarik
 * Uncomment jika ingin menggunakan custom cursor
 */
// function initCustomCursor() {
//     const cursor = document.createElement('div');
//     const cursorDot = document.createElement('div');
//     
//     cursor.className = 'custom-cursor';
//     cursorDot.className = 'custom-cursor-dot';
//     
//     document.body.appendChild(cursor);
//     document.body.appendChild(cursorDot);
//     
//     document.addEventListener('mousemove', (e) => {
//         cursor.style.left = e.clientX + 'px';
//         cursor.style.top = e.clientY + 'px';
//         cursorDot.style.left = (e.clientX - 4) + 'px';
//         cursorDot.style.top = (e.clientY - 4) + 'px';
//     });
//     
//     // Hover effect pada clickable elements
//     const clickableElements = document.querySelectorAll('a, button, .btn');
//     clickableElements.forEach(el => {
//         el.addEventListener('mouseenter', () => {
//             cursor.style.transform = 'scale(1.5)';
//         });
//         el.addEventListener('mouseleave', () => {
//             cursor.style.transform = 'scale(1)';
//         });
//     });
// }

// ============================================
// 8. FORM VALIDATION (Optional untuk future use)
// ============================================

/**
 * Validasi form jika ada form di website
 * Uncomment dan ubah sesuai kebutuhan
 */
// function initFormValidation() {
//     const forms = document.querySelectorAll('form');
//     
//     forms.forEach(form => {
//         form.addEventListener('submit', (e) => {
//             e.preventDefault();
//             
//             const inputs = form.querySelectorAll('input[required], textarea[required]');
//             let isValid = true;
//             
//             inputs.forEach(input => {
//                 if (!input.value.trim()) {
//                     isValid = false;
//                     input.style.borderColor = 'red';
//                 } else {
//                     input.style.borderColor = '';
//                 }
//             });
//             
//             if (isValid) {
//                 // Submit form atau handle data
//                 console.log('Form is valid!');
//             }
//         });
//     });
// }

// ============================================
// 9. PAGE LOAD ANIMATIONS
// ============================================

/**
 * Animasi ketika page selesai loading
 */
function initPageLoadAnimation() {
    // Tambahkan animasi fade-in untuk hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.animation = 'fadeIn 0.8s ease-in-out';
    }
}

// ============================================
// 10. INITIALIZATION
// ============================================

/**
 * Jalankan semua fungsi initialization ketika DOM sudah siap
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Portfolio website loaded!');
    
    // Inisialisasi semua fitur
    initTheme();
    initTypingEffect();
    initScrollReveal();
    updateActiveNavLink();
    initPageLoadAnimation();
    
    // Optional (uncomment jika ingin menggunakan)
    // initCustomCursor();
    // initFormValidation();
});

// ============================================
// 11. UTILITY FUNCTIONS
// ============================================

/**
 * Fungsi untuk debug atau keperluan lainnya
 */

/**
 * Log informasi browser
 */
function logBrowserInfo() {
    console.log(`
        Browser Information:
        - User Agent: ${navigator.userAgent}
        - Language: ${navigator.language}
        - Cookies Enabled: ${navigator.cookieEnabled}
        - Online: ${navigator.onLine}
    `);
}

/**
 * Tampilkan atau sembunyikan elemen
 */
function toggleElement(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.style.display = element.style.display === 'none' ? 'block' : 'none';
    }
}

/**
 * Tambahkan class ke elemen
 */
function addClass(selector, className) {
    const element = document.querySelector(selector);
    if (element) {
        element.classList.add(className);
    }
}

/**
 * Hapus class dari elemen
 */
function removeClass(selector, className) {
    const element = document.querySelector(selector);
    if (element) {
        element.classList.remove(className);
    }
}

// ============================================
// 12. FADE IN ANIMATION (CSS)
// ============================================

/**
 * CSS animation untuk fade in effect
 * Disimpan di sini untuk dokumentasi
 * 
 * @keyframes fadeIn {
 *     from {
 *         opacity: 0;
 *         transform: translateY(20px);
 *     }
 *     to {
 *         opacity: 1;
 *         transform: translateY(0);
 *     }
 * }
 */

// ============================================
// 13. EVENT LISTENERS UNTUK FITUR TAMBAHAN
// ============================================

/**
 * Update navbar saat window di-resize
 */
window.addEventListener('resize', () => {
    // Tutup menu jika window di-resize dan menu terbuka
    if (window.innerWidth > 767) {
        closeMenu();
    }
});

/**
 * Deteksi perubahan koneksi internet
 */
window.addEventListener('online', () => {
    console.log('✅ Back online!');
});

window.addEventListener('offline', () => {
    console.log('⚠️ You are offline!');
});

// ============================================
// 14. KEYBOARD SHORTCUTS (Optional)
// ============================================

/**
 * Keyboard shortcuts untuk navigasi
 * Uncomment jika ingin menggunakan
 */
// document.addEventListener('keydown', (e) => {
//     // Ctrl + K untuk toggle theme
//     if (e.ctrlKey && e.key === 'k') {
//         e.preventDefault();
//         toggleTheme();
//     }
//     
//     // Escape untuk close menu
//     if (e.key === 'Escape') {
//         closeMenu();
//     }
// });

console.log('✨ All JavaScript modules initialized successfully!');
