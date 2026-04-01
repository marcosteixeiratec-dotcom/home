/**
 * PORTFÓLIO MARCOS TEIXEIRA - SCRIPT
 * Funcionalidades: Navegação, Animações, Menu Mobile, Scroll Suave
 */

// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // ELEMENTOS DO DOM
    // ============================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero, .cta');
    
    // ============================================
    // NAVEGAÇÃO FIXA COM TRANSPARÊNCIA
    // ============================================
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleNavbarScroll);
    
    // ============================================
    // MENU MOBILE (HAMBURGUER)
    // ============================================
    function toggleMobileMenu() {
        navMenu.classList.toggle('active');
        
        // Animação do ícone hamburguer
        const hamburger = navToggle.querySelector('.hamburger');
        if (navMenu.classList.contains('active')) {
            hamburger.style.background = 'transparent';
            hamburger.style.transform = 'rotate(45deg)';
        } else {
            hamburger.style.background = '';
            hamburger.style.transform = '';
        }
    }
    
    navToggle.addEventListener('click', toggleMobileMenu);
    
    // Fecha menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const hamburger = navToggle.querySelector('.hamburger');
            hamburger.style.background = '';
            hamburger.style.transform = '';
        });
    });
    
    // Fecha menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const hamburger = navToggle.querySelector('.hamburger');
            hamburger.style.background = '';
            hamburger.style.transform = '';
        }
    });
    
    // ============================================
    // SCROLL SUAVE PARA ANCORAS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // ANIMAÇÃO DE ELEMENTOS AO ROLAR (SCROLL REVEAL)
    // ============================================
    
    // Configuração do Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    // Elementos que serão animados
    const animatedElements = [
        '.section-header',
        '.servico-card',
        '.portfolio-card',
        '.depoimento-card',
        '.skill-item',
        '.sobre-text',
        '.sobre-skills',
        '.stat-item',
        '.contato-card',
        '.contato-social',
        '.cta-content'
    ];
    
    // Adiciona classe fade-in-up a todos os elementos
    animatedElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('fade-in-up');
        });
    });
    
    // Cria o observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Opcional: Parar de observar após animar
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observa todos os elementos animados
    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
    
    // ============================================
    // ANIMAÇÃO DE CONTADOR (ESTATÍSTICAS)
    // ============================================
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + '+';
            }
        }
        
        updateCounter();
    }
    
    // Observa números estatísticos
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber) {
                    const target = parseInt(statNumber.textContent);
                    animateCounter(statNumber, target);
                }
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat-item').forEach(stat => {
        statObserver.observe(stat);
    });
    
    // ============================================
    // HIGHLIGHT DO MENU ATIVO AO ROLAR
    // ============================================
    function highlightActiveMenu() {
        const scrollPosition = window.scrollY + navbar.offsetHeight + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightActiveMenu);
    
    // ============================================
    // SISTEMA DE PARTÍCULAS NO HERO
    // ============================================
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;
        
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Posição aleatória
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            
            // Tamanho aleatório
            const size = Math.random() * 3 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            // Opacidade aleatória
            particle.style.opacity = Math.random() * 0.4 + 0.2;
            
            particlesContainer.appendChild(particle);
        }
    }
    
    createParticles();
    
    // ============================================
    // CURSOR PERSONALIZADO COM EFEITO DE BRILHO
    // ============================================
    function createCustomCursor() {
        // Só cria em desktop
        if (window.matchMedia('(pointer: coarse)').matches) return;
        
        const cursor = document.createElement('div');
        cursor.className = 'cursor-glow';
        document.body.appendChild(cursor);
        
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        }, { passive: true });
        
        // Animação suave do cursor
        function animateCursor() {
            const dx = mouseX - cursorX;
            const dy = mouseY - cursorY;
            
            cursorX += dx * 0.15;
            cursorY += dy * 0.15;
            
            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            
            requestAnimationFrame(animateCursor);
        }
        
        animateCursor();
        
        // Efeito hover em elementos interativos
        const interactiveElements = document.querySelectorAll('a, button, .servico-card, .portfolio-card, .depoimento-card');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });
    }
    
    createCustomCursor();
    
    // ============================================
    // EFEITO TILT 3D NOS CARDS
    // ============================================
    function initTiltEffect() {
        const cards = document.querySelectorAll('.servico-card, .portfolio-card, .depoimento-card');
        
        cards.forEach(card => {
            card.classList.add('tilt-card');
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px) scale(1.02)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0) scale(1)';
            });
        });
    }
    
    initTiltEffect();
    
    // ============================================
    // ANIMAÇÕES DE ENTRADA ELABORADAS
    // ============================================
    function initRevealAnimations() {
        // Adiciona classes de reveal aos elementos
        const heroText = document.querySelector('.hero-text');
        const heroImage = document.querySelector('.hero-image');
        const sectionHeaders = document.querySelectorAll('.section-header');
        const servicoCards = document.querySelectorAll('.servico-card');
        const portfolioCards = document.querySelectorAll('.portfolio-card');
        const depoimentoCards = document.querySelectorAll('.depoimento-card');
        
        if (heroText) {
            heroText.classList.add('reveal-left');
            setTimeout(() => heroText.classList.add('visible'), 300);
        }
        
        if (heroImage) {
            heroImage.classList.add('reveal-right');
            setTimeout(() => heroImage.classList.add('visible'), 500);
        }
        
        // Intersection Observer para elementos ao rolar
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });
        
        // Observa section headers
        sectionHeaders.forEach(header => {
            header.classList.add('reveal-up');
            revealObserver.observe(header);
        });
        
        // Observa cards com stagger
        servicoCards.forEach((card, index) => {
            card.classList.add('reveal-scale');
            card.style.transitionDelay = `${index * 100}ms`;
            revealObserver.observe(card);
        });
        
        portfolioCards.forEach((card, index) => {
            card.classList.add('reveal-up');
            card.style.transitionDelay = `${index * 100}ms`;
            revealObserver.observe(card);
        });
        
        depoimentoCards.forEach((card, index) => {
            card.classList.add('reveal-scale');
            card.style.transitionDelay = `${index * 100}ms`;
            revealObserver.observe(card);
        });
    }
    
    initRevealAnimations();
    
    // ============================================
    // EFEITO DE TYPING NO HERO (OPCIONAL)
    // ============================================
    function initTypingEffect() {
        const heroSubtitle = document.querySelector('.hero-subtitle');
        if (!heroSubtitle) return;
        
        const text = heroSubtitle.textContent;
        heroSubtitle.textContent = '';
        heroSubtitle.classList.add('typing-text');
        
        let index = 0;
        const typeInterval = setInterval(() => {
            if (index < text.length) {
                heroSubtitle.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(typeInterval);
                // Remove o cursor piscante após terminar
                setTimeout(() => {
                    heroSubtitle.style.borderRight = 'none';
                }, 2000);
            }
        }, 80);
    }
    
    // Inicia typing effect após um delay
    setTimeout(initTypingEffect, 800);
    
    // ============================================
    // EFEITO PARALLAX NOS ELEMENTOS FLUTUANTES
    // ============================================
    // ============================================
    const orbs = document.querySelectorAll('.gradient-orb');
    
    function handleParallax() {
        const scrolled = window.scrollY;
        
        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 0.3;
            orb.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
    
    // Aplica parallax apenas em telas maiores
    if (window.innerWidth > 768) {
        window.addEventListener('scroll', handleParallax);
    }
    
    // ============================================
    // BOTÃO "VOLTAR AO TOPO" (OPCIONAL)
    // ============================================
    function createBackToTopButton() {
        const backToTop = document.createElement('button');
        backToTop.className = 'back-to-top';
        backToTop.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 15l-6-6-6 6"/>
            </svg>
        `;
        backToTop.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: var(--bg-card);
            border: 1px solid var(--glass-border);
            border-radius: 50%;
            color: var(--text-white);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 998;
        `;
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        document.body.appendChild(backToTop);
        
        // Mostra/esconde botão baseado no scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.style.opacity = '1';
                backToTop.style.visibility = 'visible';
            } else {
                backToTop.style.opacity = '0';
                backToTop.style.visibility = 'hidden';
            }
        });
        
        // Hover effect
        backToTop.addEventListener('mouseenter', () => {
            backToTop.style.background = '#d4a853';
            backToTop.style.borderColor = '#d4a853';
            backToTop.style.color = '#0a0a0f';
            backToTop.style.transform = 'translateY(-4px)';
            backToTop.style.boxShadow = '0 4px 20px rgba(212, 168, 83, 0.4)';
        });
        
        backToTop.addEventListener('mouseleave', () => {
            backToTop.style.background = 'rgba(212, 168, 83, 0.05)';
            backToTop.style.borderColor = 'rgba(212, 168, 83, 0.1)';
            backToTop.style.color = '#e8e4dc';
            backToTop.style.transform = '';
            backToTop.style.boxShadow = '';
        });
    }
    
    createBackToTopButton();
    
    // ============================================
    // DETECÇÃO DE TEMA DO SISTEMA (OPCIONAL)
    // ============================================
    function detectSystemTheme() {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
        
        if (!prefersDark.matches) {
            // Se o usuário preferir tema claro, podemos mostrar uma notificação
            // ou aplicar um tema alternativo (neste caso, mantemos o dark)
            console.log('Sistema com preferência por tema claro detectado');
        }
    }
    
    detectSystemTheme();
    
    // ============================================
    // LAZY LOADING PARA IMAGENS
    // ============================================
    function setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    setupLazyLoading();
    
    // ============================================
    // FORMULÁRIO DE CONTATO (SE NECESSÁRIO)
    // ============================================
    function handleContactForm() {
        // Se houver um formulário de contato no futuro
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Simulação de envio
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Enviando...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    submitBtn.textContent = 'Enviado!';
                    submitBtn.style.background = '#22c55e';
                    
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.background = '';
                        form.reset();
                    }, 2000);
                }, 1500);
            });
        });
    }
    
    handleContactForm();
    
    // ============================================
    // CONSOLE MESSAGE - PREMIUM EDITION
    // ============================================
    console.log('%c Marcos Teixeira ', 'background: linear-gradient(135deg, #d4a853, #e8c877); color: #0a0a0f; font-size: 26px; font-weight: 800; padding: 12px 24px; border-radius: 12px; letter-spacing: 1px;');
    console.log('%c Desenvolvedor Web & Designer ', 'color: #d4a853; font-size: 16px; font-weight: 500; letter-spacing: 2px;');
    console.log('%c Experiência Ultra Premium ', 'color: #a8a095; font-size: 12px; font-style: italic;');
    
});

// ============================================
// FUNÇÕES GLOBAIS ÚTEIS
// ============================================

/**
 * Debounce function - limita a frequência de execução
 */
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

/**
 * Throttle function - limita execução a cada X ms
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}
