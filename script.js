

const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
        document.querySelector('nav').classList.add('scrolled');
    }else{
        document.querySelector('nav').classList.remove('scrolled');
    }
});


