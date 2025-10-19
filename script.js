document.addEventListener('DOMContentLoaded', () => {
    // Check if ALL_PRODUCTS is defined (from products.js)
    const hasProductList = typeof ALL_PRODUCTS !== 'undefined';
    if (!hasProductList) {
        console.warn("ALL_PRODUCTS list not found. This is normal for pages that don't load products.js.");
    }

    // Initialize Feather Icons
    feather.replace();

    // --- State Management ---
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    let selectedSize = null;
    let selectedStock = 0;
    
    // --- DOM Elements ---
    const mobileSidebar = document.getElementById('mobileSidebar');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const openMobileSidebarBtn = document.getElementById('openMobileSidebar');
    const closeMobileSidebarBtn = document.getElementById('closeMobileSidebar');

    const cartModal = document.getElementById('cartModal');
    const cartOverlay = cartModal?.querySelector('.cart-overlay');
    const cartButtons = document.querySelectorAll('.cart-button');
    const closeCartButtons = document.querySelectorAll('.close-cart-btn');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartSubtotalEl = document.getElementById('cartSubtotal');
    const checkoutBtnInModal = cartModal?.querySelector('.checkout-btn');
    const cartCountEls = document.querySelectorAll('.cart-count');
    const wishlistCountEls = document.querySelectorAll('.wishlist-count');

    const toastEl = document.getElementById('toast');

    // --- START: Added Quick View Elements ---
    const quickViewModal = document.getElementById('quickViewModal');
    const quickViewOverlay = document.getElementById('quickViewOverlay');
    const closeQuickViewBtn = document.getElementById('closeQuickViewBtn');
    const quickViewContent = document.getElementById('quickViewContent');
    // --- END: Added Quick View Elements ---

    // --- UI Modals & Sidebars ---
    const openSidebar = () => {
        if (!mobileSidebar || !mobileOverlay) return;
        mobileSidebar.classList.remove('-translate-x-full');
        mobileOverlay.classList.remove('hidden');
    };
    const closeSidebar = () => {
        if (!mobileSidebar || !mobileOverlay) return;
        mobileSidebar.classList.add('-translate-x-full');
        mobileOverlay.classList.add('hidden');
    };

    openMobileSidebarBtn?.addEventListener('click', openSidebar);
    closeMobileSidebarBtn?.addEventListener('click', closeSidebar);
    mobileOverlay?.addEventListener('click', closeSidebar);

    const openCart = () => {
        if (!cartModal) return;
        cartModal.classList.remove('hidden');
        renderCart();
    };
    const closeCart = () => {
        if (!cartModal) return;
        cartModal.classList.add('hidden');
    };

    cartButtons.forEach(btn => btn.addEventListener('click', openCart));
    closeCartButtons.forEach(btn => btn.addEventListener('click', closeCart));
    cartOverlay?.addEventListener('click', closeCart);

    // --- START: Added Quick View Functions ---
    const openQuickView = () => {
        if (!quickViewModal) return;
        quickViewModal.classList.remove('hidden');
        feather.replace(); // Ensure new icons (like 'x') are rendered
    };
    
    const closeQuickView = () => {
        if (!quickViewModal) return;
        quickViewModal.classList.add('hidden');
        // Clear global state when closing
        selectedSize = null;
        selectedStock = 0;
    };

    closeQuickViewBtn?.addEventListener('click', closeQuickView);
    quickViewOverlay?.addEventListener('click', closeQuickView);
    // --- END: Added Quick View Functions ---

    // --- Cart Functionality ---
    const updateCart = () => {
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateCartCount();
    };

    // --- MODIFIED 'renderCart' FUNCTION ---
    const renderCart = () => {
        if (!cartItemsContainer) return;
        cartItemsContainer.innerHTML = '';

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="text-gray-500 text-center py-10">Your cart is empty.</p>';
            if(cartSubtotalEl) cartSubtotalEl.textContent = '$0.00';
            
            if (checkoutBtnInModal) {
                checkoutBtnInModal.disabled = true;
                checkoutBtnInModal.classList.add('opacity-50', 'cursor-not-allowed');
            }

            return;
        }

        if (checkoutBtnInModal) {
            checkoutBtnInModal.disabled = false;
            checkoutBtnInModal.classList.remove('opacity-50', 'cursor-not-allowed');
        }

        let subtotal = 0;
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'flex mb-4 pb-4 border-b last:border-b-0 last:mb-0 last:pb-0';
            itemElement.innerHTML = `
                <div class="flex-shrink-0">
                    <img src="${item.image}" alt="${item.name}" class="h-20 w-20 rounded-lg object-cover">
                </div>
                <div class="ml-4 flex-grow">
                    <h4 class="font-medium text-gray-800">${item.name}</h4>
                    <p class="text-gray-600 text-sm">Price: $${item.price.toFixed(2)}</p>
                    ${item.size ? `<p class="text-gray-500 text-xs">Size: ${item.size}</p>` : ''}
                    <div class="flex justify-between items-center mt-2">
                        <div class="flex items-center border rounded-lg">
                            <button class="px-2 py-1 text-gray-600 hover:bg-gray-100 update-quantity-btn" data-id="${item.id}" data-size="${item.size || ''}" data-change="-1">-</button>
                            <span class="px-3 text-sm">${item.quantity}</span>
                            <button class="px-2 py-1 text-gray-600 hover:bg-gray-100 update-quantity-btn" data-id="${item.id}" data-size="${item.size || ''}" data-change="1">+</button>
                        </div>
                        <button class="remove-from-cart-btn text-red-500 hover:text-red-700" data-id="${item.id}" data-size="${item.size || ''}"><i data-feather="trash-2" class="w-5 h-5"></i></button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
            subtotal += item.price * item.quantity;
        });

        if(cartSubtotalEl) cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        feather.replace();
    };
    // --- END OF MODIFIED FUNCTION ---

    const updateCartCount = () => {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEls.forEach(el => el.textContent = totalItems);
    };

    // --- UPGRADED 'showToast' FUNCTION ---
    const showToast = (message, type = 'success') => {
        if (!toastEl) return;

        // Remove previous color classes
        toastEl.classList.remove('bg-green-500', 'bg-red-500');

        // Add the correct color class based on type
        if (type === 'success') {
            toastEl.classList.add('bg-green-500');
        } else if (type === 'error') {
            toastEl.classList.add('bg-red-500');
        }

        toastEl.textContent = message;

        // --- START: THIS IS THE NEW FIX ---
        // Remove the 'hidden' classes and add the 'visible' classes
        toastEl.classList.remove('opacity-0', '-translate-y-5');
        toastEl.classList.add('opacity-100', 'translate-y-0');
        // --- END: THIS IS THE NEW FIX ---

        setTimeout(() => {
            // Remove the 'visible' classes and add the 'hidden' classes back
            toastEl.classList.remove('opacity-100', 'translate-y-0');
            toastEl.classList.add('opacity-0', '-translate-y-5');
        }, 3000);
    };
    // --- START: NEW Quick View Populate Function ---
    const populateQuickView = (productId) => {
        const product = ALL_PRODUCTS.find(p => p.id === productId);
        if (!product) return;

        // Reset global state
        selectedSize = null;
        selectedStock = 0;

        // Find modal elements
        const modal = document.getElementById('quickViewModal');
        const container = modal.querySelector('[data-product-container]');
        
        // Set data on the container for the cart logic
        container.dataset.id = product.id;
        container.dataset.name = product.name;
        container.dataset.price = product.price;
        container.dataset.image = product.image;
        
        // Populate simple fields
        document.getElementById('quickViewBrand').textContent = product.brand;
        document.getElementById('quickViewName').textContent = product.name;
        document.getElementById('quickViewDescription').textContent = product.description;
        document.getElementById('quickViewMainImage').src = product.imageGallery[0];
        
        // Populate Price
        let priceHtml = `<span class="text-4xl font-bold text-indigo-600">$${product.price.toFixed(2)}</span>`;
        if (product.originalPrice) {
            priceHtml = `<div class="flex items-center gap-4"><span class="text-4xl font-bold text-indigo-600">$${product.price.toFixed(2)}</span><span class="text-2xl text-gray-500 line-through">$${product.originalPrice.toFixed(2)}</span></div>`;
        }
        document.getElementById('quickViewPrice').innerHTML = priceHtml;
        
        // Populate Image Gallery
        const gallery = document.getElementById('quickViewGallery');
        gallery.innerHTML = '';
        product.imageGallery.forEach((img, index) => {
            gallery.innerHTML += `
                <div class="bg-white rounded-lg shadow-sm cursor-pointer border-2 ${index === 0 ? 'border-indigo-500' : 'border-transparent'}" 
                     onclick="document.getElementById('quickViewMainImage').src='${img}'; document.querySelectorAll('#quickViewGallery > div').forEach(el => el.classList.remove('border-indigo-500')); this.classList.add('border-indigo-500');">
                    <img src="${img}" alt="Thumbnail ${index + 1}" class="w-full h-full object-cover rounded-md">
                </div>
            `;
        });
        
        // Populate Size Selector
        const sizeSelector = document.getElementById('quickViewSizeSelector');
        sizeSelector.innerHTML = '';
        sizeSelector.classList.remove('ring-2', 'ring-red-500'); // Clear errors
        
        product.sizes.forEach(sizeObj => {
            const disabled = sizeObj.stock <= 0;
            const classes = disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100';
            sizeSelector.innerHTML += `<button data-size="${sizeObj.size}" data-stock="${sizeObj.stock}" class="size-btn h-12 w-12 flex items-center justify-center rounded-lg border bg-white text-gray-700 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 ${classes}" ${disabled ? 'disabled' : ''}>${sizeObj.size}</button>`;
        });

        // Add event listeners for these *new* size buttons
        sizeSelector.querySelectorAll('.size-btn').forEach(button => {
            button.addEventListener('click', () => {
                if (button.disabled) return;
                
                sizeSelector.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('bg-indigo-600', 'text-white', 'border-indigo-600'));
                button.classList.add('bg-indigo-600', 'text-white', 'border-indigo-600');
                
                selectedSize = button.dataset.size;
                selectedStock = parseInt(button.dataset.stock, 10);
                sizeSelector.classList.remove('ring-2', 'ring-red-500');
            });
        });

        // Open the modal
        openQuickView();
    };
    // --- END: NEW Quick View Populate Function ---

    // --- START: NEW Event Listener for Quick View ---
    document.body.addEventListener('click', e => {
        const quickViewButton = e.target.closest('.quick-view-btn');
        if (quickViewButton) {
            // Find the parent product-card to get the ID
            const productCard = e.target.closest('.product-card');
            if (productCard && productCard.dataset.id) {
                populateQuickView(productCard.dataset.id);
            }
        }
    });
    // --- END: NEW Event Listener for Quick View ---

    // --- REFACTORED 'handleAddToCart' FUNCTION ---
    const handleAddToCart = (e) => {
        // Listen for the new generic class
        const button = e.target.closest('.add-to-cart-btn-dynamic');
        if (!button || button.disabled) return;

        // Find the *closest* container (either the page or the modal)
        const productContainer = button.closest('[data-product-container]');
        if (!productContainer) return;
        
        // Get data from that container's dataset
        const product = {
            id: productContainer.dataset.id,
            name: productContainer.dataset.name,
            price: parseFloat(productContainer.dataset.price),
            image: productContainer.dataset.image,
        };

        if (!selectedSize) {
            showToast("Please select a size first!", 'error'); // <-- Changed to 'error'
            // Find the size selector *within* this container
            const sizeSelector = productContainer.querySelector('.size-selector');
            if(sizeSelector) {
                sizeSelector.classList.add('ring-2', 'ring-red-500');
                setTimeout(() => {
                    sizeSelector.classList.remove('ring-2', 'ring-red-500');
                }, 3000);
            }
            return;
        }

        if (selectedStock <= 0) {
            showToast("Selected size is out of stock!", 'error'); // <-- Changed to 'error'
            return;
        }

        const cartItemId = `${product.id}-${selectedSize}`;
        const existingItem = cart.find(item => item.cartId === cartItemId);

        if (existingItem) {
            // This is our stock check from Task 3
            if (existingItem.quantity >= selectedStock) {
                showToast("Max stock reached! You can't add more.", 'error'); // <-- Changed to 'error'
                return; 
            }
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1, size: selectedSize, cartId: cartItemId });
        }
        showToast(`${product.name} (Size: ${selectedSize}) added to cart!`);
        updateCart();
        
        // If this was the quick view modal, close it after adding
        if (button.id === 'quick-view-add-to-cart-btn') {
            closeQuickView();
        }
    };

    document.body.addEventListener('click', handleAddToCart);

    // --- UPDATED 'cartItemsContainer' Listener ---
    cartItemsContainer?.addEventListener('click', e => {
        const target = e.target.closest('button');
        if (!target) return;
        const { id, size } = target.dataset;

        const findItem = item => item.id === id && (item.size || '') === size;

        if (target.classList.contains('update-quantity-btn')) {
            const change = parseInt(target.dataset.change, 10);
            const item = cart.find(findItem);
            
            if (item) {
                // Only check stock if we are *increasing* the quantity
                if (change > 0) {
                    // Find the product and its specific size stock from the main list
                    const product = ALL_PRODUCTS.find(p => p.id === item.id);
                    if (product) {
                        const sizeObj = product.sizes.find(s => String(s.size) === item.size);
                        if (sizeObj) {
                            const stock = sizeObj.stock;
                            // Check if the *new* quantity will exceed stock
                            if (item.quantity + change > stock) {
                                showToast(`Max stock reached (${stock} items)`, 'error'); // <-- Changed to 'error'
                                return; // Don't apply the change
                            }
                        }
                    }
                }

                item.quantity += change;
                if (item.quantity <= 0) {
                    cart = cart.filter(cartItem => !findItem(cartItem));
                }
            }
        } else if (target.classList.contains('remove-from-cart-btn')) {
            cart = cart.filter(cartItem => !findItem(cartItem));
        }
        updateCart();
    });

    // --- Wishlist Functionality ---
    const updateWishlist = () => {
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        updateWishlistCount();
        if(document.getElementById('featured-products-grid')) renderFeaturedProducts();
        if(document.getElementById('onsale-products-grid')) renderOnSaleProducts();
        if(document.getElementById('products-grid')) renderProducts();
        if(document.getElementById('wishlist-grid')) renderWishlistPage();
    };

    const updateWishlistCount = () => {
        wishlistCountEls.forEach(el => el.textContent = wishlist.length);
    };

    const toggleWishlist = (e) => {
        const button = e.target.closest('.wishlist-btn');
        if (!button) return;

        const productId = button.dataset.id;
        const product = ALL_PRODUCTS.find(p => p.id === productId);
        if (!product) return;

        const index = wishlist.indexOf(productId);

        if (index > -1) {
            wishlist.splice(index, 1);
            showToast(`${product.name} removed from wishlist!`, 'error'); // <-- Changed to 'error'
            button.classList.remove('active');
        } else {
            wishlist.push(productId);
            showToast(`${product.name} added to wishlist!`);
            button.classList.add('active');
        }

        updateWishlist();
        feather.replace();
    };

    document.body.addEventListener('click', toggleWishlist);


    // --- Search Functionality ---
    const initializeSearch = () => {
        const searchInputs = document.querySelectorAll('.search-input');
        searchInputs.forEach(input => {
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    const searchTerm = e.target.value.trim();
                    if (searchTerm) {
                        window.location.href = `products.html?search=${encodeURIComponent(searchTerm)}`;
                    }
                }
            });
        });
    };

    // --- Dynamic Product Rendering ---
    const createProductCardHTML = (p) => {
        let tagHtml = '';
        if (p.tag === 'SALE') {
            tagHtml = `<span class="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold">SALE</span>`;
        } else if (p.tag === 'NEW') {
            tagHtml = `<span class="absolute top-3 right-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">NEW</span>`;
        }

        let priceHtml = `<span class="text-indigo-600 font-bold text-xl">$${p.price.toFixed(2)}</span>`;
        if (p.originalPrice) {
            priceHtml = `<div><span class="text-gray-500 line-through text-sm">$${p.originalPrice.toFixed(2)}</span><span class="text-indigo-600 font-bold text-xl ml-2">$${p.price.toFixed(2)}</span></div>`;
        }

        const isWishlisted = wishlist.includes(p.id) ? 'active' : '';

        // We've changed the layout slightly and added the "Quick View" button
        return `
            <a href="product.html?id=${p.id}" class="block">
                <div class="relative">
                    <img src="${p.image}" alt="${p.name}" class="w-full h-56 object-cover">
                    ${tagHtml}
                </div>
            </a>
            <div class="p-5">
                 <a href="product.html?id=${p.id}" class="block">
                    <h3 class="font-semibold text-lg mb-1 text-gray-800 hover:text-indigo-600">${p.name}</h3>
                </a>
                <div class="flex justify-between items-center mb-3">
                    ${priceHtml}
                     <button class="wishlist-btn text-red-500 p-2 rounded-full hover:bg-red-50 ${isWishlisted}" data-id="${p.id}">
                        <i data-feather="heart"></i>
                    </button>
                </div>
                <button class="quick-view-btn w-full text-sm text-indigo-600 font-semibold border border-indigo-200 rounded-lg py-2 px-4 hover:bg-indigo-50 transition">
                    Quick View
                </button>
            </div>
        `;
    };

    const renderFeaturedProducts = () => {
        const grid = document.getElementById('featured-products-grid');
        if (!grid || !hasProductList) return;
        const featuredProducts = ALL_PRODUCTS.filter(p => p.featured).slice(0, 4);
        
        grid.innerHTML = ''; // Clear grid
        featuredProducts.forEach(p => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card bg-white rounded-lg overflow-hidden shadow-md';
            productCard.dataset.id = p.id;
            productCard.dataset.name = p.name;
            productCard.dataset.price = p.price;
            productCard.dataset.image = p.image;
            productCard.innerHTML = createProductCardHTML(p);
            grid.appendChild(productCard);
        });
        feather.replace();
    };

    const renderOnSaleProducts = (sortBy = 'discount') => {
        const grid = document.getElementById('onsale-products-grid');
        if (!grid || !hasProductList) return;
        
        let saleProducts = ALL_PRODUCTS.filter(p => p.tag === 'SALE');
        
        if (sortBy === 'price-asc') {
            saleProducts.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'discount') {
            saleProducts.sort((a, b) => (b.originalPrice - b.price) - (a.originalPrice - a.price));
        }

        grid.innerHTML = '';
        if (saleProducts.length === 0) {
            grid.innerHTML = '<p class="col-span-full text-center text-gray-500 py-10">No products are currently on sale.</p>';
            return;
        }
        
        saleProducts.forEach(p => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card bg-white rounded-lg overflow-hidden shadow-md';
            productCard.dataset.id = p.id;
            productCard.dataset.name = p.name;
            productCard.dataset.price = p.price;
            productCard.dataset.image = p.image;
            productCard.innerHTML = createProductCardHTML(p);
            grid.appendChild(productCard);
        });
        feather.replace();
    };
    
    const renderNewArrivals = () => {
        const grid = document.getElementById('new-arrivals-grid');
        if (!grid || !hasProductList) return;

        const newProducts = ALL_PRODUCTS.filter(p => p.tag === 'NEW').slice(0, 3);
        
        grid.innerHTML = '';
        
        if (newProducts.length === 0) {
             grid.innerHTML = '<p class="col-span-full text-center text-gray-500 py-10">No new arrivals right now. Check back soon!</p>';
             return;
        }

        newProducts.forEach(p => {
            const itemHtml = `
                <a href="product.html?id=${p.id}" class="block bg-gray-100 rounded-lg p-6 flex items-center shadow-sm hover:shadow-lg transition-shadow">
                   <img src="${p.image}" alt="${p.name}" class="h-24 w-24 rounded-full object-cover flex-shrink-0">
                   <div class="ml-5">
                        <h3 class="font-semibold text-lg text-gray-800">${p.name}</h3>
                        <p class="text-gray-600 text-sm mb-2">${p.description.substring(0, 40)}...</p>
                        <span class="text-indigo-600 font-bold text-lg">$${p.price.toFixed(2)}</span>
                   </div>
                </a>
            `;
            grid.innerHTML += itemHtml;
        });
    };
    
    const saleSortEl = document.getElementById('sale-sort-by');
    if (saleSortEl) {
        saleSortEl.addEventListener('change', (e) => {
            renderOnSaleProducts(e.target.value);
        });
    }
    
    const renderWishlistPage = () => {
        const grid = document.getElementById('wishlist-grid');
        if (!grid || !hasProductList) return; 
        
        grid.innerHTML = ''; 

        if (wishlist.length === 0) {
            grid.innerHTML = '<p class="col-span-full text-center text-gray-500 py-10">Your wishlist is empty. Start adding some products!</p>';
            return;
        }

        const wishlistProducts = ALL_PRODUCTS.filter(p => wishlist.includes(p.id));
        
        wishlistProducts.forEach(p => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card bg-white rounded-lg overflow-hidden shadow-md';
            productCard.dataset.id = p.id;
            productCard.dataset.name = p.name;
            productCard.dataset.price = p.price;
            productCard.dataset.image = p.image;
            productCard.innerHTML = createProductCardHTML(p);
            grid.appendChild(productCard);
        });
        feather.replace();
    };

    // --- Product Filtering & Sorting (products.html) ---
    const productsGrid = document.getElementById('products-grid');
    let renderProducts = () => {}; 
    
    if (productsGrid && hasProductList) {
        
        const maxPrice = Math.ceil(Math.max(...ALL_PRODUCTS.map(p => p.price)));
        const priceFilterEl = document.getElementById('price-filter');
        const priceValueEl = document.getElementById('price-value');

        let filters = {
            category: 'all', 
            price: maxPrice, 
            brands: [], 
            sizes: [],
            sortBy: 'featured', 
            search: null
        };

        if (priceFilterEl && priceValueEl) {
            priceFilterEl.max = maxPrice;
            priceFilterEl.value = maxPrice;
            priceValueEl.textContent = `$${maxPrice}+`;
        }
        
        const populateFilters = () => {
             const categoryFilterEl = document.getElementById('category-filter');
            const brandFilterEl = document.getElementById('brand-filter');

            if (!categoryFilterEl || !brandFilterEl) return;

            const categories = [...new Set(ALL_PRODUCTS.map(p => p.category))];
            const brands = [...new Set(ALL_PRODUCTS.map(p => p.brand))];

            categoryFilterEl.innerHTML = '';
            brandFilterEl.innerHTML = '';

            categoryFilterEl.innerHTML += `<li><a href="#" data-category="all" class="category-link block py-2 px-3 rounded-lg bg-indigo-50 text-indigo-600 font-semibold">All Shoes</a></li>`;
            
            categories.forEach(category => {
                const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
                categoryFilterEl.innerHTML += `<li><a href="#" data-category="${category}" class="category-link block py-2 px-3 rounded-lg hover:bg-indigo-50">${categoryName}</a></li>`;
            });

            brands.forEach(brand => {
                const brandName = brand.charAt(0).toUpperCase() + brand.slice(1);
                brandFilterEl.innerHTML += `
                    <div class="flex items-center">
                        <input type="checkbox" data-brand="${brand}" class="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 mr-2">
                        <label>${brandName}</label>
                    </div>`;
            });
        };
        
        renderProducts = () => { 
            let filteredProducts = [...ALL_PRODUCTS];
            
            if (filters.category !== 'all') filteredProducts = filteredProducts.filter(p => p.category === filters.category);
            if (filters.search) filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(filters.search));
            filteredProducts = filteredProducts.filter(p => p.price <= filters.price);
            if (filters.brands.length > 0) filteredProducts = filteredProducts.filter(p => filters.brands.includes(p.brand));
            
            if (filters.sizes.length > 0) {
                filteredProducts = filteredProducts.filter(p => 
                    p.sizes.some(sizeObj => filters.sizes.includes(String(sizeObj.size)) && sizeObj.stock > 0)
                );
            }

            if (filters.sortBy === 'price-asc') filteredProducts.sort((a, b) => a.price - b.price);
            else if (filters.sortBy === 'price-desc') filteredProducts.sort((a, b) => b.price - a.price);
            else filteredProducts.sort((a, b) => b.featured - a.featured);

            productsGrid.innerHTML = '';
            if (filteredProducts.length === 0) {
                productsGrid.innerHTML = '<p class="col-span-full text-center text-gray-500 py-10">No products match your filters.</p>';
            } else {
                filteredProducts.forEach(p => {
                    const productCard = document.createElement('div');
                    productCard.className = 'product-card bg-white rounded-lg overflow-hidden shadow-md';
                    productCard.dataset.id = p.id;
                    productCard.dataset.name = p.name;
                    productCard.dataset.price = p.price;
                    productCard.dataset.image = p.image;
                    productCard.innerHTML = createProductCardHTML(p);
                    productsGrid.appendChild(productCard);
                });
            }
            feather.replace();
        };

        document.getElementById('category-filter')?.addEventListener('click', e => {
            e.preventDefault();
            const link = e.target.closest('.category-link');
            if (link) {
                filters.category = link.dataset.category;
                document.querySelectorAll('.category-link').forEach(l => l.classList.remove('bg-indigo-50', 'text-indigo-600', 'font-semibold'));
                link.classList.add('bg-indigo-50', 'text-indigo-600', 'font-semibold');
                renderProducts();
            }
        });
        
        priceFilterEl?.addEventListener('input', e => {
            filters.price = parseInt(e.target.value, 10);
            priceValueEl.textContent = filters.price >= maxPrice ? `$${maxPrice}+` : `$${filters.price}`;
            renderProducts();
        });
        
        document.getElementById('brand-filter')?.addEventListener('change', e => {
            if (e.target.type === 'checkbox') {
                const brand = e.target.dataset.brand;
                if (e.target.checked) filters.brands.push(brand);
                else filters.brands = filters.brands.filter(b => b !== brand);
                renderProducts();
            }
        });

        document.getElementById('size-filter')?.addEventListener('change', e => {
             if (e.target.type === 'checkbox') {
                const size = e.target.dataset.size;
                if (e.target.checked) {
                    filters.sizes.push(size);
                } else {
                    filters.sizes = filters.sizes.filter(s => s !== size);
                }
                renderProducts();
            }
        });

        document.getElementById('sort-by')?.addEventListener('change', e => {
            filters.sortBy = e.target.value;
            renderProducts();
        });

        const handleURLParams = () => {
             const urlParams = new URLSearchParams(window.location.search);
            const searchTerm = urlParams.get('search');
            const categoryTerm = urlParams.get('category');
            if (searchTerm) {
                filters.search = searchTerm.toLowerCase();
                document.querySelectorAll('.search-input').forEach(input => input.value = searchTerm);
            }
            if (categoryTerm) {
                filters.category = categoryTerm;
            }
        };
        
        populateFilters(); 
        handleURLParams(); 
        
        if(filters.category !== 'all') {
             document.querySelectorAll('.category-link').forEach(l => {
                l.classList.remove('bg-indigo-50', 'text-indigo-600', 'font-semibold');
                if (l.dataset.category === filters.category) {
                    l.classList.add('bg-indigo-50', 'text-indigo-600', 'font-semibold');
                }
            });
        }

        renderProducts();
    }

    // --- Product Detail Page (product.html) ---
    const productDetailContainer = document.getElementById('product-detail-container');
    if (productDetailContainer && hasProductList) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        const product = ALL_PRODUCTS.find(p => p.id === productId);

        // --- START: ADDED "Out of Stock" Logic ---
        const isOutOfStock = product && product.sizes.every(s => s.stock <= 0);

        if (isOutOfStock) {
            productDetailContainer.innerHTML = `
                <div class="container mx-auto px-4">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                        <div>
                            <div class="bg-white rounded-lg shadow-md mb-4 opacity-60">
                                <img src="${product.image}" alt="${product.name}" class="w-full h-auto object-cover rounded-lg">
                            </div>
                        </div>
                        <div>
                            <span class="text-sm font-semibold text-indigo-600 uppercase">${product.brand}</span>
                            <h1 class="text-4xl font-bold text-gray-800 mt-2 mb-4">${product.name}</h1>
                            <p class="text-gray-600 mt-6 mb-8">${product.description}</p>
                            <div class="mt-12 p-6 bg-red-50 text-red-700 rounded-lg text-center">
                                <h3 class="font-bold text-2xl">Out of Stock</h3>
                                <p class="mt-2">This product is currently unavailable. Please check back later!</p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            feather.replace();
            return; // Stop the function here
        }
        // --- END: ADDED "Out of Stock" Logic ---

        if (product) {
            document.title = `${product.name} | SoleMates`;

            // Set data attributes for easy access
            productDetailContainer.dataset.id = product.id;
            productDetailContainer.dataset.name = product.name;
            productDetailContainer.dataset.price = product.price;
            productDetailContainer.dataset.image = product.image;

            let priceHtml = `<span class="text-4xl font-bold text-indigo-600">$${product.price.toFixed(2)}</span>`;
            if (product.originalPrice) {
                priceHtml = `<div class="flex items-center gap-4"><span class="text-4xl font-bold text-indigo-600">$${product.price.toFixed(2)}</span><span class="text-2xl text-gray-500 line-through">$${product.originalPrice.toFixed(2)}</span></div>`;
            }

            const isWishlisted = wishlist.includes(product.id) ? 'active' : '';

            productDetailContainer.innerHTML = `
                <div class="container mx-auto px-4">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                        <div>
                            <div class="bg-white rounded-lg shadow-md mb-4">
                                <img id="main-product-image" src="${product.imageGallery[0]}" alt="${product.name}" class="w-full h-auto object-cover rounded-lg">
                            </div>
                            <div class="grid grid-cols-4 gap-4">
                                ${product.imageGallery.map((img, index) => `
                                    <div class="bg-white rounded-lg shadow-sm cursor-pointer border-2 ${index === 0 ? 'border-indigo-500' : 'border-transparent'}" onclick="document.getElementById('main-product-image').src='${img}'; document.querySelectorAll('.grid-cols-4 > div').forEach(el => el.classList.remove('border-indigo-500')); this.classList.add('border-indigo-500');">
                                        <img src="${img}" alt="Thumbnail ${index + 1}" class="w-full h-full object-cover rounded-md">
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <div>
                            <span class="text-sm font-semibold text-indigo-600 uppercase">${product.brand}</span>
                            <h1 class="text-4xl font-bold text-gray-800 mt-2 mb-4">${product.name}</h1>
                            ${priceHtml}
                            <p class="text-gray-600 mt-6 mb-8">${product.description}</p>

                            <div class="mb-8">
                                <h3 class="text-lg font-semibold text-gray-800 mb-3">Select Size (US)</h3>
                                <div id="size-selector" class="size-selector flex flex-wrap gap-3">
                                    ${product.sizes.map(sizeObj => {
                                        const disabled = sizeObj.stock <= 0;
                                        const classes = disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100';
                                        return `<button data-size="${sizeObj.size}" data-stock="${sizeObj.stock}" class="size-btn h-12 w-12 flex items-center justify-center rounded-lg border bg-white text-gray-700 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 ${classes}" ${disabled ? 'disabled' : ''}>${sizeObj.size}</button>`;
                                    }).join('')}
                                </div>
                            </div>

                            <div class="flex gap-4">
                                <button class="add-to-cart-btn add-to-cart-btn-dynamic w-full bg-indigo-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-indigo-700 transition flex items-center justify-center gap-3">
                                    <i data-feather="shopping-cart"></i>
                                    Add to Cart
                                </button>
                                <button class="wishlist-btn text-red-500 p-4 rounded-lg border border-red-500 hover:bg-red-50 ${isWishlisted}" data-id="${product.id}">
                                    <i data-feather="heart"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            // Add event listeners for size buttons
            productDetailContainer.querySelectorAll('.size-btn').forEach(button => {
                button.addEventListener('click', () => {
                    if (button.disabled) return;

                    productDetailContainer.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('bg-indigo-600', 'text-white', 'border-indigo-600'));
                    button.classList.add('bg-indigo-600', 'text-white', 'border-indigo-600');
                    selectedSize = button.dataset.size;
                    selectedStock = parseInt(button.dataset.stock, 10);
                    productDetailContainer.querySelector('.size-selector').classList.remove('ring-2', 'ring-red-500');
                });
            });

        } else {
             productDetailContainer.innerHTML = `<div class="container mx-auto px-4 text-center"><p class="text-red-500 text-2xl">Product not found!</p><a href="index.html" class="text-indigo-600 mt-4 inline-block">Go back home</a></div>`;
        }
        feather.replace();
    }
    
    // --- START: ADDED Validation Helper Functions ---
    // Helper function to show an error message
    const showValidationError = (inputId, message) => {
        const input = document.getElementById(inputId);
        input.classList.add('invalid-field'); // Use the existing CSS class
        let errorEl = document.getElementById(`${inputId}-error`);
        if (!errorEl) {
            errorEl = document.createElement('p');
            errorEl.id = `${inputId}-error`;
            errorEl.className = 'text-red-500 text-xs mt-1';
            input.parentNode.appendChild(errorEl);
        }
        errorEl.textContent = message;
    };

    // Helper function to clear an error message
    const clearValidationError = (inputId) => {
        const input = document.getElementById(inputId);
        input.classList.remove('invalid-field');
        const errorEl = document.getElementById(`${inputId}-error`);
        if (errorEl) {
            errorEl.textContent = '';
        }
    };
    // --- END: ADDED Validation Helper Functions ---

    // --- Checkout Page (checkout.html) ---
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        const summaryContainer = document.getElementById('summary-items-container');

        // Populate Order Summary
        if (cart.length === 0) {
            summaryContainer.innerHTML = '<p class="text-gray-500">Your cart is empty.</p>';
            document.getElementById('place-order-btn').disabled = true;
            document.getElementById('place-order-btn').classList.add('opacity-50', 'cursor-not-allowed');
        } else {
            let subtotal = 0;
            summaryContainer.innerHTML = '';
            cart.forEach(item => {
                const itemHtml = `<div class="flex justify-between items-center text-sm"><div class="flex items-center"><img src="${item.image}" class="h-12 w-12 rounded-md mr-3"><div class="flex-grow"><p class="font-medium">${item.name} <span class="text-gray-500">x ${item.quantity}</span></p>${item.size ? `<p class="text-xs text-gray-500">Size: ${item.size}</p>`: ''}</div></div><p class="font-semibold">$${(item.price * item.quantity).toFixed(2)}</p></div>`;
                summaryContainer.innerHTML += itemHtml;
                subtotal += item.price * item.quantity;
            });
            const shipping = 5.00;
            const total = subtotal + shipping;
            document.getElementById('summary-subtotal').textContent = `$${subtotal.toFixed(2)}`;
            document.getElementById('summary-shipping').textContent = `$${shipping.toFixed(2)}`;
            document.getElementById('summary-total').textContent = `$${total.toFixed(2)}`;
        }

        // Payment Method Logic
        const paymentMethodRadios = document.querySelectorAll('input[name="paymentMethod"]');
        const cardDetails = document.getElementById('card-details');
        const bankDetails = document.getElementById('bank-details');
        const codDetails = document.getElementById('cod-details');
        const cardInputs = cardDetails.querySelectorAll('input');

        const togglePaymentDetails = () => {
            const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

            cardDetails.classList.toggle('hidden', selectedMethod !== 'card');
            bankDetails.classList.toggle('hidden', selectedMethod !== 'bank');
            codDetails.classList.toggle('hidden', selectedMethod !== 'cod');

            cardInputs.forEach(input => {
                input.required = (selectedMethod === 'card');
            });
        };

        paymentMethodRadios.forEach(radio => radio.addEventListener('change', togglePaymentDetails));
        togglePaymentDetails();

      // --- UPDATED 'checkoutForm' Listener ---
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

            // --- Clear all previous errors ---
            checkoutForm.querySelectorAll('input[required]').forEach(input => {
                if(input.id) clearValidationError(input.id);
            });

            // --- Validate required fields ---
            checkoutForm.querySelectorAll('input[required]').forEach(input => {
                if (!input.closest('.hidden')) {
                    if (!input.value.trim()) {
                        isValid = false;
                        if(input.id) showValidationError(input.id, "This field is required.");
                    }
                }
            });

            // --- Validate payment details if 'card' is selected ---
            if (selectedMethod === 'card') {
                const cardNumber = document.getElementById('cardNumber').value;
                const expiryDate = document.getElementById('expiryDate').value;
                const cvv = document.getElementById('cvv').value;

                // Card Number (basic check: 15-16 digits)
                if (!/^\d{15,16}$/.test(cardNumber.replace(/\s/g, ''))) {
                    isValid = false;
                    showValidationError('cardNumber', 'Please enter a valid 15 or 16-digit card number.');
                }

                // Expiry Date (MM/YY format and not in the past)
                if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate)) {
                    isValid = false;
                    showValidationError('expiryDate', 'Please use MM/YY format.');
                } else {
                    const [month, year] = expiryDate.split('/');
                    const expiry = new Date(`20${year}`, month - 1, 1);
                    const lastDayOfMonth = new Date(expiry.getFullYear(), expiry.getMonth() + 1, 0);
                    const now = new Date();
                    
                    if (lastDayOfMonth < now) {
                        isValid = false;
                        showValidationError('expiryDate', 'This card has expired.');
                    }
                }

                // CVV (3-4 digits)
                if (!/^\d{3,4}$/.test(cvv)) {
                    isValid = false;
                    showValidationError('cvv', 'Please enter a valid 3 or 4-digit CVV.');
                }
            }
            
            // --- If everything is valid, proceed ---
            if (isValid) {
                showToast("Order placed successfully!"); // <-- ADDED
                const confirmationModal = document.getElementById('confirmationModal');
                confirmationModal.classList.remove('hidden');
                confirmationModal.classList.add('flex');
                feather.replace();

                cart = [];
                updateCart();

                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 4000);
            }
        });
    }

    // --- Countdown Timer (onsale.html) ---
    const initializeCountdown = () => {
        const countdownEl = document.getElementById('countdown');
        if (!countdownEl) return;

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 3);
        targetDate.setHours(23, 59, 59, 0);

        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                clearInterval(timerInterval);
                daysEl.textContent = '00';
                hoursEl.textContent = '00';
                minutesEl.textContent = '00';
                secondsEl.textContent = '00';
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            daysEl.textContent = String(days).padStart(2, '0');
            hoursEl.textContent = String(hours).padStart(2, '0');
            minutesEl.textContent = String(minutes).padStart(2, '0');
            secondsEl.textContent = String(seconds).padStart(2, '0');
        };

        const timerInterval = setInterval(updateTimer, 1000);
        updateTimer();
    };


    // --- Initial Load ---
    document.querySelector('.checkout-btn')?.addEventListener('click', () => {
        if (cart.length > 0) {
            window.location.href = 'checkout.html';
        }
    });

    updateCartCount();
    updateWishlistCount(); 
    renderCart(); 
    initializeSearch(); 
    renderFeaturedProducts();
    renderOnSaleProducts(); 
    renderNewArrivals(); 
    initializeCountdown();
    renderWishlistPage(); 
});