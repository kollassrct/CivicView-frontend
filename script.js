// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    // Toggle mobile menu
    mobileMenuToggle.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        
        // Change icon based on menu state
        const icon = mobileMenuToggle.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    });

    // Close mobile menu when clicking on links
    const mobileNavLinks = mobileMenu.querySelectorAll('.nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            const icon = mobileMenuToggle.querySelector('i');
            icon.className = 'fas fa-bars';
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideMenu = mobileMenu.contains(event.target);
        const isClickOnToggle = mobileMenuToggle.contains(event.target);
        
        if (!isClickInsideMenu && !isClickOnToggle && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            const icon = mobileMenuToggle.querySelector('i');
            icon.className = 'fas fa-bars';
        }
    });
});

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Complaint cards hover effects
document.addEventListener('DOMContentLoaded', function() {
    const complaintCards = document.querySelectorAll('.complaint-card');
    
    complaintCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Horizontal scroll functionality for mobile complaint types
document.addEventListener('DOMContentLoaded', function() {
    const complaintScroll = document.getElementById('complaintScroll');
    
    if (complaintScroll) {
        // Enable smooth scrolling
        complaintScroll.style.scrollBehavior = 'smooth';
        
        // Add touch support for better mobile experience
        let isDown = false;
        let startX;
        let scrollLeft;
        
        complaintScroll.addEventListener('mousedown', (e) => {
            isDown = true;
            complaintScroll.classList.add('active');
            startX = e.pageX - complaintScroll.offsetLeft;
            scrollLeft = complaintScroll.scrollLeft;
        });
        
        complaintScroll.addEventListener('mouseleave', () => {
            isDown = false;
            complaintScroll.classList.remove('active');
        });
        
        complaintScroll.addEventListener('mouseup', () => {
            isDown = false;
            complaintScroll.classList.remove('active');
        });
        
        complaintScroll.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - complaintScroll.offsetLeft;
            const walk = (x - startX) * 2;
            complaintScroll.scrollLeft = scrollLeft - walk;
        });
    }
});

// Button click handlers
document.addEventListener('DOMContentLoaded', function() {
    // Report Now buttons
    const reportButtons = document.querySelectorAll('button:contains("Report Now"), button:contains("Report an Issue"), button:contains("Start Reporting")');
    
    // Since :contains() is not available in CSS selectors for querySelectorAll, we'll use a different approach
    const allButtons = document.querySelectorAll('button');
    
    allButtons.forEach(button => {
        const buttonText = button.textContent.trim().toLowerCase();
        
        if (buttonText.includes('report') || buttonText.includes('start reporting')) {
            button.addEventListener('click', function() {
                // Navigate to report page
                window.location.href = 'report.html';
            });
        }
        
        if (buttonText.includes('learn more')) {
            button.addEventListener('click', function() {
                // Scroll to complaint types section or show more info
                const complaintSection = document.querySelector('.complaint-types');
                if (complaintSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = complaintSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        }
        
        if (buttonText.includes('subscribe')) {
            button.addEventListener('click', function() {
                const emailInput = this.previousElementSibling;
                const email = emailInput.value.trim();
                
                if (email && isValidEmail(email)) {
                    alert('Thank you for subscribing!');
                    emailInput.value = '';
                } else {
                    alert('Please enter a valid email address.');
                }
            });
        }
    });
});

// Email validation helper function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Newsletter form submission
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const submitButton = newsletterForm.querySelector('button');
        
        // Handle form submission on Enter key
        emailInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                submitButton.click();
            }
        });
    }
});

// Intersection Observer for animations on scroll
document.addEventListener('DOMContentLoaded', function() {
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
    
    // Observe complaint cards for animation
    const complaintCards = document.querySelectorAll('.complaint-card');
    complaintCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Observe feature cards for animation
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// Header scroll effect
document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add shadow when scrolled
        if (scrollTop > 0) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
        }
        
        lastScrollTop = scrollTop;
    });
});

// Console welcome message
console.log('%c🏛️ CIVIVSION - Civic Engagement Platform', 'color: #2563eb; font-size: 16px; font-weight: bold;');
console.log('Welcome to CIVIVSION! This platform empowers communities through technology.');
console.log('Built with vanilla HTML, CSS, and JavaScript for optimal performance.');