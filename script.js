// ===================================
// GOD'S HELPING HANDS - SCRIPT.JS
// Mobile-friendly Navigation & Form Handling
// ===================================

// ===== MOBILE NAVIGATION =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Validate form
        if (!name || !email || !subject || !message) {
            showAlert('Please fill in all required fields!', 'error');
            return;
        }
        
        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showAlert('Please enter a valid email address!', 'error');
            return;
        }
        
        // Simulate form submission (replace with actual API call)
        showAlert('Thank you! Your message has been sent successfully. We will contact you at ' + email + ' soon.', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

// ===== ALERT/NOTIFICATION FUNCTION =====
function showAlert(message, type) {
    // Create alert container
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    // Set alert style
    if (type === 'success') {
        alertDiv.style.backgroundColor = '#4CAF50';
        alertDiv.style.color = '#white';
    } else {
        alertDiv.style.backgroundColor = '#f44336';
        alertDiv.style.color = '#white';
    }
    
    alertDiv.style.padding = '15px 20px';
    alertDiv.style.margin = '20px auto';
    alertDiv.style.maxWidth = '800px';
    alertDiv.style.borderRadius = '8px';
    alertDiv.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '100px';
    alertDiv.style.left = '50%';
    alertDiv.style.transform = 'translateX(-50%)';
    alertDiv.style.zIndex = '10000';
    
    // Add to document
    document.body.appendChild(alertDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ===== ADD TO CART/DONATE FUNCTION (Optional) =====
function addToDonation(amount) {
    showAlert(`Thank you! You've selected to donate $${amount}. Click "Donate Now" to complete your donation.`, 'success');
}

// ===== IMAGE LOAD HANDLER =====
window.addEventListener('load', function() {
    // Add fade-in animation to images
    document.querySelectorAll('img').forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.addEventListener('load', function() {
                this.style.opacity = '1';
            });
        }
    });
    
    // Add fade-in animation to sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            section.style.opacity = '1';
        }, 100);
    });
});

// ===== SCROLL ANIMATION =====
let scrolled = false;

window.addEventListener('scroll', function() {
    if (!scrolled && window.scrollY > 100) {
        scrolled = true;
        document.header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// ===== DONATE BUTTON CLICK HANDLER =====
const donateButtons = document.querySelectorAll('.donate-btn, .hero-donate-btn, .cta-donate-btn');

donateButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Optional: Add donation tracking here
        console.log('Donate button clicked');
    });
});

// ===== VALIDATE PHONE NUMBER (Kenya Format) =====
function validateKenyaPhone(phone) {
    if (!phone) return true; // Allow empty
    
    // Kenya phone pattern: +254-7XX-XXX-XXX or 07XX-XXX-XXX
    const pattern = /^(\+254|0)[7-9][0-9]{2}-[0-9]{3}-[0-9]{3}$/;
    return pattern.test(phone);
}

// =====藏书: CONSOLE LOG (For Development) =====
console.log('🙏 God\'s Helping Hands of Michigan Website Loaded Successfully!');
console.log('Made with ❤️ for charity');

// ===== DOCUMENT READY =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded and parsed');
    
    // Add active class to current page in navigation
    const currentPage = window.location.pathname;
    document.querySelectorAll('.nav-menu a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});