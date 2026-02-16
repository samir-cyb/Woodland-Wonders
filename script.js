// Page Transitions
document.addEventListener('DOMContentLoaded', function() {
    // Activate page transition
    const pageTransition = document.querySelector('.page-transition');
    if (pageTransition) {
        setTimeout(() => {
            pageTransition.classList.add('active');
        }, 100);
    }
    
    // Initialize all components
    initNavigation();
    initProductSlider();
    initModals();
    initProductFilters();
    initFavorites();
    initComparison();
    initContactForm();
    initNewsletterForm();
    initScrollEffects();
    initParallax();
    initAnimations();
});

// Navigation
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const header = document.querySelector('header');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });
}

// Product Slider
function initProductSlider() {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');
    
    if (!slider || !slides.length) return;
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    // Auto slide
    let slideInterval = setInterval(nextSlide, 5000);
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slideCount;
        updateSlider();
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        updateSlider();
    }
    
    function updateSlider() {
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    // Event listeners
    if (prevBtn) prevBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        prevSlide();
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    if (nextBtn) nextBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        nextSlide();
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    // Pause on hover
    slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
    slider.addEventListener('mouseleave', () => slideInterval = setInterval(nextSlide, 5000));
}

// Modals
function initModals() {
    // Order Now Modal
    const orderButtons = document.querySelectorAll('.order-now-btn');
    const orderModal = document.getElementById('order-modal');
    const closeOrderModal = document.querySelector('.close-order-modal');
    
    orderButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card, .product-grid-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.product-price, .product-grid-price').textContent;
            
            // Set product details in modal
            document.getElementById('modal-product-name').textContent = productName;
            document.getElementById('modal-product-price').textContent = productPrice;
            
            // Calculate delivery and total
            const price = parseFloat(productPrice.replace(/[^0-9.]/g, ''));
            const deliveryCost = price > 500 ? 0 : 50; // Free delivery for orders over $500
            const totalCost = price + deliveryCost;
            
            document.getElementById('delivery-cost').textContent = `$${deliveryCost.toFixed(2)}`;
            document.getElementById('total-cost').textContent = `$${totalCost.toFixed(2)}`;
            
            // Show modal
            orderModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });
    
    // View Details Modal
    const viewDetailsButtons = document.querySelectorAll('.view-details-btn');
    const detailsModal = document.getElementById('details-modal');
    const closeDetailsModal = document.querySelector('.close-details-modal');
    
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card, .product-grid-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.product-price, .product-grid-price').textContent;
            const productDescription = productCard.querySelector('p').textContent;
            const productImage = productCard.querySelector('img').src;
            
            // Set product details in modal
            document.getElementById('details-product-name').textContent = productName;
            document.getElementById('details-product-price').textContent = productPrice;
            document.getElementById('details-product-description').textContent = productDescription;
            
            // Set product images (in a real app, you'd have multiple images)
            const productImages = document.getElementById('product-images');
            productImages.innerHTML = `
                <div class="product-main-image">
                    <img src="${productImage}" alt="${productName}">
                </div>
                <div class="product-thumbnails">
                    <img src="${productImage}" alt="${productName}" class="active">
                    <img src="${productImage}" alt="${productName}">
                    <img src="${productImage}" alt="${productName}">
                </div>
            `;
            
            // Show modal
            detailsModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close modals
    if (closeOrderModal) {
        closeOrderModal.addEventListener('click', () => {
            orderModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    if (closeDetailsModal) {
        closeDetailsModal.addEventListener('click', () => {
            detailsModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            orderModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (e.target === detailsModal) {
            detailsModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Order now from details modal
    const detailsOrderBtn = document.getElementById('details-order-btn');
    if (detailsOrderBtn) {
        detailsOrderBtn.addEventListener('click', () => {
            detailsModal.style.display = 'none';
            orderModal.style.display = 'flex';
        });
    }
}

// Product Filters
function initProductFilters() {
    const searchInput = document.getElementById('product-search');
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const productCards = document.querySelectorAll('.product-grid-card');
    
    if (!searchInput || !productCards.length) return;
    
    function filterProducts() {
        const searchTerm = searchInput.value.toLowerCase();
        const categoryValue = categoryFilter.value;
        const priceValue = priceFilter.value;
        
        productCards.forEach(card => {
            const productName = card.querySelector('h3').textContent.toLowerCase();
            const productCategory = card.getAttribute('data-category');
            const productPrice = parseFloat(card.querySelector('.product-grid-price').textContent.replace(/[^0-9.]/g, ''));
            
            let matchesSearch = productName.includes(searchTerm);
            let matchesCategory = categoryValue === 'all' || productCategory === categoryValue;
            let matchesPrice = true;
            
            if (priceValue !== 'all') {
                const [min, max] = priceValue.split('-').map(Number);
                matchesPrice = productPrice >= min && productPrice <= max;
            }
            
            if (matchesSearch && matchesCategory && matchesPrice) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    searchInput.addEventListener('input', filterProducts);
    if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
    if (priceFilter) priceFilter.addEventListener('change', filterProducts);
}

// Favorites
function initFavorites() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    
    favoriteButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('active');
            
            // Toggle icon
            const icon = this.querySelector('i');
            if (this.classList.contains('active')) {
                icon.classList.remove('far', 'fa-heart');
                icon.classList.add('fas', 'fa-heart');
            } else {
                icon.classList.remove('fas', 'fa-heart');
                icon.classList.add('far', 'fa-heart');
            }
            
            // In a real app, you would save to localStorage or send to server
            const productId = this.closest('.product-grid-card').getAttribute('data-id');
            const isFavorite = this.classList.contains('active');
            
            // Save to localStorage for demo purposes
            let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            
            if (isFavorite) {
                if (!favorites.includes(productId)) {
                    favorites.push(productId);
                }
            } else {
                favorites = favorites.filter(id => id !== productId);
            }
            
            localStorage.setItem('favorites', JSON.stringify(favorites));
            
            // Show notification
            showNotification(isFavorite ? 'Added to favorites' : 'Removed from favorites');
        });
    });
    
    // Load favorites from localStorage
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favoriteButtons.forEach(button => {
        const productId = button.closest('.product-grid-card').getAttribute('data-id');
        if (favorites.includes(productId)) {
            button.classList.add('active');
            const icon = button.querySelector('i');
            icon.classList.remove('far', 'fa-heart');
            icon.classList.add('fas', 'fa-heart');
        }
    });
}

// Product Comparison
function initComparison() {
    const compareCheckboxes = document.querySelectorAll('.compare-checkbox');
    const comparisonSection = document.querySelector('.comparison-section');
    const clearComparisonBtn = document.querySelector('.clear-comparison');
    const comparisonProducts = document.querySelector('.comparison-products');
    
    let comparedProducts = [];
    
    compareCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const productCard = this.closest('.product-grid-card');
            const productId = productCard.getAttribute('data-id');
            
            if (this.checked) {
                if (comparedProducts.length < 3) {
                    comparedProducts.push({
                        id: productId,
                        name: productCard.querySelector('h3').textContent,
                        price: productCard.querySelector('.product-grid-price').textContent,
                        description: productCard.querySelector('p').textContent,
                        image: productCard.querySelector('img').src,
                        category: productCard.getAttribute('data-category'),
                        dimensions: productCard.getAttribute('data-dimensions') || 'N/A',
                        material: productCard.getAttribute('data-material') || 'Solid Wood',
                        weight: productCard.getAttribute('data-weight') || 'N/A'
                    });
                } else {
                    this.checked = false;
                    showNotification('You can compare up to 3 products only');
                    return;
                }
            } else {
                comparedProducts = comparedProducts.filter(product => product.id !== productId);
            }
            
            updateComparisonSection();
        });
    });
    
    function updateComparisonSection() {
        if (comparedProducts.length > 0) {
            comparisonSection.classList.add('active');
            
            // Update comparison products
            comparisonProducts.innerHTML = '';
            
            comparedProducts.forEach(product => {
                const comparisonProduct = document.createElement('div');
                comparisonProduct.className = 'comparison-product';
                comparisonProduct.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <div class="comparison-details">
                        <div class="comparison-detail">
                            <span>Price:</span>
                            <span>${product.price}</span>
                        </div>
                        <div class="comparison-detail">
                            <span>Material:</span>
                            <span>${product.material}</span>
                        </div>
                        <div class="comparison-detail">
                            <span>Dimensions:</span>
                            <span>${product.dimensions}</span>
                        </div>
                        <div class="comparison-detail">
                            <span>Weight:</span>
                            <span>${product.weight}</span>
                        </div>
                    </div>
                `;
                
                comparisonProducts.appendChild(comparisonProduct);
            });
        } else {
            comparisonSection.classList.remove('active');
        }
    }
    
    if (clearComparisonBtn) {
        clearComparisonBtn.addEventListener('click', () => {
            comparedProducts = [];
            compareCheckboxes.forEach(checkbox => checkbox.checked = false);
            updateComparisonSection();
            showNotification('Comparison cleared');
        });
    }
}

// Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // In a real app, you would send this to your server
            // For demo purposes, we'll just show a success message
            showNotification('Your message has been sent successfully! We will get back to you soon.');
            
            // Reset form
            this.reset();
        });
    }
}

// Newsletter Form
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email) {
                // In a real app, you would send this to your server
                showNotification('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            }
        });
    }
}

// Scroll Effects
function initScrollEffects() {
    // Reveal elements on scroll
    const revealElements = document.querySelectorAll('.feature-card, .service-card, .about-image, .product-grid-card');
    
    const revealOnScroll = () => {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state
    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Check on scroll
    window.addEventListener('scroll', revealOnScroll);
    // Check on load
    revealOnScroll();
}

// Parallax Effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const rate = scrolled * -0.5;
            element.style.transform = `translate3d(0px, ${rate}px, 0px)`;
        });
    });
}

// Animations
function initAnimations() {
    // Add any additional animations here
}

// Notification System
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        transform: translateX(150%);
        transition: transform 0.3s ease;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// WhatsApp and Messenger Integration
function initSocialIntegration() {
    // WhatsApp order function
    window.orderViaWhatsApp = function(productName, totalCost) {
        const message = `Hello, I would like to order: ${productName} for ${totalCost}.`;
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/1234567890?text=${encodedMessage}`, '_blank');
    };
    
    // Messenger order function
    window.orderViaMessenger = function(productName, totalCost) {
        const message = `Hello, I would like to order: ${productName} for ${totalCost}.`;
        // In a real app, you would use Facebook Messenger SDK
        alert(`Messenger integration would send: ${message}`);
    };
}

// Initialize social integration
initSocialIntegration();