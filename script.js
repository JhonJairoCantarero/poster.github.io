// Funcionalidades interactivas para el poster web

document.addEventListener('DOMContentLoaded', function() {
    
    // Animación de entrada para las tarjetas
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

    // Observar todas las tarjetas y elementos
    const cards = document.querySelectorAll('.factor-card, .policy-card, .point');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Efecto de parallax suave en el scroll
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.poster-header, .summary-section, .conclusion-section');
        
        parallaxElements.forEach(element => {
            const speed = 0.3;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });

        // Parallax específico para la imagen principal
        const mainImage = document.querySelector('.main-image');
        if (mainImage) {
            const imageSpeed = 0.1;
            mainImage.style.transform = `translateY(${scrolled * imageSpeed}px) scale(1.02)`;
        }
    });

    // Efecto de hover mejorado para las tarjetas
    const factorCards = document.querySelectorAll('.factor-card');
    factorCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.3)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });
    });

    // Efecto de hover para las tarjetas de políticas
    const policyCards = document.querySelectorAll('.policy-card');
    policyCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.borderLeftColor = '#764ba2';
            this.style.boxShadow = '0 15px 30px rgba(118, 75, 162, 0.3)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.borderLeftColor = '#667eea';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });
    });

    // Animación de los iconos al hacer hover
    const icons = document.querySelectorAll('.factor-icon i, .policy-card h3 i, .point i');
    icons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'rotate(10deg) scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });

        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'rotate(0deg) scale(1)';
        });
    });

    // Efecto de typing para el título principal
    const mainTitle = document.querySelector('.main-title');
    if (mainTitle) {
        const text = mainTitle.textContent;
        mainTitle.textContent = '';
        mainTitle.style.borderRight = '3px solid #ffd700';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                mainTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            } else {
                mainTitle.style.borderRight = 'none';
            }
        };
        
        // Iniciar el efecto de typing después de un pequeño delay
        setTimeout(typeWriter, 1000);
    }

    // Contador animado para las estadísticas (si se agregaran)
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }

    // Efecto de resaltado en las listas
    const listItems = document.querySelectorAll('.factor-card ul li, .point ul li');
    listItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f8f9fa';
            this.style.paddingLeft = '25px';
            this.style.transition = 'all 0.3s ease';
        });

        item.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'transparent';
            this.style.paddingLeft = '20px';
        });
    });

    // Botón de "Volver arriba" (se puede agregar si es necesario)
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopButton.className = 'back-to-top';
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        cursor: pointer;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;

    document.body.appendChild(backToTopButton);

    // Mostrar/ocultar botón de volver arriba
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.opacity = '1';
            backToTopButton.style.visibility = 'visible';
        } else {
            backToTopButton.style.opacity = '0';
            backToTopButton.style.visibility = 'hidden';
        }
    });

    // Funcionalidad del botón volver arriba
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Efecto de hover para el botón
    backToTopButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });

    backToTopButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });

    // Efectos adicionales para las imágenes
    const images = document.querySelectorAll('.factor-image img, .policy-image img, .main-image');
    images.forEach(img => {
        // Efecto de carga progresiva
        img.addEventListener('load', function() {
            this.style.opacity = '1';
            this.style.transform = 'scale(1)';
        });

        // Efecto de click en las imágenes
        img.addEventListener('click', function() {
            this.style.transform = 'scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });

        // Efecto de hover con brillo
        img.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(1.1) contrast(1.1)';
        });

        img.addEventListener('mouseleave', function() {
            this.style.filter = 'brightness(1) contrast(1)';
        });
    });

    // Efecto de carga progresiva de las secciones
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 200);
    });

    // Efecto de resaltado en el header al hacer scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.poster-header');
        const scrolled = window.pageYOffset;
        
        if (scrolled > 100) {
            header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            header.style.boxShadow = 'none';
        }
    });

    // Efecto de pulsación para elementos importantes
    const importantElements = document.querySelectorAll('.main-title, section h2');
    importantElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.6s ease-in-out';
        });

        element.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });

    // Agregar keyframes para la animación de pulsación
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);

    // Efecto de partículas de fondo (opcional)
    function createParticle() {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: rgba(102, 126, 234, 0.3);
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
        `;
        
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = window.innerHeight + 'px';
        
        document.body.appendChild(particle);
        
        const animation = particle.animate([
            { transform: 'translateY(0px)', opacity: 1 },
            { transform: `translateY(-${window.innerHeight}px)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'linear'
        });
        
        animation.onfinish = () => {
            particle.remove();
        };
    }

    // Crear partículas cada 2 segundos
    setInterval(createParticle, 2000);

    console.log('Poster web cargado exitosamente con todas las funcionalidades interactivas');
});

// Funciones para la pestaña de autores
function openAuthorsTab() {
    const authorsTab = document.getElementById('authorsTab');
    authorsTab.classList.add('active');
    
    // Crear overlay si no existe
    let overlay = document.querySelector('.authors-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'authors-overlay';
        document.body.appendChild(overlay);
    }
    overlay.classList.add('active');
    
    // Prevenir scroll del body
    document.body.style.overflow = 'hidden';
}

function closeAuthorsTab() {
    const authorsTab = document.getElementById('authorsTab');
    authorsTab.classList.remove('active');
    
    const overlay = document.querySelector('.authors-overlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
    
    // Restaurar scroll del body
    document.body.style.overflow = 'auto';
}

// Cerrar pestaña al hacer click en el overlay
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('authors-overlay')) {
        closeAuthorsTab();
    }
});

// Cerrar pestaña con la tecla Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeAuthorsTab();
    }
});
