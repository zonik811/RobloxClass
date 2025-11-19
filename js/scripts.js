// ==========================================
// CURRICULUM DATA - 10 DAYS
// ==========================================

const curriculumData = [
    {
        day: 1,
        title: "Introducción al Curso y Herramientas",
        topics: [
            "¿Qué es Blender? Relación con Roblox Studio",
            "Presentación del flujo de trabajo completo",
            "Instalación y exploración inicial de Blender"
        ],
        exercise: "Explora la interfaz de Blender y ubica 3 paneles clave",
        goal: "Comprender el objetivo del curso e instalar las herramientas necesarias"
    },
    {
        day: 2,
        title: "Interfaz y Navegación en Blender",
        topics: [
            "Paneles principales (3D Viewport, Outliner, Properties)",
            "Navegación 3D: orbitar, pan, zoom, selección",
            "Atajos frecuentes para modelar rápido"
        ],
        exercise: "Navega y selecciona objetos desde todos los ángulos",
        goal: "Moverse ágilmente en la interfaz 3D"
    },
    {
        day: 3,
        title: "Modelado Básico en Blender",
        topics: [
            "Crear objetos primitivos (Cubo, Esfera, Cilindro)",
            "Modo objeto vs modo edición",
            "Mover, rotar y escalar (Transformaciones básicas)",
            "Duplicar y borrar objetos"
        ],
        exercise: "Crea una estructura simple (casa, puente o parque de obstáculos)",
        goal: "Agregar, transformar y manipular objetos 3D básicos"
    },
    {
        day: 4,
        title: "Preparación y Optimización para Exportar",
        topics: [
            "Low poly vs high poly: importancia en Roblox",
            "Limpiar la escena y aplicar transformaciones",
            "Evitar materiales/texturas desde Blender",
            "Renombrar objetos y organizar la Outliner"
        ],
        exercise: "Optimiza tu modelo: aplica transformaciones y prepara para exportar",
        goal: "Dejar modelos listos para exportar sin errores comunes"
    },
    {
        day: 5,
        title: "Exportar desde Blender e Importar en Roblox",
        topics: [
            "Exportando .obj y .fbx desde Blender",
            "Uso del Asset Manager en Roblox Studio",
            "Ajustes iniciales: escala, pivote, ubicación"
        ],
        exercise: "Importa tu primer modelo en Roblox Studio y verifica la escala",
        goal: "Pasar efectivamente de Blender a Roblox Studio"
    },
    {
        day: 6,
        title: "Colores, Texturas y Personalización",
        topics: [
            "Panel Properties para personalizar modelos importados",
            "Cambiar color, material visual y transparencia",
            "Agregar imágenes como texturas",
            "Buenas prácticas para optimizar juegos"
        ],
        exercise: "Personaliza tu modelo con dos materiales y una textura",
        goal: "Modificar apariencia y texturas en Roblox Studio"
    },
    {
        day: 7,
        title: "Propiedades Avanzadas y Física",
        topics: [
            "Propiedades físicas: Anchored, CanCollide",
            "Configuración avanzada: reflectancia, densidad",
            "Pruebas de física: caída, empuje, interacción"
        ],
        exercise: "Ajusta Anchored y CanCollide y analiza cambios en la simulación",
        goal: "Configurar física de modelos para entornos de Roblox"
    },
    {
        day: 8,
        title: "Scripting Básico en Roblox (Lua)",
        topics: [
            "Introducción a Lua y scripts en Roblox",
            "Variables, condicionales, funciones",
            "Eventos básicos: Touched, Click",
            "Conectar scripts con modelos importados"
        ],
        exercise: "Script que cambia el color de una parte al tocarla",
        goal: "Escribir scripts Lua sencillos y vincularlos a modelos"
    },
    {
        day: 9,
        title: "Integración y Proyecto Mini",
        topics: [
            "Vinculación de modelos y scripts para jugabilidad",
            "Diseño de escena simple jugable con assets propios",
            "Buenas prácticas al combinar arte y lógica"
        ],
        exercise: "Construye una miniescena con comportamiento interactivo",
        goal: "Integrar arte y script para resultados jugables"
    },
    {
        day: 10,
        title: "Presentación Final y Retroalimentación",
        topics: [
            "Presentación y explicación del proyecto final",
            "Feedback docente y grupo",
            "Errores comunes y cómo evitarlos",
            "Siguientes pasos y recursos para profundizar"
        ],
        exercise: "Muestra tu escena, recibe feedback y planifica próximos pasos",
        goal: "Comunicar y mejorar proyectos tras feedback"
    }
];

// ==========================================
// SMOOTH SCROLL & NAVIGATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Header scroll effect
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const highlightNavLink = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNavLink);

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    });
});

// ==========================================
// CTA BUTTONS FUNCTIONALITY
// ==========================================

// Header CTA
const headerCTA = document.getElementById('headerCTA');
if (headerCTA) {
    headerCTA.addEventListener('click', () => {
        scrollToSection('precio');
    });
}

// Main Hero CTA
const mainCTA = document.getElementById('mainCTA');
if (mainCTA) {
    mainCTA.addEventListener('click', () => {
        scrollToSection('precio');
    });
}

// Preview CTA (scroll to curriculum)
const previewCTA = document.getElementById('previewCTA');
if (previewCTA) {
    previewCTA.addEventListener('click', () => {
        scrollToSection('temario');
    });
}

// Pricing CTA
const pricingCTA = document.getElementById('pricingCTA');
if (pricingCTA) {
    pricingCTA.addEventListener('click', () => {
        handlePurchase();
    });
}

// Final CTA
const finalCTA = document.getElementById('finalCTA');
if (finalCTA) {
    finalCTA.addEventListener('click', () => {
        handlePurchase();
    });
}

// Helper function to scroll to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Handle purchase action
function handlePurchase() {
    showNotification('🎉 ¡Redirigiendo a la página de pago seguro!', 'success');

    // Simulate payment redirect
    setTimeout(() => {
        // In a real scenario, redirect to payment gateway
        console.log('Redirecting to payment page...');
        // window.location.href = 'https://your-payment-url.com';
    }, 1500);
}

// ==========================================
// GENERATE CURRICULUM CAROUSEL
// ==========================================

function generateCurriculum() {
    const carouselTrack = document.getElementById('carouselTrack');
    if (!carouselTrack) return;

    curriculumData.forEach((day, index) => {
        const dayCard = document.createElement('div');
        dayCard.classList.add('day-card');
        dayCard.setAttribute('data-day', day.day);

        const topicsList = day.topics.map(topic => `<li>${topic}</li>`).join('');

        dayCard.innerHTML = `
            <div class="day-header">
                <div class="day-number">Día ${day.day}</div>
                <h3 class="day-title">${day.title}</h3>
            </div>
            <div class="day-content">
                <ul class="day-topics">
                    ${topicsList}
                </ul>
                <div class="day-exercise">
                    <strong>✏️ Ejercicio:</strong> ${day.exercise}
                </div>
                <div class="day-goal">
                    <strong>🎯 Aprenderás:</strong> ${day.goal}
                </div>
            </div>
        `;

        carouselTrack.appendChild(dayCard);
    });
}

// ==========================================
// CURRICULUM CAROUSEL CONTROLS
// ==========================================

const carouselTrack = document.getElementById('carouselTrack');
const prevBtn = document.getElementById('carouselPrev');
const nextBtn = document.getElementById('carouselNext');
const indicatorsContainer = document.getElementById('carouselIndicators');
const currentDayNumber = document.getElementById('currentDayNumber');

let currentSlide = 0;
let totalSlides = 10;
let autoPlayInterval;

// Create indicators
function createIndicators() {
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('indicator-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        indicatorsContainer.appendChild(dot);
    }
}

// Update carousel
function updateCarousel() {
    const dayCards = document.querySelectorAll('.day-card');

    dayCards.forEach((card, index) => {
        card.classList.remove('active', 'prev', 'next');

        if (index === currentSlide) {
            card.classList.add('active');
        } else if (index === currentSlide - 1) {
            card.classList.add('prev');
        } else if (index === currentSlide + 1) {
            card.classList.add('next');
        }
    });

    // Update indicators
    const dots = document.querySelectorAll('.indicator-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });

    // Update day counter
    if (currentDayNumber) {
        currentDayNumber.textContent = currentSlide + 1;
    }

    // Update buttons state
    if (prevBtn) prevBtn.disabled = currentSlide === 0;
    if (nextBtn) nextBtn.disabled = currentSlide === totalSlides - 1;

    // Slide animation
    if (carouselTrack) {
        carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
}

// Navigation functions
function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateCarousel();
        resetAutoPlay();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateCarousel();
        resetAutoPlay();
    }
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
    resetAutoPlay();
}

// Auto-play functionality
function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        if (currentSlide < totalSlides - 1) {
            nextSlide();
        } else {
            currentSlide = 0;
            updateCarousel();
        }
    }, 5000);
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
}

// Event listeners
if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

// Touch/Swipe support
let touchStartX = 0;
let touchEndX = 0;

if (carouselTrack) {
    carouselTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carouselTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
}

// Pause autoplay on hover
if (carouselTrack) {
    carouselTrack.addEventListener('mouseenter', stopAutoPlay);
    carouselTrack.addEventListener('mouseleave', startAutoPlay);
}

// Initialize carousel
document.addEventListener('DOMContentLoaded', () => {
    generateCurriculum();
    createIndicators();
    updateCarousel();
    startAutoPlay();
});

// ==========================================
// FAQ ACCORDION
// ==========================================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle current item
        if (isActive) {
            item.classList.remove('active');
        } else {
            item.classList.add('active');
        }
    });
});

// ==========================================
// TESTIMONIAL CARDS ANIMATION
// ==========================================

const testimonialCards = document.querySelectorAll('.testimonial-card');

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const testimonialObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }, index * 150);
            testimonialObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

testimonialCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px) scale(0.95)';
    card.style.transition = 'all 0.6s ease';
    testimonialObserver.observe(card);
});

// ==========================================
// PRICING CARD ANIMATION
// ==========================================

const pricingCard = document.querySelector('.pricing-card-featured');

if (pricingCard) {
    const pricingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                pricingObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    pricingCard.style.opacity = '0';
    pricingCard.style.transform = 'translateY(30px) scale(0.95)';
    pricingCard.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
    pricingObserver.observe(pricingCard);
}

// ==========================================
// BENEFIT CARDS HOVER EFFECT
// ==========================================

const benefitCards = document.querySelectorAll('.benefit-card');

benefitCards.forEach((card, index) => {
    // Add entrance animation
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';

    setTimeout(() => {
        card.style.transition = 'all 0.6s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, index * 100);

    // Parallax effect on mouse move
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 25;
        const rotateY = (centerX - x) / 25;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ==========================================
// SCROLL PROGRESS INDICATOR
// ==========================================

const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(135deg, #00a2ff 0%, #e6007e 100%);
    z-index: 9999;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Notification system
function showNotification(message, type = 'info') {
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '12px',
        color: '#ffffff',
        fontWeight: '600',
        fontSize: '0.95rem',
        zIndex: '10000',
        opacity: '0',
        transform: 'translateX(400px)',
        transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        maxWidth: '400px'
    });

    const backgrounds = {
        success: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        error: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        info: 'linear-gradient(135deg, #00a2ff 0%, #e6007e 100%)'
    };

    notification.style.background = backgrounds[type] || backgrounds.info;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// ==========================================
// CONSOLE WELCOME MESSAGE
// ==========================================

console.log('%c🎮 Blender para Roblox Studio', 'color: #00a2ff; font-size: 24px; font-weight: bold;');
console.log('%c¡Bienvenido al curso que transformará tu creatividad! 🚀', 'color: #e6007e; font-size: 14px;');
console.log('%cCurso de 10 días | De cero a creador profesional', 'color: #38f9d7; font-size: 12px;');
