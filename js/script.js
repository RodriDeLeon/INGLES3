// ==============================
// ANIMACIONES SCROLL REVEAL
// ==============================
function revealElements() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const visible = 100;
        if (elementTop < windowHeight - visible) {
            element.classList.add('active');
        }
    });
}
window.addEventListener('scroll', revealElements);
revealElements();

// ==============================
// EFECTO NAVBAR SCROLL
// ==============================
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if(!header) return;
    if(window.scrollY > 50){
        header.style.background = 'rgba(0,0,0,0.95)';
    } else {
        header.style.background = 'rgba(5,8,22,0.9)';
    }
});

// ==============================
// ANIMACION HERO TITLE
// ==============================
const heroTitle = document.querySelector('.hero-content h1');
if(heroTitle){
    heroTitle.animate([
        { transform: 'translateY(-20px)', opacity: 0 },
        { transform: 'translateY(0)', opacity: 1 }
    ], {
        duration: 1500,
        easing: 'ease-out'
    });
}

// ==============================
// MENU RESPONSIVE
// ==============================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
if(menuToggle && navLinks){
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// ==============================
// CERRAR MENU AL DAR CLICK
// ==============================
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if(navLinks) navLinks.classList.remove('active');
    });
});

// ==============================
// FORMULARIO DE CONTACTO
// ==============================
// Nota: Asegúrate de tener el script de EmailJS cargado en tu HTML
if (typeof emailjs !== 'undefined') {
    emailjs.init("ILCBLhZO5Ti1kZBm7");
}

const contactForm = document.getElementById("contactForm");
if(contactForm){
    contactForm.addEventListener("submit", function(e){
        e.preventDefault();
        emailjs.sendForm("service_nfad66f", "template_3g2i8z6", this)
        .then(() => {
            alert("Mensaje enviado correctamente");
            contactForm.reset();
        })
        .catch((error) => {
            alert("Error al enviar el mensaje");
            console.error(error);
        });
    });
}

// ==============================
// PARTICLES SYSTEM
// ==============================
const particlesContainer = document.querySelector('.particles');
function createParticle(){
    if(!particlesContainer) return;
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + 'vw';
    const size = Math.random() * 5 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.animationDuration = Math.random() * 10 + 5 + 's';
    particle.style.opacity = Math.random();
    particlesContainer.appendChild(particle);
    setTimeout(() => { particle.remove(); }, 15000);
}
setInterval(createParticle, 800);

/* =========================================
   SISTEMA DE TRADUCCIÓN (i18n)
========================================= */
let currentLanguage = localStorage.getItem('language') || 'es';

async function loadTranslations(lang) {
    try {
        // La ruta asume que tus archivos json están dentro de la carpeta /locales/
        const response = await fetch(`locales/${lang}.json`);
        
        if (!response.ok) {
            throw new Error(`No se pudo cargar el archivo locales/${lang}.json`);
        }
        
        const translations = await response.json();
        const elementsToTranslate = document.querySelectorAll('[data-i18n]');
        
        elementsToTranslate.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[key]) {
                // Si es un input o textarea, actualizamos placeholder
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translations[key];
                } else {
                    // Si es cualquier otro elemento, actualizamos el contenido HTML
                    element.innerHTML = translations[key];
                }
            }
        });

        if (translations['page_title']) {
            document.title = translations['page_title'];
        }

        document.documentElement.lang = lang;

    } catch (error) {
        console.error('Error en el sistema de traducción:', error);
    }
}

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    loadTranslations(lang);
}

document.addEventListener('DOMContentLoaded', () => {
    loadTranslations(currentLanguage);

    const selector = document.getElementById('language-selector');
    if (selector) {
        selector.value = currentLanguage;
        selector.addEventListener('change', (event) => {
            changeLanguage(event.target.value);
        });
    }
});