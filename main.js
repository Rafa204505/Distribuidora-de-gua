// ===== CONFIGURAÇÕES GLOBAIS =====
'use strict';

// Variáveis globais
const CONFIG = {
    animationDuration: 300,
    scrollOffset: 80,
    debounceDelay: 250
};

// ===== UTILITÁRIOS =====
const Utils = {
    // Debounce function para otimizar performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Smooth scroll para links internos
    smoothScroll(target, offset = CONFIG.scrollOffset) {
        const element = document.querySelector(target);
        if (element) {
            const elementPosition = element.offsetTop - offset;
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
        }
    },

    // Verificar se elemento está visível na viewport
    isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    // Adicionar classe com animação
    animateElement(element, className, delay = 0) {
        setTimeout(() => {
            element.classList.add(className);
        }, delay);
    }
};

// ===== NAVEGAÇÃO =====
class Navigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        this.handleScroll();
        this.handleNavLinks();
        this.handleMobileMenu();
    }

    // Efeito de scroll na navbar
    handleScroll() {
        const handleNavbarScroll = Utils.debounce(() => {
            if (window.scrollY > 100) {
                this.navbar.classList.add('navbar-scrolled');
            } else {
                this.navbar.classList.remove('navbar-scrolled');
            }
        }, CONFIG.debounceDelay);

        window.addEventListener('scroll', handleNavbarScroll);
    }

    // Smooth scroll para links de navegação
    handleNavLinks() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    Utils.smoothScroll(href);
                    
                    // Fechar menu mobile se estiver aberto
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                        bsCollapse.hide();
                    }
                }
            });
        });
    }

    // Gerenciar menu mobile
    handleMobileMenu() {
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');

        if (navbarToggler && navbarCollapse) {
            navbarToggler.addEventListener('click', () => {
                navbarToggler.classList.toggle('active');
            });

            // Fechar menu ao clicar fora
            document.addEventListener('click', (e) => {
                if (!navbarToggler.contains(e.target) && !navbarCollapse.contains(e.target)) {
                    if (navbarCollapse.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                        bsCollapse.hide();
                        navbarToggler.classList.remove('active');
                    }
                }
            });
        }
    }
}

// ===== PRODUTOS =====
class ProductManager {
    constructor() {
        this.products = document.querySelectorAll('.product-card');
        this.init();
    }

    init() {
        this.handleProductCards();
        this.handleAddToCart();
    }

    // Animações dos cards de produtos
    handleProductCards() {
        this.products.forEach((card, index) => {
            // Animação de entrada
            Utils.animateElement(card, 'animate-fade-in', index * 100);

            // Efeito hover melhorado
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    // Funcionalidade de adicionar ao carrinho
    handleAddToCart() {
        const addToCartButtons = document.querySelectorAll('.product-card .btn');
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.addToCart(button);
            });
        });
    }

    addToCart(button) {
        const originalText = button.innerHTML;
        
        // Feedback visual
        button.classList.add('loading');
        button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Adicionando...';
        button.disabled = true;

        // Simular adição ao carrinho
        setTimeout(() => {
            button.classList.remove('loading');
            button.innerHTML = '<i class="fas fa-check me-2"></i>Adicionado!';
            button.classList.remove('btn-primary');
            button.classList.add('btn-success');

            // Voltar ao estado original após 2 segundos
            setTimeout(() => {
                button.innerHTML = originalText;
                button.classList.remove('btn-success');
                button.classList.add('btn-primary');
                button.disabled = false;
            }, 2000);
        }, 1000);

        // Mostrar notificação
        this.showNotification('Produto adicionado ao carrinho!', 'success');
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} notification`;
        notification.innerHTML = `
            <i class="fas fa-check-circle me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        // Adicionar estilos inline para posicionamento
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            min-width: 300px;
            animation: slideInRight 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        // Remover automaticamente após 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// ===== FORMULÁRIOS =====
class FormManager {
    constructor() {
        this.forms = document.querySelectorAll('form');
        this.init();
    }

    init() {
        this.handleFormSubmission();
        this.handleFormValidation();
    }

    handleFormSubmission() {
        this.forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitForm(form);
            });
        });
    }

    handleFormValidation() {
        const inputs = document.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });

            input.addEventListener('input', () => {
                if (input.classList.contains('is-invalid')) {
                    this.validateField(input);
                }
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let message = '';

        // Validações específicas por tipo
        switch (field.type) {
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                isValid = emailRegex.test(value);
                message = 'Por favor, insira um e-mail válido.';
                break;
            case 'tel':
                const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
                isValid = phoneRegex.test(value);
                message = 'Por favor, insira um telefone válido.';
                break;
            default:
                if (field.hasAttribute('required')) {
                    isValid = value.length > 0;
                    message = 'Este campo é obrigatório.';
                }
        }

        // Aplicar classes de validação
        if (isValid) {
            field.classList.remove('is-invalid');
            field.classList.add('is-valid');
        } else {
            field.classList.remove('is-valid');
            field.classList.add('is-invalid');
        }

        // Mostrar/esconder mensagem de erro
        this.toggleErrorMessage(field, message, !isValid);

        return isValid;
    }

    toggleErrorMessage(field, message, show) {
        let errorDiv = field.parentNode.querySelector('.invalid-feedback');
        
        if (show && !errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'invalid-feedback';
            field.parentNode.appendChild(errorDiv);
        }

        if (errorDiv) {
            errorDiv.textContent = show ? message : '';
            errorDiv.style.display = show ? 'block' : 'none';
        }
    }

    submitForm(form) {
        const formData = new FormData(form);
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;

        // Validar todos os campos
        const inputs = form.querySelectorAll('input, textarea, select');
        let isFormValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            this.showFormMessage(form, 'Por favor, corrija os erros antes de enviar.', 'danger');
            return;
        }

        // Feedback visual de envio
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
        submitButton.disabled = true;

        // Simular envio do formulário
        setTimeout(() => {
            // Sucesso
            this.showFormMessage(form, 'Mensagem enviada com sucesso!', 'success');
            form.reset();
            
            // Remover classes de validação
            inputs.forEach(input => {
                input.classList.remove('is-valid', 'is-invalid');
            });

            // Restaurar botão
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }, 2000);
    }

    showFormMessage(form, message, type) {
        let messageDiv = form.querySelector('.form-message');
        
        if (!messageDiv) {
            messageDiv = document.createElement('div');
            messageDiv.className = 'form-message';
            form.insertBefore(messageDiv, form.firstChild);
        }

        messageDiv.className = `form-message alert alert-${type}`;
        messageDiv.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>
            ${message}
        `;

        // Remover mensagem após 5 segundos
        setTimeout(() => {
            messageDiv.style.opacity = '0';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 300);
        }, 5000);
    }
}

// ===== ANIMAÇÕES DE SCROLL =====
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('[data-animate]');
        this.init();
    }

    init() {
        this.handleScrollAnimations();
    }

    handleScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const animation = element.dataset.animate;
                    const delay = element.dataset.delay || 0;

                    setTimeout(() => {
                        element.classList.add('animate-' + animation);
                    }, delay);

                    observer.unobserve(element);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        this.elements.forEach(element => {
            observer.observe(element);
        });
    }
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar módulos
    new Navigation();
    new ProductManager();
    new FormManager();
    new ScrollAnimations();

    // Adicionar classes de animação aos elementos
    const animatedElements = document.querySelectorAll('.product-card, .service-card');
    animatedElements.forEach((element, index) => {
        element.setAttribute('data-animate', 'fade-in-up');
        element.setAttribute('data-delay', index * 100);
    });

    // Smooth scroll para botões CTA
    const ctaButtons = document.querySelectorAll('a[href^="#"]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const href = button.getAttribute('href');
            if (href && href !== '#') {
                e.preventDefault();
                Utils.smoothScroll(href);
            }
        });
    });

    // Lazy loading para imagens
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // Adicionar estilos de animação dinamicamente
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        @keyframes fade-in-up {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        .animate-fade-in-up {
            animation: fade-in-up 0.6s ease-out forwards;
        }
        
        .navbar-scrolled {
            background-color: rgba(255, 255, 255, 0.95) !important;
            backdrop-filter: blur(10px);
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
        }
        
        .notification {
            animation: slideInRight 0.3s ease-out;
        }
        
        .lazy {
            opacity: 0;
            transition: opacity 0.3s;
        }
        
        .lazy.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);

    console.log('🐾 PetShop Amigo Fiel - Site carregado com sucesso!');
});

// ===== TRATAMENTO DE ERROS =====
window.addEventListener('error', (e) => {
    console.error('Erro JavaScript:', e.error);
});

// ===== PERFORMANCE MONITORING =====
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Site carregado em ${Math.round(loadTime)}ms`);
});

