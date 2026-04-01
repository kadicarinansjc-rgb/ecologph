// ========================================
//  EcoLog PH — Blog Script
// ========================================

// ---- Mobile Menu Toggle ----
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu on link click
document.querySelectorAll('.nav-link, .tnav-chip').forEach(link => {
    link.addEventListener('click', () => {
        navLinks?.classList.remove('active');
    });
});

// ---- Scroll To Top ----
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
        scrollTopBtn?.classList.add('visible');
    } else {
        scrollTopBtn?.classList.remove('visible');
    }
}, { passive: true });

scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Smooth Scroll for All Anchor Links ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        e.preventDefault();
        const targetId = href.substring(1);
        if (targetId === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        const target = document.getElementById(targetId);
        if (target) {
            const offset = 120;
            const pos = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: pos, behavior: 'smooth' });
        }
    });
});

// ---- Active Nav Highlight on Scroll ----
const sections = document.querySelectorAll('[id]');
const tnavChips = document.querySelectorAll('.tnav-chip');

window.addEventListener('scroll', () => {
    const scrollPos = window.pageYOffset + 160;
    sections.forEach(sec => {
        const top    = sec.offsetTop;
        const height = sec.clientHeight;
        if (scrollPos >= top && scrollPos < top + height) {
            const id = sec.getAttribute('id');
            tnavChips.forEach(chip => {
                const target = chip.getAttribute('href')?.substring(1);
                if (target === id) {
                    chip.style.background    = 'var(--green-main)';
                    chip.style.color         = 'white';
                    chip.style.borderColor   = 'var(--green-main)';
                } else {
                    chip.style.background    = '';
                    chip.style.color         = '';
                    chip.style.borderColor   = '';
                }
            });
        }
    });
}, { passive: true });

// ---- Intersection Observer: Fade-in for post cards ----
// CSS handles initial animation; observer adds scroll-triggered class for cards below fold
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.post-card').forEach((card, i) => {
    // Cards that start off-screen should only animate when scrolled into view
    if (card.getBoundingClientRect().top > window.innerHeight) {
        card.style.animationPlayState = 'paused';
        observer.observe(card);
    }
});

// ---- Sticky topics-nav: show/hide based on scroll position ----
const topicsNav = document.querySelector('.topics-nav');
const topicsSection = document.getElementById('topics');

if (topicsNav && topicsSection) {
    window.addEventListener('scroll', () => {
        const topicsTop = topicsSection.offsetTop;
        if (window.pageYOffset >= topicsTop - 200) {
            topicsNav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.07)';
        } else {
            topicsNav.style.boxShadow = 'none';
        }
    }, { passive: true });
}

// ---- Nav scroll shadow ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    if (nav) {
        if (window.pageYOffset > 20) {
            nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
        } else {
            nav.style.boxShadow = '0 1px 12px rgba(0,0,0,0.04)';
        }
    }
}, { passive: true });

console.log('🌿 EcoLog PH — 10 Topics. One Planet. Let\'s protect it. #EcoLogPH');