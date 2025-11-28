// ============================================
// MENÚ MÓVIL
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      
      // Cambiar icono del botón
      if (navMenu.classList.contains('active')) {
        menuToggle.innerHTML = '✕';
      } else {
        menuToggle.innerHTML = '☰';
      }
    });

    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = '☰';
      });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(event) {
      if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = '☰';
      }
    });
  }
});

// ============================================
// FORMULARIO DE CONTACTO
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Validación básica
      const nombre = document.getElementById('nombre').value.trim();
      const telefono = document.getElementById('telefono').value.trim();
      const email = document.getElementById('email').value.trim();
      const mensaje = document.getElementById('mensaje').value.trim();
      
      // Validar honeypot (protección anti-spam)
      const honeypot = document.getElementById('website').value;
      if (honeypot) {
        console.log('Spam detectado');
        return;
      }
      
      if (!nombre || !telefono || !email || !mensaje) {
        alert('Por favor, complete todos los campos requeridos.');
        return;
      }
      
      // Validar email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Por favor, ingrese un email válido.');
        return;
      }
      
      // Aquí puedes agregar la lógica para enviar el formulario
      // Por ejemplo, usando fetch para enviar a un endpoint
      console.log('Formulario enviado:', {
        nombre,
        telefono,
        email,
        motivo: document.getElementById('motivo').value,
        mensaje
      });
      
      // Mensaje de éxito
      alert('¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.');
      contactForm.reset();
    });
  }
});

// ============================================
// SCROLL SUAVE
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ============================================
// ANIMACIÓN AL SCROLL
// ============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
  const animatedElements = document.querySelectorAll('.service-card, .team-card, .about-section');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});

// ============================================
// WHATSAPP
// ============================================
function openWhatsApp() {
  const phoneNumber = '8098675874'; // Sin guiones ni paréntesis
  const message = encodeURIComponent('Hola, me gustaría obtener más información sobre sus servicios.');
  window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// ============================================
// LLAMADA DIRECTA
// ============================================
function makeCall() {
  window.location.href = 'tel:+18098675874';
}

