
const observerOptions = {
    threshold: 0.2
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);
document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
window.addEventListener('scroll', () => {
    const images = document.querySelectorAll('.image-wrapper img');
    let value = window.scrollY;
    images.forEach(img => {
        img.style.top = value * 0.05 + 'px';
    });
});
