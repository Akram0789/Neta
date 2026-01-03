// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.innerHTML = navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Back to Top Button
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.style.display = 'flex';
    } else {
        backToTop.style.display = 'none';
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Volunteer Form Submission
const volunteerForm = document.getElementById('volunteerForm');

if (volunteerForm) {
    volunteerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(volunteerForm);
        const data = Object.fromEntries(formData);
        
        // You can replace this with actual API call
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Show success message
            alert('Thank you for joining our campaign! We will contact you soon.');
            volunteerForm.reset();
            
            // Send to Google Sheets (optional)
            // await sendToGoogleSheets(data);
            
        } catch (error) {
            alert('Something went wrong. Please try again.');
            console.error('Form submission error:', error);
        }
    });
}

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        // Simple validation
        if (!validateEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Here you would typically send to your server
        console.log('Newsletter subscription:', email);
        
        // Show success
        alert('Thank you for subscribing to our newsletter!');
        newsletterForm.reset();
    });
}

// Email validation function
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Active link highlighting
const sections = document.querySelectorAll('section[id]');

function highlightActiveLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const link = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            if (link) {
                document.querySelectorAll('.nav-menu a').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightActiveLink);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Counter Animation (for statistics if needed)
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const increment = target / 200;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.innerText = Math.ceil(current);
                setTimeout(updateCounter, 10);
            } else {
                counter.innerText = target;
            }
        };
        
        updateCounter();
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            
            // If element has data-target (for counters)
            if (entry.target.classList.contains('counter')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.card, .manifesto-item, .gallery-item').forEach(el => {
    observer.observe(el);
});

// Gallery Lightbox (optional enhancement)
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="close">&times;</span>
            <img src="" alt="">
            <div class="caption"></div>
        </div>
    `;
    document.body.appendChild(lightbox);
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('img').src;
            const caption = item.querySelector('.gallery-overlay h4').textContent;
            
            lightbox.querySelector('img').src = imgSrc;
            lightbox.querySelector('.caption').textContent = caption;
            lightbox.style.display = 'flex';
        });
    });
    
    lightbox.querySelector('.close').addEventListener('click', () => {
        lightbox.style.display = 'none';
    });
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });
}

// Initialize lightbox if gallery exists
if (document.querySelector('.gallery')) {
    initGalleryLightbox();
}

// Add lightbox styles
const lightboxStyles = `
    .lightbox {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        z-index: 1001;
        align-items: center;
        justify-content: center;
        padding: 20px;
    }
    
    .lightbox-content {
        position: relative;
        max-width: 90%;
        max-height: 90%;
    }
    
    .lightbox-content img {
        width: 100%;
        height: auto;
        border-radius: 8px;
    }
    
    .lightbox .close {
        position: absolute;
        top: -40px;
        right: 0;
        color: white;
        font-size: 2rem;
        cursor: pointer;
    }
    
    .lightbox .caption {
        color: white;
        text-align: center;
        padding: 10px;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = lightboxStyles;
document.head.appendChild(styleSheet);

// WhatsApp Integration (optional)
function initWhatsAppIntegration() {
    const whatsappBtn = document.querySelector('.whatsapp-float');
    
    if (!whatsappBtn) {
        const floatBtn = document.createElement('a');
        floatBtn.href = 'https://wa.me/1234567890?text=Hi,%20I%20want%20to%20know%20more%20about%20your%20campaign';
        floatBtn.className = 'whatsapp-float';
        floatBtn.target = '_blank';
        floatBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
        floatBtn.setAttribute('aria-label', 'Chat on WhatsApp');
        document.body.appendChild(floatBtn);
        
        // Add styles
        const whatsappStyles = `
            .whatsapp-float {
                position: fixed;
                bottom: 90px;
                right: 30px;
                width: 60px;
                height: 60px;
                background: #25D366;
                color: white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
                font-size: 1.8rem;
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
                z-index: 999;
                transition: all 0.3s ease;
            }
            
            .whatsapp-float:hover {
                background: #128C7E;
                transform: scale(1.1);
            }
        `;
        
        const wsStyle = document.createElement('style');
        wsStyle.textContent = whatsappStyles;
        document.head.appendChild(wsStyle);
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    highlightActiveLink();
    initWhatsAppIntegration();
});

// PWA Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('SW registered:', registration);
        }).catch(error => {
            console.log('SW registration failed:', error);
        });
    });
}