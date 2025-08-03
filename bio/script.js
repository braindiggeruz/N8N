// ===== BIOLIFE CLINIC - PREMIUM HEALTH-TECH LANDING =====

// Initialize AOS (Animate on Scroll) when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS animations
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic'
    });

    // Initialize all components
    initializeApp();
});

// Main app initialization
function initializeApp() {
    setupLanguageSwitcher();
    setupInteractiveBody();
    setupStickyHeader();
    setupModalHandlers();
    setupFormValidation();
    setupScrollAnimations();
    setupMicroInteractions();
    trackAnalytics();
    setupPhoneMask();
}

// ===== LANGUAGE SWITCHER =====
function setupLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetLang = this.dataset.lang;
            
            // Update active state
            langButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Switch language content
            switchLanguage(targetLang);
            
            // Track language change
            trackEvent('Language Change', { language: targetLang });
        });
    });
}

// Language content switching
function switchLanguage(lang) {
    const translations = {
        ru: {
            heroTitle: 'Передовая <span class="gradient-text">остеопатия</span><br>и диагностика для всей семьи',
            heroSubtitle: 'Комплексное восстановление здоровья без лекарств и операций. Диагностика DIERS 4D + индивидуальные программы лечения.',
            ctaText: 'Записаться на бесплатную диагностику',
            ctaBadge: 'Только сегодня',
            ctaSubtitle: 'Консультация и диагностика — бесплатно'
        },
        uz: {
            heroTitle: 'Ilg\'or <span class="gradient-text">osteopatiya</span><br>va butun oila uchun diagnostika',
            heroSubtitle: 'Dori va operatsiyalarsiz sog\'liqni kompleks tiklash. DIERS 4D diagnostikasi + individual davolash dasturlari.',
            ctaText: 'Bepul diagnostikaga yozilish',
            ctaBadge: 'Faqat bugun',
            ctaSubtitle: 'Konsultatsiya va diagnostika — bepul'
        }
    };

    const content = translations[lang];
    if (content) {
        // Update hero section
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const ctaText = document.querySelector('.cta-text');
        const ctaBadge = document.querySelector('.cta-badge');
        const ctaSubtitle = document.querySelector('.cta-subtitle');

        if (heroTitle) heroTitle.innerHTML = content.heroTitle;
        if (heroSubtitle) heroSubtitle.textContent = content.heroSubtitle;
        if (ctaText) ctaText.textContent = content.ctaText;
        if (ctaBadge) ctaBadge.textContent = content.ctaBadge;
        if (ctaSubtitle) ctaSubtitle.textContent = content.ctaSubtitle;
    }
}

// ===== INTERACTIVE BODY VISUALIZATION =====
function setupInteractiveBody() {
    const zones = document.querySelectorAll('.zone');
    
    zones.forEach(zone => {
        // Add click handler for zone interaction
        zone.addEventListener('click', function() {
            const zoneType = this.dataset.zone;
            
            // Add active animation
            this.classList.add('zone-active');
            
            // Remove animation after 2 seconds
            setTimeout(() => {
                this.classList.remove('zone-active');
            }, 2000);
            
            // Show zone-specific modal or info
            showZoneInfo(zoneType);
            
            // Track zone interaction
            trackEvent('Body Zone Interaction', { zone: zoneType });
        });
        
        // Add hover effects
        zone.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        zone.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Show information about clicked body zone
function showZoneInfo(zoneType) {
    const zoneInfo = {
        spine: {
            title: 'Проблемы позвоночника',
            description: 'Боли в спине, нарушения осанки, сколиоз'
        },
        neck: {
            title: 'Шейный отдел',
            description: 'Головные боли, напряжение в шее'
        },
        joints: {
            title: 'Суставы',
            description: 'Артриты, ограничение подвижности'
        },
        brain: {
            title: 'Детская неврология',
            description: 'ЗРР, СДВГ, нарушения развития'
        }
    };
    
    const info = zoneInfo[zoneType];
    if (info) {
        // Could show a tooltip or modal with zone information
        console.log(`Zone: ${info.title} - ${info.description}`);
    }
}

// ===== STICKY HEADER & CTA BAR =====
function setupStickyHeader() {
    const stickyBar = document.querySelector('.sticky-cta-bar');
    const heroSection = document.querySelector('.hero-section');
    
    if (!stickyBar || !heroSection) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Hero is visible - hide sticky bar
                stickyBar.style.transform = 'translateY(100%)';
            } else {
                // Hero is not visible - show sticky bar
                stickyBar.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    observer.observe(heroSection);
}

// ===== MODAL MANAGEMENT =====
function setupModalHandlers() {
    const modal = document.getElementById('appointmentModal');
    const closeBtn = document.querySelector('.modal-close');
    const backdrop = document.querySelector('.modal-backdrop');
    
    // Close modal handlers
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    if (backdrop) {
        backdrop.addEventListener('click', closeModal);
    }
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Open modal function (called by buttons)
function openModal(packageName = '') {
    const modal = document.getElementById('appointmentModal');
    const packageSelect = document.getElementById('packageSelect');
    
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Pre-select package if specified
        if (packageName && packageSelect) {
            packageSelect.value = packageName;
        }
        
        // Track modal open
        trackEvent('Conversion - Modal Open - Appointment Form', {
            package: packageName || 'None',
            source: packageName ? 'Package Button' : 'CTA Button'
        });
        
        // Focus first input
        const firstInput = modal.querySelector('input[type="text"]');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 300);
        }
    }
}

// Close modal function
function closeModal() {
    const modal = document.getElementById('appointmentModal');
    
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Track modal close
        trackEvent('Modal Close', { action: 'User Action' });
    }
}

// ===== FORM VALIDATION & SUBMISSION =====
function setupFormValidation() {
    const form = document.querySelector('.appointment-form');
    if (!form) return;
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

// Validate individual field
function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    // Remove previous error styling
    field.classList.remove('error');
    
    // Validation rules
    let isValid = true;
    let errorMessage = '';
    
    switch (field.name) {
        case 'name':
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'Имя должно содержать минимум 2 символа';
            }
            break;
            
        case 'phone':
            const phoneRegex = /^\+998\s\d{2}\s\d{3}-\d{2}-\d{2}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Введите корректный номер телефона';
            }
            break;
    }
    
    // Show error if validation failed
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

// Show field error
function showFieldError(field, message) {
    field.classList.add('error');
    
    // Create or update error message
    let errorDiv = field.parentNode.querySelector('.error-message');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        field.parentNode.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
}

// Clear field error
function clearFieldError(event) {
    const field = event.target;
    field.classList.remove('error');
    
    const errorDiv = field.parentNode.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// Handle form submission
function submitForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validate all fields
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isFormValid = true;
    
    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isFormValid = false;
        }
    });
    
    if (!isFormValid) {
        trackEvent('Form Validation Error', { errors: 'Field validation failed' });
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Отправляем...';
    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    
    // Simulate form submission
    setTimeout(() => {
        // Track successful submission
        trackEvent('Conversion - Form Submit - Appointment', {
            name: data.name,
            phone: data.phone,
            package: data.package || 'None',
            timestamp: new Date().toISOString()
        });
        
        // Show success message
        showSuccessMessage();
        
        // Reset form
        form.reset();
        
        // Close modal after delay
        setTimeout(() => {
            closeModal();
        }, 2000);
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        
    }, 2000); // Simulate 2-second API call
}

// Show success message
function showSuccessMessage() {
    const modal = document.querySelector('.modal-content');
    if (!modal) return;
    
    const successHTML = `
        <div class="success-message">
            <div class="success-icon">✅</div>
            <h3>Заявка отправлена!</h3>
            <p>Мы свяжемся с вами в течение 5 минут для подтверждения записи.</p>
        </div>
    `;
    
    modal.innerHTML = successHTML;
}

// ===== PHONE MASK =====
function setupPhoneMask() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            // Start with +998
            if (!value.startsWith('998')) {
                value = '998' + value;
            }
            
            // Format: +998 XX XXX-XX-XX
            let formatted = '+998';
            if (value.length > 3) {
                formatted += ' ' + value.substring(3, 5);
            }
            if (value.length > 5) {
                formatted += ' ' + value.substring(5, 8);
            }
            if (value.length > 8) {
                formatted += '-' + value.substring(8, 10);
            }
            if (value.length > 10) {
                formatted += '-' + value.substring(10, 12);
            }
            
            e.target.value = formatted;
        });
        
        // Set initial value
        if (!input.value) {
            input.value = '+998 ';
        }
    });
}

// ===== SCROLL ANIMATIONS =====
function setupScrollAnimations() {
    // Parallax effect for hero background
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroBackground.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Number counter animation
    const statNumbers = document.querySelectorAll('.stat-number');
    const numberObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                numberObserver.unobserve(entry.target);
            }
        });
    });
    
    statNumbers.forEach(number => numberObserver.observe(number));
}

// Animate number counting
function animateNumber(element) {
    const target = parseInt(element.textContent.replace(/\D/g, ''));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        const suffix = element.textContent.includes('+') ? '+' : 
                      element.textContent.includes('%') ? '%' : '';
        const unit = element.textContent.includes('лет') ? ' лет' : '';
        
        element.textContent = Math.floor(current) + suffix + unit;
    }, 16);
}

// ===== MICRO-INTERACTIONS =====
function setupMicroInteractions() {
    // Button hover effects
    const buttons = document.querySelectorAll('button, .btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Card hover effects
    const cards = document.querySelectorAll('.pricing-card, .testimonial-card, .doctor-card, .problem-category');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Pulse animation for CTA buttons
    const ctaButtons = document.querySelectorAll('.primary-cta, .final-cta-btn');
    ctaButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.classList.add('pulse-animation');
        });
        
        btn.addEventListener('mouseleave', function() {
            this.classList.remove('pulse-animation');
        });
    });
}

// ===== ANALYTICS TRACKING =====
function trackEvent(eventName, properties = {}) {
    // Enhanced event tracking
    const eventData = {
        event: eventName,
        timestamp: new Date().toISOString(),
        page_url: window.location.href,
        user_agent: navigator.userAgent,
        referrer: document.referrer,
        ...properties
    };
    
    // Log to console for debugging
    console.log('Event tracked:', eventData);
    
    // Send to analytics services (Google Analytics, Facebook Pixel, etc.)
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }
    
    // Send to custom analytics endpoint
    // fetch('/api/analytics', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(eventData)
    // }).catch(err => console.log('Analytics error:', err));
}

function trackAnalytics() {
    // Track page view
    trackEvent('Page View', {
        page: 'Landing Page',
        section: 'Biolife Clinic'
    });
    
    // Track scroll depth
    let maxScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
            
            // Track milestone scroll depths
            if ([25, 50, 75, 90].includes(scrollPercent)) {
                trackEvent('Scroll Depth', { percent: scrollPercent });
            }
        }
    });
    
    // Track time on page
    const startTime = Date.now();
    window.addEventListener('beforeunload', () => {
        const timeOnPage = Math.round((Date.now() - startTime) / 1000);
        trackEvent('Time on Page', { seconds: timeOnPage });
    });
    
    // Track clicks on key elements
    const trackableElements = [
        { selector: '.primary-cta', name: 'Hero CTA' },
        { selector: '.package-btn', name: 'Package Button' },
        { selector: '.sticky-btn', name: 'Sticky CTA' },
        { selector: '.final-cta-btn', name: 'Final CTA' },
        { selector: '.lang-btn', name: 'Language Switch' }
    ];
    
    trackableElements.forEach(({ selector, name }) => {
        document.querySelectorAll(selector).forEach(element => {
            element.addEventListener('click', () => {
                trackEvent('Click', { element: name });
            });
        });
    });
}

// ===== PERFORMANCE OPTIMIZATION =====

// Lazy load images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Preload critical resources
function preloadResources() {
    const criticalResources = [
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap',
        'https://unpkg.com/aos@2.3.1/dist/aos.css'
    ];
    
    criticalResources.forEach(url => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = url;
        document.head.appendChild(link);
    });
}

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    trackEvent('JavaScript Error', {
        message: e.message,
        filename: e.filename,
        lineno: e.lineno,
        colno: e.colno
    });
});

// ===== ACCESSIBILITY ENHANCEMENTS =====
function setupAccessibility() {
    // Keyboard navigation for modals
    document.addEventListener('keydown', (e) => {
        const modal = document.querySelector('.modal.active');
        if (!modal) return;
        
        if (e.key === 'Tab') {
            const focusableElements = modal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        }
    });
    
    // Announce dynamic content changes to screen readers
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.style.position = 'absolute';
        announcement.style.left = '-10000px';
        announcement.textContent = message;
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
    
    // Make announcements accessible
    window.announceToScreenReader = announceToScreenReader;
}

// Initialize accessibility features
document.addEventListener('DOMContentLoaded', setupAccessibility);

// ===== VIDEO WELCOME FUNCTIONALITY =====
function playWelcomeVideo() {
    // Track video play event
    trackEvent('Video Play', { 
        video: 'Welcome Video',
        doctor: 'Dr. Ivanov'
    });
    
    // Create video modal
    const videoModal = document.createElement('div');
    videoModal.className = 'video-modal';
    videoModal.innerHTML = `
        <div class="video-modal-backdrop" onclick="closeVideoModal()"></div>
        <div class="video-modal-content">
            <button class="video-close" onclick="closeVideoModal()">&times;</button>
            <div class="video-container">
                <div class="video-placeholder-playing">
                    <div class="doctor-speaking">
                        <div class="doctor-avatar animated">👨‍⚕️</div>
                        <div class="speech-bubble">
                            <p>"Здравствуйте! Меня зовут доктор Иванов. Я специализируюсь на остеопатии уже более 5 лет.</p>
                            <p>Наша клиника помогает людям восстановить здоровье без лекарств и операций.</p>
                            <p>Мы используем современную диагностику DIERS 4D и индивидуальный подход к каждому пациенту.</p>
                            <p>Приходите к нам на бесплатную консультацию - мы поможем вам!"</p>
                        </div>
                    </div>
                    <div class="video-controls">
                        <button class="video-cta" onclick="closeVideoModal(); openModal();">
                            Записаться на консультацию
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(videoModal);
    document.body.style.overflow = 'hidden';
    
    // Auto-close after 15 seconds
    setTimeout(() => {
        if (document.querySelector('.video-modal')) {
            closeVideoModal();
        }
    }, 15000);
}

function closeVideoModal() {
    const videoModal = document.querySelector('.video-modal');
    if (videoModal) {
        videoModal.remove();
        document.body.style.overflow = '';
        
        trackEvent('Video Close', { 
            action: 'User Action',
            video: 'Welcome Video'
        });
    }
}

// ===== INTERACTIVE BODY ZONES FUNCTIONALITY =====
function showZoneInfo(zoneId) {
    const zoneData = {
        'head': {
            problem: 'Головные боли и мигрени',
            description: 'Остеопатия эффективно устраняет головные боли, вызванные напряжением мышц шеи и нарушениями кровообращения. Мягкие техники работы с краниосакральной системой восстанавливают естественный ритм и снимают напряжение.',
            methods: ['Краниосакральная терапия', 'Миофасциальные техники', 'Мобилизация шейных позвонков'],
            duration: '45-60 минут',
            sessions: '3-5 сеансов'
        },
        'neck': {
            problem: 'Шейный остеохондроз',
            description: 'Мягкие техники остеопатии восстанавливают подвижность шейных позвонков и снимают мышечные спазмы. Работа направлена на улучшение кровообращения и устранение защемлений нервов.',
            methods: ['Мобилизация позвонков', 'Миофасциальный релиз', 'Работа с триггерными точками'],
            duration: '45-60 минут',
            sessions: '4-6 сеансов'
        },
        'spine': {
            problem: 'Проблемы позвоночника',
            description: 'DIERS 4D диагностика выявляет точные нарушения осанки, остеопатия восстанавливает естественные изгибы позвоночника. Комплексный подход включает работу с мышцами, связками и суставами.',
            methods: ['Структуральные техники', 'Постуральная коррекция', 'Висцеральная остеопатия'],
            duration: '60-90 минут',
            sessions: '6-8 сеансов'
        },
        'back': {
            problem: 'Боли в пояснице',
            description: 'Остеопатические техники устраняют причины болей в пояснице — мышечные блоки и нарушения биомеханики. Восстанавливается правильная работа поясничного отдела и крестца.',
            methods: ['Мобилизация поясничных позвонков', 'Работа с тазом', 'Миофасциальные техники'],
            duration: '45-60 минут',
            sessions: '4-6 сеансов'
        },
        'shoulder-left': {
            problem: 'Боли в плечах',
            description: 'Восстановление функции плечевого сустава через работу с мягкими тканями и суставными структурами. Устранение ограничений подвижности и болевых ощущений.',
            methods: ['Мобилизация плечевого сустава', 'Миофасциальные техники', 'Работа с лопаткой'],
            duration: '45 минут',
            sessions: '3-5 сеансов'
        },
        'shoulder-right': {
            problem: 'Боли в плечах',
            description: 'Восстановление функции плечевого сустава через работу с мягкими тканями и суставными структурами. Устранение ограничений подвижности и болевых ощущений.',
            methods: ['Мобилизация плечевого сустава', 'Миофасциальные техники', 'Работа с лопаткой'],
            duration: '45 минут',
            sessions: '3-5 сеансов'
        },
        'hip-left': {
            problem: 'Проблемы с тазом',
            description: 'Коррекция положения тазовых костей улучшает походку и снимает нагрузку с позвоночника. Восстановление правильного функционирования тазобедренных суставов.',
            methods: ['Коррекция тазовых костей', 'Работа с крестцом', 'Мобилизация бедра'],
            duration: '45-60 минут',
            sessions: '4-6 сеансов'
        },
        'hip-right': {
            problem: 'Проблемы с тазом',
            description: 'Коррекция положения тазовых костей улучшает походку и снимает нагрузку с позвоночника. Восстановление правильного функционирования тазобедренных суставов.',
            methods: ['Коррекция тазовых костей', 'Работа с крестцом', 'Мобилизация бедра'],
            duration: '45-60 минут',
            sessions: '4-6 сеансов'
        }
    };
    
    const data = zoneData[zoneId];
    if (!data) return;
    
    // Update info panel
    const problemElement = document.getElementById('zoneProblem');
    const descriptionElement = document.getElementById('zoneDescription');
    
    if (problemElement) {
        problemElement.textContent = data.problem;
    }
    
    if (descriptionElement) {
        descriptionElement.innerHTML = `
            <p>${data.description}</p>
            <div class="treatment-details">
                <div class="methods">
                    <h5>Методы лечения:</h5>
                    <ul>
                        ${data.methods.map(method => `<li>${method}</li>`).join('')}
                    </ul>
                </div>
                <div class="treatment-info">
                    <span class="duration">⏱️ ${data.duration}</span>
                    <span class="sessions">📅 ${data.sessions}</span>
                </div>
            </div>
        `;
    }
    
    // Highlight the clicked zone
    document.querySelectorAll('.body-zone').forEach(zone => {
        zone.classList.remove('active');
    });
    
    const clickedZone = document.querySelector(`.body-zone[onclick*="${zoneId}"]`);
    if (clickedZone) {
        clickedZone.classList.add('active');
    }
    
    // Track zone interaction
    trackEvent('Body Zone Interaction', {
        zone: zoneId,
        problem: data.problem
    });
}

// ===== ENHANCED STICKY CTA BAR =====
function setupEnhancedStickyBar() {
    const stickyBar = document.querySelector('.sticky-cta-bar');
    if (!stickyBar) return;
    
    // Add urgency animation every 10 seconds
    setInterval(() => {
        if (stickyBar.style.transform === 'translateY(0px)' || !stickyBar.style.transform) {
            const stickyBtn = stickyBar.querySelector('.sticky-btn');
            if (stickyBtn) {
                stickyBtn.classList.add('pulse-animation');
                setTimeout(() => {
                    stickyBtn.classList.remove('pulse-animation');
                }, 2000);
            }
        }
    }, 10000);
    
    // Update text based on scroll position
    window.addEventListener('scroll', () => {
        const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        const stickyText = stickyBar.querySelector('.cta-title');
        
        if (stickyText) {
            if (scrollPercent > 50) {
                stickyText.textContent = 'Осталось 3 места на бесплатную диагностику';
            } else {
                stickyText.textContent = 'Остеопатическая диагностика за 1 визит';
            }
        }
    });
}

// ===== TESTIMONIALS CAROUSEL ENHANCEMENT =====
function setupTestimonialsCarousel() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    if (testimonialCards.length === 0) return;
    
    let currentIndex = 0;
    
    // Add navigation dots
    const testimonialSection = document.querySelector('.testimonials-section .container');
    const navigation = document.createElement('div');
    navigation.className = 'testimonial-navigation';
    
    testimonialCards.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'nav-dot';
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToTestimonial(index));
        navigation.appendChild(dot);
    });
    
    testimonialSection.appendChild(navigation);
    
    function goToTestimonial(index) {
        // Update dots
        document.querySelectorAll('.nav-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        // Highlight testimonial
        testimonialCards.forEach((card, i) => {
            card.style.opacity = i === index ? '1' : '0.5';
            card.style.transform = i === index ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)';
        });
        
        currentIndex = index;
    }
    
    // Auto-rotate testimonials
    setInterval(() => {
        currentIndex = (currentIndex + 1) % testimonialCards.length;
        goToTestimonial(currentIndex);
    }, 8000);
}

// ===== PRICING CARDS ENHANCEMENT =====
function setupPricingEnhancement() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        // Add comparison feature
        card.addEventListener('click', function(e) {
            if (e.target.classList.contains('package-btn')) return;
            
            // Toggle selection
            pricingCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            
            // Show comparison info
            showPackageComparison(this);
        });
        
        // Add hover animation for features
        const features = card.querySelectorAll('.feature');
        features.forEach((feature, index) => {
            feature.addEventListener('mouseenter', function() {
                features.forEach((f, i) => {
                    f.style.opacity = i === index ? '1' : '0.5';
                });
            });
        });
        
        card.addEventListener('mouseleave', function() {
            features.forEach(f => f.style.opacity = '1');
        });
    });
}

function showPackageComparison(selectedCard) {
    const packageName = selectedCard.querySelector('h3').textContent;
    
    // Show floating comparison tooltip
    const tooltip = document.createElement('div');
    tooltip.className = 'package-tooltip';
    tooltip.innerHTML = `
        <div class="tooltip-content">
            <h4>Выбран пакет "${packageName}"</h4>
            <p>Отличный выбор для комплексного восстановления здоровья!</p>
            <button onclick="openModal('${packageName.replace('Пакет "', '').replace('"', '')}'); this.parentElement.parentElement.remove();">
                Записаться на этот пакет
            </button>
        </div>
    `;
    
    selectedCard.appendChild(tooltip);
    
    // Remove tooltip after 5 seconds
    setTimeout(() => {
        if (tooltip.parentElement) {
            tooltip.remove();
        }
    }, 5000);
}

// ===== SCROLL PROGRESS INDICATOR =====
function setupScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.innerHTML = '<div class="progress-fill"></div>';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        const progressFill = progressBar.querySelector('.progress-fill');
        progressFill.style.width = `${Math.min(scrollPercent, 100)}%`;
    });
}

// ===== INITIALIZE NEW FEATURES =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize new interactive features
    setupEnhancedStickyBar();
    setupTestimonialsCarousel();
    setupPricingEnhancement();
    setupScrollProgress();
    
    // Add CSS for new features
    addDynamicStyles();
});

// ===== ADD DYNAMIC STYLES =====
function addDynamicStyles() {
    const styles = `
        /* Video Modal Styles */
        .video-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
        }
        
        .video-modal-backdrop {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
        }
        
        .video-modal-content {
            position: relative;
            background: white;
            border-radius: 24px;
            padding: 40px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            animation: slideInUp 0.4s ease;
        }
        
        .video-close {
            position: absolute;
            top: 16px;
            right: 16px;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #666;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .video-placeholder-playing {
            text-align: center;
        }
        
        .doctor-speaking {
            margin-bottom: 24px;
        }
        
        .doctor-avatar.animated {
            font-size: 4rem;
            margin-bottom: 16px;
            animation: bounce 2s infinite;
        }
        
        .speech-bubble {
            background: #f8fafc;
            border-radius: 16px;
            padding: 24px;
            margin: 16px 0;
            position: relative;
            border-left: 4px solid #14B8A6;
        }
        
        .speech-bubble p {
            margin-bottom: 12px;
            color: #374151;
            line-height: 1.6;
        }
        
        .video-cta {
            background: linear-gradient(135deg, #14B8A6 0%, #06B6D4 100%);
            color: white;
            border: none;
            padding: 16px 32px;
            border-radius: 50px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .video-cta:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(20, 184, 166, 0.3);
        }
        
        /* Zone Info Enhancements */
        .treatment-details {
            margin-top: 16px;
            padding: 16px;
            background: #f8fafc;
            border-radius: 12px;
        }
        
        .methods h5 {
            color: #14B8A6;
            margin-bottom: 8px;
            font-weight: 600;
        }
        
        .methods ul {
            list-style: none;
            padding: 0;
        }
        
        .methods li {
            padding: 4px 0;
            padding-left: 20px;
            position: relative;
        }
        
        .methods li::before {
            content: '✓';
            position: absolute;
            left: 0;
            color: #14B8A6;
            font-weight: bold;
        }
        
        .treatment-info {
            margin-top: 12px;
            display: flex;
            gap: 16px;
            font-size: 0.875rem;
            color: #6B7280;
        }
        
        /* Testimonial Navigation */
        .testimonial-navigation {
            display: flex;
            justify-content: center;
            gap: 8px;
            margin-top: 32px;
        }
        
        .nav-dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            border: none;
            background: #D1D5DB;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .nav-dot.active {
            background: #14B8A6;
            transform: scale(1.2);
        }
        
        /* Package Tooltip */
        .package-tooltip {
            position: absolute;
            top: -100px;
            left: 50%;
            transform: translateX(-50%);
            background: white;
            border-radius: 12px;
            padding: 16px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            z-index: 100;
            animation: slideInUp 0.3s ease;
        }
        
        .tooltip-content h4 {
            margin-bottom: 8px;
            color: #14B8A6;
        }
        
        .tooltip-content button {
            background: #14B8A6;
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 6px;
            cursor: pointer;
            margin-top: 8px;
        }
        
        /* Scroll Progress */
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 3px;
            background: rgba(20, 184, 166, 0.1);
            z-index: 9999;
        }
        
        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #14B8A6, #06B6D4);
            transition: width 0.1s ease;
        }
        
        /* Animations */
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideInUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        
        /* Mobile Responsive */
        @media (max-width: 768px) {
            .video-container {
                grid-template-columns: 1fr;
                gap: 20px;
            }
            
            .body-diagram {
                grid-template-columns: 1fr;
                gap: 30px;
            }
            
            .zone-info-panel {
                min-height: auto;
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
}

// ===== EXPORT FUNCTIONS FOR GLOBAL ACCESS =====
window.openModal = openModal;
window.closeModal = closeModal;
window.submitForm = submitForm;
window.trackEvent = trackEvent;
window.playWelcomeVideo = playWelcomeVideo;
window.closeVideoModal = closeVideoModal;
window.showZoneInfo = showZoneInfo;
