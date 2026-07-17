/*====================================
 ST JAMES SCHOOL - MAIN SCRIPT
 Clean & Optimized Version
====================================*/

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ================================
// MOBILE MENU - COMPLETE FIX
// ================================

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    const body = document.body;
    
    if (!menuToggle || !nav) return;

    // Toggle menu
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        nav.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        // Toggle icon
        const icon = this.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        }
        
        // Close dropdowns when menu closes
        if (!nav.classList.contains('active')) {
            closeAllDropdowns();
        }
    });

    // Dropdown toggle on mobile
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('.dropbtn');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        if (link && menu) {
            link.addEventListener('click', function(e) {
                if (window.innerWidth <= 992) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    // Close other dropdowns
                    dropdowns.forEach(other => {
                        if (other !== dropdown) {
                            other.classList.remove('active');
                            const otherMenu = other.querySelector('.dropdown-menu');
                            if (otherMenu) {
                                otherMenu.classList.remove('active');
                            }
                        }
                    });
                    
                    // Toggle this dropdown
                    dropdown.classList.toggle('active');
                    menu.classList.toggle('active');
                }
            });
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 992) {
            if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
                nav.classList.remove('active');
                body.classList.remove('menu-open');
                
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                closeAllDropdowns();
            }
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && window.innerWidth <= 992) {
            nav.classList.remove('active');
            body.classList.remove('menu-open');
            
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
            closeAllDropdowns();
        }
    });

    // Close menu on link click (mobile)
    document.querySelectorAll('.nav-links li a:not(.dropbtn)').forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 992) {
                nav.classList.remove('active');
                body.classList.remove('menu-open');
                
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                closeAllDropdowns();
            }
        });
    });

    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > 992) {
                nav.classList.remove('active');
                body.classList.remove('menu-open');
                
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                closeAllDropdowns();
            }
        }, 250);
    });

    function closeAllDropdowns() {
        document.querySelectorAll('.dropdown').forEach(drop => {
            drop.classList.remove('active');
        });
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.classList.remove('active');
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
});
    // ================================
    // 2. HERO SLIDER
    // ================================
    function initHeroSlider() {
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.querySelector('.prev');
        const nextBtn = document.querySelector('.next');
        
        // Exit if no slides exist
        if (!slides.length) return;

        let currentSlide = 0;
        let slideInterval;
        const intervalTime = 5000;

        function goToSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[index].classList.add('active');
            if (dots[index]) dots[index].classList.add('active');
            currentSlide = index;
        }

        function nextSlide() {
            const next = (currentSlide + 1) % slides.length;
            goToSlide(next);
        }

        function prevSlide() {
            const prev = (currentSlide - 1 + slides.length) % slides.length;
            goToSlide(prev);
        }

        function startSlider() {
            if (slideInterval) clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, intervalTime);
        }

        function stopSlider() {
            clearInterval(slideInterval);
        }

        function restartSlider() {
            stopSlider();
            startSlider();
        }

        // Event listeners (with existence checks)
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                nextSlide();
                restartSlider();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                prevSlide();
                restartSlider();
            });
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                goToSlide(index);
                restartSlider();
            });
        });

        // Pause on hover
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.addEventListener('mouseenter', stopSlider);
            hero.addEventListener('mouseleave', startSlider);
        }

        // Start slider
        goToSlide(0);
        startSlider();
    }

    // ================================
    // 3. BACK TO TOP BUTTON
    // ================================
    function initBackToTop() {
        const topBtn = document.getElementById('topBtn');
        if (!topBtn) return;

        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                topBtn.style.display = 'block';
            } else {
                topBtn.style.display = 'none';
            }
        });

        topBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ================================
    // 4. SCROLL REVEAL ANIMATIONS
    // ================================
    function initScrollReveal() {
        const revealElements = document.querySelectorAll(
            '.section-title, .why-card, .facility-card, .tool-card, ' +
            '.news-card, .faith-container, .about, .reveal'
        );
        
        if (!revealElements.length) return;

        function revealOnScroll() {
            const windowHeight = window.innerHeight;
            
            revealElements.forEach(el => {
                const elementTop = el.getBoundingClientRect().top;
                if (elementTop < windowHeight - 100) {
                    el.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll(); // Run once on load
    }

    // ================================
    // 5. ACTIVE NAVIGATION HIGHLIGHT
    // ================================
    function initActiveNavHighlight() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
        
        if (!sections.length || !navLinks.length) return;

        window.addEventListener('scroll', function() {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 120;
                if (window.pageYOffset >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        });
    }

    // ================================
    // 6. STICKY HEADER EFFECT
    // ================================
    function initStickyHeader() {
        const header = document.querySelector('header');
        if (!header) return;

        window.addEventListener('scroll', function() {
            if (window.scrollY > 40) {
                header.style.boxShadow = '0 8px 25px rgba(0,0,0,0.18)';
            } else {
                header.style.boxShadow = '0 5px 18px rgba(0,0,0,0.12)';
            }
        });
    }

    // ================================
    // 7. CONTACT FORM VALIDATION
    // ================================
    function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        const successMessage = document.getElementById('formSuccess');

        function validateField(input, errorId, condition) {
            const error = document.getElementById(errorId);
            if (!error) return true;
            
            if (condition) {
                input.classList.add('error');
                error.classList.add('show');
                return false;
            } else {
                input.classList.remove('error');
                error.classList.remove('show');
                return true;
            }
        }

        function validateEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        function submitForm() {
            const btn = form.querySelector('.submit-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                form.style.display = 'none';
                if (successMessage) successMessage.style.display = 'flex';
                
                setTimeout(() => {
                    form.reset();
                    form.style.display = 'flex';
                    if (successMessage) successMessage.style.display = 'none';
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                }, 5000);
            }, 1500);
        }

        // Real-time validation
        if (nameInput) {
            nameInput.addEventListener('blur', function() {
                validateField(this, 'nameError', this.value.trim().length < 2);
            });
        }

        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                validateField(this, 'emailError', !validateEmail(this.value));
            });
        }

        if (subjectInput) {
            subjectInput.addEventListener('blur', function() {
                validateField(this, 'subjectError', this.value.trim().length < 3);
            });
        }

        if (messageInput) {
            messageInput.addEventListener('blur', function() {
                validateField(this, 'messageError', this.value.trim().length < 10);
            });
        }

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const isNameValid = nameInput ? validateField(nameInput, 'nameError', nameInput.value.trim().length < 2) : true;
            const isEmailValid = emailInput ? validateField(emailInput, 'emailError', !validateEmail(emailInput.value)) : true;
            const isSubjectValid = subjectInput ? validateField(subjectInput, 'subjectError', subjectInput.value.trim().length < 3) : true;
            const isMessageValid = messageInput ? validateField(messageInput, 'messageError', messageInput.value.trim().length < 10) : true;

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                submitForm();
            }
        });
    }

    // ================================
    // 8. ADMISSIONS FORM VALIDATION
    // ================================
    function initAdmissionsForm() {
        const form = document.getElementById('applicationForm');
        if (!form) return;

        const requiredFields = [
            'learnerName', 'learnerDOB', 'learnerGender', 'learnerNationality',
            'parentName', 'parentEmail', 'parentPhone', 'parentAddress',
            'applyingGrade', 'academicYear'
        ];

        const fileFields = [
            'birthCert', 'reportForm', 'photo1', 'photo2', 'parentID1'
        ];

        const successMessage = document.getElementById('formSuccess');

        function validateField(input, errorId, condition) {
            const error = document.getElementById(errorId);
            if (!error) return true;
            
            if (condition) {
                input.classList.add('error');
                error.classList.add('show');
                return false;
            } else {
                input.classList.remove('error');
                error.classList.remove('show');
                return true;
            }
        }

        function validateEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        function validateFile(input, errorId) {
            const error = document.getElementById(errorId);
            if (!error) return true;
            
            if (!input.files || input.files.length === 0) {
                input.classList.add('error');
                error.classList.add('show');
                return false;
            } else {
                input.classList.remove('error');
                error.classList.remove('show');
                return true;
            }
        }

        function submitForm() {
            const btn = form.querySelector('.submit-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            btn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                form.style.display = 'none';
                if (successMessage) {
                    successMessage.style.display = 'flex';
                    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                
                setTimeout(() => {
                    form.reset();
                    form.style.display = 'flex';
                    if (successMessage) successMessage.style.display = 'none';
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    
                    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
                    document.querySelectorAll('.error-message.show').forEach(el => el.classList.remove('show'));
                }, 10000);
            }, 2000);
        }

        // Add validation to required fields
        requiredFields.forEach(fieldId => {
            const input = document.getElementById(fieldId);
            if (!input) return;

            const errorId = fieldId + 'Error';
            const event = input.type === 'select-one' ? 'change' : 'blur';
            
            input.addEventListener(event, function() {
                const condition = this.type === 'select-one' ? this.value === '' : this.value.trim().length < 2;
                if (fieldId === 'parentEmail') {
                    validateField(this, errorId, !validateEmail(this.value));
                } else if (fieldId === 'learnerDOB') {
                    validateField(this, errorId, this.value === '');
                } else {
                    validateField(this, errorId, condition);
                }
            });
        });

        // Add validation to file fields
        fileFields.forEach(fieldId => {
            const input = document.getElementById(fieldId);
            if (!input) return;
            
            input.addEventListener('change', function() {
                validateFile(this, fieldId + 'Error');
            });
        });

        // Terms checkbox
        const terms = document.getElementById('terms');
        if (terms) {
            terms.addEventListener('change', function() {
                validateField(this, 'termsError', !this.checked);
            });
        }

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let allValid = true;

            // Validate all required fields
            requiredFields.forEach(fieldId => {
                const input = document.getElementById(fieldId);
                if (!input) return;
                
                const errorId = fieldId + 'Error';
                let isValid = true;
                
                if (fieldId === 'parentEmail') {
                    isValid = validateField(input, errorId, !validateEmail(input.value));
                } else if (fieldId === 'learnerDOB') {
                    isValid = validateField(input, errorId, input.value === '');
                } else if (input.type === 'select-one') {
                    isValid = validateField(input, errorId, input.value === '');
                } else {
                    isValid = validateField(input, errorId, input.value.trim().length < 2);
                }
                
                if (!isValid) allValid = false;
            });

            // Validate file fields
            fileFields.forEach(fieldId => {
                const input = document.getElementById(fieldId);
                if (!input) return;
                
                const isValid = validateFile(input, fieldId + 'Error');
                if (!isValid) allValid = false;
            });

            // Validate terms
            if (terms) {
                const isTermsValid = validateField(terms, 'termsError', !terms.checked);
                if (!isTermsValid) allValid = false;
            }

            if (allValid) {
                submitForm();
            } else {
                const firstError = form.querySelector('.error-message.show');
                if (firstError) {
                    firstError.closest('.form-group').scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    }

    // ================================
    // 9. FACILITIES RENDER
    // ================================
    function initFacilities() {
        const grid = document.getElementById('facilityGrid');
        if (!grid) return;

        const facilities = [
            {
                image: 'l4.jpg',
                title: 'Library',
                description: 'Thousands of books and digital resources.'
            },
            {
                image: 'l5.jpg',
                title: 'Science Laboratory',
                description: 'Modern practical science learning.'
            },
            {
                image: '12.jpeg',
                title: 'ICT Laboratory',
                description: 'Computer lessons for every learner.'
            },
            {
                image: 'l6.jpg',
                title: 'Class Room Sessions',
                description: 'Interactive classroom sessions and more.'
            }
        ];

        grid.innerHTML = facilities.map(facility => `
            <div class="facility-card">
                <img src="${facility.image}" alt="${facility.title}">
                <div class="facility-content">
                    <h3>${facility.title}</h3>
                    <p>${facility.description}</p>
                </div>
            </div>
        `).join('');
    }

    // ================================
    // INITIALIZE ALL FUNCTIONS
    // ================================
    initMobileMenu();
    initHeroSlider();
    initBackToTop();
    initScrollReveal();
    initActiveNavHighlight();
    initStickyHeader();
    initContactForm();
    initAdmissionsForm();
    initFacilities();

}); // End DOMContentLoaded