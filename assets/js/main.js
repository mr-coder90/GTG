// ===== Mobile Menu Toggle =====
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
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
});

// ===== Product Gallery Functionality =====
class ProductGallery {
    constructor() {
        this.currentIndex = 0;
        this.images = [
            'assets/images/perfume1.jpg',
            'assets/images/perfume2.png',
            'assets/images/perfume3.png',
            'assets/images/perfume4.jpg'
        ];
        this.init();
    }

    init() {
        this.mainImage = document.getElementById('mainImage');
        this.indicators = document.querySelectorAll('.indicator');
        this.thumbnails = document.querySelectorAll('.thumbnail');
        this.thumbnailGallery = document.querySelector('.thumbnail-gallery');
        this.prevBtn = document.querySelector('.gallery-arrow.prev');
        this.nextBtn = document.querySelector('.gallery-arrow.next');

        if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.previousImage());
        if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.nextImage());

        this.indicators.forEach(indicator => {
            indicator.addEventListener('click', (e) => {
                this.currentIndex = parseInt(e.target.dataset.index);
                this.updateGallery();
            });
        });

        this.thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', (e) => {
                this.currentIndex = parseInt(e.target.dataset.index);
                this.updateGallery();
            });
        });
    }

    updateGallery() {
        // Update main image
        if (this.mainImage) {
            this.mainImage.src = this.images[this.currentIndex];
        }

        // Update indicators
        this.indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentIndex);
        });

        // Update thumbnails
        this.thumbnails.forEach((thumbnail, index) => {
            thumbnail.classList.toggle('active', parseInt(thumbnail.dataset.index) === this.currentIndex);
        });

        // Scroll thumbnail gallery to show active thumbnail
        this.scrollThumbnailGallery();
    }

    scrollThumbnailGallery() {
        if (!this.thumbnailGallery) return;

        // Find the first active thumbnail
        const activeThumbnail = this.thumbnailGallery.querySelector('.thumbnail.active');
        if (activeThumbnail) {
            activeThumbnail.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });
        }
    }

    nextImage() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateGallery();
    }

    previousImage() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateGallery();
    }
}

// Initialize product gallery
const gallery = new ProductGallery();

// ===== Radio Button & Add to Cart Functionality =====
class ProductSelector {
    constructor() {
        this.fragrances = ['Fragrance', 'Lavender', 'Rose'];
        this.purchaseTypes = ['Single Subscription', 'Double Subscription'];
        this.baseUrl = 'https://example.com/cart/add?';
        this.init();
    }

    init() {
        this.fragranceRadios = document.querySelectorAll('input[name="fragrance"]');
        this.subscriptionRadios = document.querySelectorAll('input[name="subscription"]');
        this.addToCartBtn = document.getElementById('addToCartBtn');
        this.singleSubscription = document.getElementById('singleSubscription');
        this.doubleSubscription = document.getElementById('doubleSubscription');

        // Add change listeners to radios
        this.fragranceRadios.forEach(radio => {
            radio.addEventListener('change', () => this.updateAddToCartLink());
        });

        this.subscriptionRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                this.updateSubscriptionDetails();
                this.updateAddToCartLink();
            });
        });

        // Initialize
        this.updateSubscriptionDetails();
        this.updateAddToCartLink();
    }

    getSelectedFragrance() {
        const selected = document.querySelector('input[name="fragrance"]:checked');
        return selected ? selected.value : 'fragrance1';
    }

    getSelectedSubscription() {
        const selected = document.querySelector('input[name="subscription"]:checked');
        return selected ? selected.value : 'single';
    }

    updateSubscriptionDetails() {
        const isDouble = this.getSelectedSubscription() === 'double';

        if (this.singleSubscription && this.doubleSubscription) {
            if (isDouble) {
                this.singleSubscription.classList.add('hidden');
                this.singleSubscription.classList.remove('visible');
                this.doubleSubscription.classList.remove('hidden');
                this.doubleSubscription.classList.add('visible');
            } else {
                this.singleSubscription.classList.remove('hidden');
                this.singleSubscription.classList.add('visible');
                this.doubleSubscription.classList.add('hidden');
                this.doubleSubscription.classList.remove('visible');
            }
        }
    }

    generateCartLink() {
        const fragrance = this.getSelectedFragrance();
        const subscription = this.getSelectedSubscription();
        
        // Generate unique variant ID based on selections (1-9 variations)
        const fragranceIndex = parseInt(fragrance.replace('fragrance', '')) || 1; // 1-3
        const subscriptionIndex = subscription === 'double' ? 2 : 1; // 1-2
        
        // Create variant ID: 1-9 combinations
        const variantId = (fragranceIndex - 1) * 2 + subscriptionIndex;
        
        // Build URL with parameters
        const params = new URLSearchParams({
            'product': 'gtg-perfume',
            'fragrance': fragrance,
            'subscription': subscription,
            'variant': variantId
        });

        return `${this.baseUrl}${params.toString()}`;
    }

    updateAddToCartLink() {
        if (this.addToCartBtn) {
            const link = this.generateCartLink();
            this.addToCartBtn.href = link;
            
            // Update button text with selected options
            const fragrance = this.getSelectedFragrance();
            const subscription = this.getSelectedSubscription();
            
            let buttonText = 'Add to Cart';
            const fragmentName = fragrance === 'fragrance1' ? 'Standard' : (fragrance === 'fragrance2' ? 'Lavender' : 'Rose');
            const subText = subscription === 'double' ? 'Double' : 'Single';
            
            this.addToCartBtn.textContent = `Add to Cart - ${fragmentName} (${subText})`;
        }
    }
}

// Initialize product selector
const productSelector = new ProductSelector();

// ===== Collection Expandable Items =====
class CollectionExpander {
    constructor() {
        this.init();
    }

    init() {
        const collectionItems = document.querySelectorAll('.collection-item');
        
        collectionItems.forEach((item, index) => {
            const expandBtn = item.querySelector('.expand-btn');
            const description = item.querySelector('.collection-desc');

            if (expandBtn && description) {
                // First item is expanded by default
                if (index === 0) {
                    expandBtn.textContent = '−';
                    item.classList.remove('collapsed');
                } else {
                    item.classList.add('collapsed');
                }

                expandBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const isCollapsed = item.classList.contains('collapsed');
                    
                    if (isCollapsed) {
                        item.classList.remove('collapsed');
                        expandBtn.textContent = '−';
                    } else {
                        item.classList.add('collapsed');
                        expandBtn.textContent = '+';
                    }
                });
            }
        });
    }
}

// Initialize collection expander
const collectionExpander = new CollectionExpander();

// ===== Statistics Counter Animation =====
class StatisticsCounter {
    constructor() {
        this.hasAnimated = false;
        this.init();
    }

    init() {
        this.statsSection = document.querySelector('.stats-section');
        
        if (!this.statsSection) return;

        // Use Intersection Observer to trigger animation when section comes into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.hasAnimated = true;
                    this.animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        observer.observe(this.statsSection);
    }

    animateCounters() {
        const counters = document.querySelectorAll('.stat-counter');
        const duration = 2000; // 2 seconds
        const frameRate = 50; // Update every 20ms

        counters.forEach(counter => {
            const target = parseInt(counter.dataset.target);
            const increment = target / (duration / frameRate);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                
                if (current >= target) {
                    counter.textContent = target;
                } else {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                }
            };

            updateCounter();
        });
    }
}

// Initialize statistics counter
const statisticsCounter = new StatisticsCounter();

// ===== Smooth Scroll Enhancement =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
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

// ===== Lazy Loading Image Enhancement =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ===== Add Touch Support for Gallery =====
class TouchGallery {
    constructor() {
        this.startX = 0;
        this.endX = 0;
        this.init();
    }

    init() {
        const galleryMain = document.querySelector('.gallery-main');
        if (!galleryMain) return;

        galleryMain.addEventListener('touchstart', (e) => {
            this.startX = e.changedTouches[0].screenX;
        }, false);

        galleryMain.addEventListener('touchend', (e) => {
            this.endX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, false);
    }

    handleSwipe() {
        const swipeThreshold = 50;
        const diff = this.startX - this.endX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left, show next image
                gallery.nextImage();
            } else {
                // Swiped right, show previous image
                gallery.previousImage();
            }
        }
    }
}

// Initialize touch gallery
const touchGallery = new TouchGallery();

// ===== Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
    if (document.querySelector('.gallery-main:hover')) {
        if (e.key === 'ArrowLeft') {
            gallery.previousImage();
        } else if (e.key === 'ArrowRight') {
            gallery.nextImage();
        }
    }
});

// ===== Add to Cart Click Handler =====
document.addEventListener('DOMContentLoaded', () => {
    const addToCartBtn = document.getElementById('addToCartBtn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', (e) => {
            // For demo, prevent actual navigation and show confirmation
            if (addToCartBtn.href.includes('example.com')) {
                e.preventDefault();
                const fragrance = productSelector.getSelectedFragrance();
                const subscription = productSelector.getSelectedSubscription();
                console.log('Added to cart:', {
                    fragrance,
                    subscription,
                    cartLink: addToCartBtn.href
                });
                // You can show a toast notification here
                alert('Product added to cart!');
            }
        });
    }
});

console.log('✓ All interactive features initialized successfully');
