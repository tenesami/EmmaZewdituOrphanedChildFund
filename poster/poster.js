document.addEventListener('DOMContentLoaded', () => {
    const heroImg = document.querySelector('.hero-frame img');
    const heroFb = document.querySelector('.hero-fallback');
    if (heroImg && heroFb) {
        heroImg.addEventListener('error', () => {
            heroImg.style.display = 'none';
            heroFb.style.display = 'block';
        });
        heroImg.addEventListener('load', () => {
            if (heroImg.naturalWidth === 0) {
                heroImg.style.display = 'none';
                heroFb.style.display = 'block';
            }
        });
    }
});

window.addEventListener('load', () => {
    const items = document.querySelectorAll('.top, .title-block, .hero, .pillars, .cta');
    items.forEach((el, i) => {
        el.classList.add('reveal');
        setTimeout(() => el.classList.add('in'), 90 * i + 60);
    });
});

function animateStat() {
    const el = document.querySelector('.hero-caption .stat');
    if (!el) return;
    const target = parseInt(el.textContent, 10) || 0;
    if (!target) return;
    const duration = 1200;
    const start = performance.now();

    function step(t) {
        const p = Math.min(1, (t - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const value = Math.round(eased * target);
        el.textContent = value + (p === 1 ? '+' : '');
        if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = '0';
    requestAnimationFrame(step);
}
window.addEventListener('load', () => setTimeout(animateStat, 400));

const cta = document.getElementById('cta');
if (cta) {
    cta.addEventListener('click', () => {
        cta.classList.remove('pop');
        void cta.offsetWidth;
        cta.classList.add('pop');
        setTimeout(() => cta.classList.remove('pop'), 700);
    });
}