// Navbar toggle for mobile
document.querySelector('.menu-btn').addEventListener('click', () => {
    document.querySelector('.menu').classList.toggle('active');
});

// Smooth scroll for nav links
document.querySelectorAll('.menu-btn[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});

// Typing animation (optional)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}
window.addEventListener('load', () => {
    const h3 = document.querySelector('.home h3');
    typeWriter(h3, 'Computer Science Student | Web & ML Dev');
});

// Sticky navbar
window.addEventListener('scroll', () => {
    document.querySelector('.navbar').classList.toggle('sticky', window.scrollY > 20);
});
