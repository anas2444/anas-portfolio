// always open at the top, not where the browser left off last time (a link with #section still jumps there)
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

// fade sections in as they scroll into view
const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
        if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// only play clips that are on screen, saves battery on phones
const vio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
        if (e.isIntersecting) e.target.play().catch(() => {});
        else e.target.pause();
    });
}, { threshold: 0.25 });

document.querySelectorAll('video[data-loop]').forEach((v) => vio.observe(v));
