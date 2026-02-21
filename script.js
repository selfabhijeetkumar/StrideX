// Product Data
const products = [
    {
        id: 1,
        name: "Velocity Pro X",
        category: "running",
        price: 189.99,
        originalPrice: 229.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Street Style Elite",
        category: "casual",
        price: 129.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500&h=500&fit=crop",
        badge: null
    },
    {
        id: 3,
        name: "Oxford Classic",
        category: "formal",
        price: 249.99,
        originalPrice: 299.99,
        image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500&h=500&fit=crop",
        badge: "Sale"
    },
    {
        id: 4,
        name: "Marathon Runner",
        category: "running",
        price: 159.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&h=500&fit=crop",
        badge: null
    },
    {
        id: 5,
        name: "Canvas Daily",
        category: "casual",
        price: 89.99,
        originalPrice: 119.99,
        image: "https://images.unsplash.com/photo-1520187201347-f62e1a05e620?w=500&h=500&fit=crop",
        badge: "Sale"
    },
    {
        id: 6,
        name: "Executive Luxe",
        category: "formal",
        price: 349.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1613987876445-fcb353cd8e27?w=500&h=500&fit=crop",
        badge: "New"
    },
    {
        id: 7,
        name: "Flex Motion",
        category: "running",
        price: 179.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&h=500&fit=crop",
        badge: null
    },
    {
        id: 8,
        name: "Weekend Comfort",
        category: "casual",
        price: 99.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop",
        badge: null
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('solevault_cart')) || [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartIcon = document.getElementById('cart-icon');
const cartModal = document.getElementById('cart-modal');
const cartOverlay = document.getElementById('cart-overlay');
const cartClose = document.getElementById('cart-close');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const filterButtons = document.querySelectorAll('.filter-btn');
const categoryCards = document.querySelectorAll('.category-card');
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
const newsletterForm = document.getElementById('newsletter-form');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    updateCartCount();
    setupEventListeners();
});

// Render Products
function renderProducts(filter) {
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    productGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="price-current">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="price-original">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to new add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', handleAddToCart);
    });
}

// Add to Cart
function handleAddToCart(e) {
    const productId = parseInt(e.target.dataset.id);
    const product = products.find(p => p.id === productId);
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < 10) {
            existingItem.quantity++;
        } else {
            showToast('Maximum quantity reached!');
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('solevault_cart', JSON.stringify(cart));
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Show Toast
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Render Cart Items
function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div class="cart-item-controls">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                        <button class="remove-item" data-id="${item.id}">🗑️</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Add event listeners
        document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
            btn.addEventListener('click', handleDecreaseQuantity);
        });
        
        document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
            btn.addEventListener('click', handleIncreaseQuantity);
        });
        
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', handleRemoveItem);
        });
    }
    
    updateCartTotal();
}

// Update Cart Total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Handle Increase Quantity
function handleIncreaseQuantity(e) {
    const productId = parseInt(e.target.dataset.id);
    const item = cart.find(i => i.id === productId);
    
    if (item && item.quantity < 10) {
        item.quantity++;
        saveCart();
        updateCartCount();
        renderCartItems();
    } else {
        showToast('Maximum quantity reached!');
    }
}

// Handle Decrease Quantity
function handleDecreaseQuantity(e) {
    const productId = parseInt(e.target.dataset.id);
    const item = cart.find(i => i.id === productId);
    
    if (item && item.quantity > 1) {
        item.quantity--;
        saveCart();
        updateCartCount();
        renderCartItems();
    } else {
        handleRemoveItem(e);
    }
}

// Handle Remove Item
function handleRemoveItem(e) {
    const productId = parseInt(e.target.dataset.id);
    const item = cart.find(i => i.id === productId);
    
    if (item) {
        cart = cart.filter(i => i.id !== productId);
        saveCart();
        updateCartCount();
        renderCartItems();
        showToast(`${item.name} removed from cart`);
    }
}

// Open Cart Modal
function openCartModal() {
    renderCartItems();
    cartModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Cart Modal
function closeCartModal() {
    cartModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart
    cartIcon.addEventListener('click', openCartModal);
    cartClose.addEventListener('click', closeCartModal);
    cartOverlay.addEventListener('click', closeCartModal);
    
    // Filter Buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });
    
    // Category Cards
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterButtons.forEach(btn => btn.classList.remove('active'));
            document.querySelector(`[data-filter="${category}"]`).classList.add('active');
            renderProducts(category);
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Header Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Mobile Menu
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });
    
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });
    
    // Newsletter Form
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        if (email) {
            showToast('Thank you for subscribing!');
            newsletterForm.querySelector('input').value = '';
        }
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Checkout Button
    document.querySelector('.btn-checkout').addEventListener('click', () => {
        if (cart.length > 0) {
            showToast('Proceeding to checkout...');
            // In a real app, this would redirect to checkout
        } else {
            showToast('Your cart is empty!');
        }
    });
}

// Keyboard Accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cartModal.classList.contains('active')) {
        closeCartModal();
    }
});
