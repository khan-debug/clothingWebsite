// ==========================================
// LUXE ATELIER - Interactive JavaScript
// ==========================================

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
    initializeMobileMenu();
    initializeProductFilters();
    initializeColorSwap();
    initializeContactForm();
});

// ==========================================
// Shopping Cart Functionality
// ==========================================

function initializeCart() {
    // Load cart count from localStorage
    const cartCount = localStorage.getItem('cartCount') || 0;
    updateCartDisplay(cartCount);
}

function addToCart(productName, price) {
    // Get current cart count
    let cartCount = parseInt(localStorage.getItem('cartCount') || 0);

    // Get existing cart items
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');

    // Add new item
    cartItems.push({
        name: productName,
        price: price,
        timestamp: Date.now()
    });

    // Update localStorage
    cartCount++;
    localStorage.setItem('cartCount', cartCount);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));

    // Update display
    updateCartDisplay(cartCount);

    // Show feedback
    showCartFeedback(productName);
}

function updateCartDisplay(count) {
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(element => {
        element.textContent = count;
    });
}

function showCartFeedback(productName) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #000;
        color: #fff;
        padding: 1rem 2rem;
        border-radius: 4px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = `Added "${productName}" to cart`;
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// Mobile Menu Toggle
// ==========================================

function initializeMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');

            // Animate hamburger icon
            const spans = hamburger.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}

// ==========================================
// Product Filters (Shop Page)
// ==========================================

function initializeProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');

                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                // Filter products
                productCards.forEach(card => {
                    const category = card.getAttribute('data-category');

                    if (filter === 'all' || category === filter) {
                        card.classList.remove('hidden');
                        // Fade in animation
                        card.style.animation = 'fadeIn 0.5s ease';
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }
}

// Add fade in animation
const filterStyle = document.createElement('style');
filterStyle.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(filterStyle);

// ==========================================
// Color Swap (Product Images)
// ==========================================

function initializeColorSwap() {
    const colorDots = document.querySelectorAll('.color-dot');

    colorDots.forEach(dot => {
        dot.addEventListener('click', function() {
            const newImage = this.getAttribute('data-image');
            const productCard = this.closest('.product-card');
            const productImage = productCard.querySelector('.product-image img');

            if (newImage && productImage) {
                // Add fade effect
                productImage.style.opacity = '0.5';

                setTimeout(() => {
                    productImage.src = newImage;
                    productImage.style.opacity = '1';
                }, 200);
            }

            // Update active color dot
            const parentColors = this.parentElement;
            parentColors.querySelectorAll('.color-dot').forEach(d => {
                d.style.border = 'none';
            });
            this.style.border = '2px solid #D4AF37';
        });
    });
}

// ==========================================
// Contact Form Submission
// ==========================================

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;

            // Validate
            if (!name || !email || !message) {
                showFormMessage('Please fill in all required fields.', 'error');
                return;
            }

            // Simulate form submission
            const formMessage = document.getElementById('formMessage');
            formMessage.textContent = 'Sending...';
            formMessage.className = 'form-message';
            formMessage.style.display = 'block';

            // Simulate API call
            setTimeout(() => {
                showFormMessage('Thank you for your message! We will get back to you soon.', 'success');
                contactForm.reset();

                // Remove floating labels
                const inputs = contactForm.querySelectorAll('input, textarea');
                inputs.forEach(input => {
                    input.value = '';
                });
            }, 1500);
        });

        // Add placeholder attribute for label animation
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.setAttribute('placeholder', ' ');
        });
    }
}

function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';

        if (type === 'success') {
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }
}

// ==========================================
// Smooth Scroll for Anchor Links
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#cart') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ==========================================
// Scroll Animations (Optional Enhancement)
// ==========================================

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements with fade-in class
    const animatedElements = document.querySelectorAll('.product-card, .category-card, .value-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize scroll animations
initializeScrollAnimations();

// ==========================================
// Debug: Clear Cart (for development)
// ==========================================

// Uncomment to reset cart during development:
// localStorage.removeItem('cartCount');
// localStorage.removeItem('cartItems');
