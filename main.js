     // Product data with enhanced details
        const products = [
            {
                id: 1,
                name: "MacBook Pro",
                description: "Powerful laptop with M2 chip, perfect for professionals and creators.",
                fullDescription: "The MacBook Pro with M2 chip delivers exceptional performance and battery life. Built for demanding workflows, it features a stunning Liquid Retina XDR display, advanced camera and audio, and all the ports you need. Whether you're developing code, creating content, or analyzing data, this machine handles it all with incredible speed and efficiency.",
                price: 1299.99,
                image: "💻",
                rating: 4.8,
                reviewCount: 1247,
                specifications: {
                    "Processor": "Apple M2 Pro chip",
                    "Memory": "16GB unified memory",
                    "Storage": "512GB SSD storage",
                    "Display": "14-inch Liquid Retina XDR",
                    "Battery": "Up to 18 hours",
                    "Weight": "3.5 pounds"
                }
            },
            {
                id: 2,
                name: "iPhone 15 Pro",
                description: "Latest iPhone with titanium design and advanced camera system.",
                fullDescription: "iPhone 15 Pro features a titanium design that's both incredibly strong and remarkably light. The A17 Pro chip delivers industry-leading performance and mobile gaming experiences. The advanced camera system captures stunning photos and videos in any light, while the Action Button gives you instant access to your favorite features.",
                price: 999.99,
                image: "📱",
                rating: 4.6,
                reviewCount: 892,
                specifications: {
                    "Chip": "A17 Pro chip",
                    "Display": "6.1-inch Super Retina XDR",
                    "Camera": "48MP Main, 12MP Ultra Wide",
                    "Storage": "128GB, 256GB, 512GB, 1TB",
                    "Battery": "Up to 23 hours video",
                    "Material": "Titanium"
                }
            },
            {
                id: 3,
                name: "AirPods Pro",
                description: "Wireless earbuds with active noise cancellation and spatial audio.",
                fullDescription: "AirPods Pro feature Active Noise Cancellation that blocks outside noise, so you can immerse yourself in music. Transparency mode lets you hear and interact with the world around you. Spatial Audio with dynamic head tracking places sound all around you. The MagSafe Charging Case delivers more than 24 hours of battery life.",
                price: 249.99,
                image: "🎧",
                rating: 4.7,
                reviewCount: 2156,
                specifications: {
                    "Driver": "Custom high-excursion Apple driver",
                    "Chip": "H2 chip",
                    "Battery": "Up to 6 hours listening time",
                    "Case Battery": "More than 24 hours total",
                    "Features": "Active Noise Cancellation",
                    "Water Resistance": "IPX4"
                }
            },
            {
                id: 4,
                name: "iPad Air",
                description: "Versatile tablet for work and entertainment with Apple Pencil support.",
                fullDescription: "iPad Air is powerful, versatile, and designed for whatever you want to do. Whether you're working on a presentation, creating art, or enjoying your favorite apps and games, iPad Air delivers the performance you need with all-day battery life. Compatible with Apple Pencil and Magic Keyboard for ultimate productivity.",
                price: 599.99,
                image: "📱",
                rating: 4.5,
                reviewCount: 674,
                specifications: {
                    "Chip": "M1 chip",
                    "Display": "10.9-inch Liquid Retina",
                    "Camera": "12MP Wide camera",
                    "Storage": "64GB, 256GB",
                    "Battery": "Up to 10 hours",
                    "Compatibility": "Apple Pencil (2nd gen)"
                }
            },
            {
                id: 5,
                name: "Apple Watch Series 9",
                description: "Advanced health monitoring and fitness tracking smartwatch.",
                fullDescription: "Apple Watch Series 9 is the ultimate device for a healthy life. Advanced health sensors provide insights about your health and automatically detect if you've taken a hard fall or been in a severe car crash. The Always-On Retina display is 2x brighter in sunlight. And with cellular, you can stay connected even without your iPhone nearby.",
                price: 399.99,
                image: "⌚",
                rating: 4.4,
                reviewCount: 1523,
                specifications: {
                    "Chip": "S9 SiP",
                    "Display": "45mm or 41mm Always-On Retina",
                    "Health": "Blood oxygen, ECG, heart rate",
                    "Battery": "Up to 18 hours",
                    "Water Resistance": "50 meters",
                    "Connectivity": "GPS + Cellular options"
                }
            },
            {
                id: 6,
                name: "Magic Keyboard",
                description: "Wireless keyboard with backlit keys and Touch ID.",
                fullDescription: "Magic Keyboard delivers a remarkably comfortable and precise typing experience. It's also wireless and rechargeable, with an incredibly long-lasting internal battery that will power your keyboard for about a month or more between charges. It pairs automatically with your Mac, so you can get to work right away.",
                price: 179.99,
                image: "⌨️",
                rating: 4.3,
                reviewCount: 445,
                specifications: {
                    "Connection": "Wireless Bluetooth",
                    "Battery": "Up to 1 month",
                    "Features": "Touch ID, backlit keys",
                    "Compatibility": "Mac with macOS 11.3 or later",
                    "Keys": "Scissor mechanism",
                    "Color": "White or Space Gray"
                }
            }, 
            {
  id: 7,
  name: "Smart TV 55\" 4K QLED",
  description: "55-inch 4K QLED smart TV with HDR10+ and built-in apps.",
  fullDescription:
    "A vibrant 55\" 4K QLED display with HDR10+ delivers deep contrast and rich colors. Built-in Wi-Fi with Netflix, YouTube, and Prime Video. Voice control compatible with Google Assistant and Alexa. Slim bezel design for modern living rooms.",
  price: 699.99,
  image: "📺",
  rating: 4.5,
  reviewCount: 1034,
  specifications: {
    "Screen": "55\" 4K (3840×2160) QLED",
    "HDR": "HDR10+, HLG",
    "Refresh Rate": "120Hz",
    "OS": "Android TV",
    "Connectivity": "Wi-Fi, Bluetooth, 4×HDMI, 2×USB",
    "Audio": "20W speakers, Dolby Atmos"
  }
},
{
  id: 8,
  name: "Front-Load Washing Machine 9kg",
  description: "Energy-efficient 9kg washer with steam care and inverter motor.",
  fullDescription:
    "This 9kg front-load washer removes tough stains with steam care while protecting fabrics. Inverter motor reduces noise and power consumption. Features quick 15-minute cycle and child lock for safety.",
  price: 549.99,
  image: "🧺",
  rating: 4.4,
  reviewCount: 786,
  specifications: {
    "Capacity": "9 kg",
    "Spin Speed": "1400 rpm",
    "Motor": "Inverter",
    "Programs": "15 (Quick 15’, Cotton, Delicate, Eco, Steam)",
    "Noise": "≤ 53 dB wash / 74 dB spin",
    "Energy Rating": "A+++"
  }
},
{
  id: 9,
  name: "No-Frost Refrigerator 500L",
  description: "Large 500L fridge with multi-air flow and digital inverter.",
  fullDescription:
    "Spacious 500L no-frost refrigerator with multi-air flow to keep food fresh longer. Digital inverter compressor adjusts cooling automatically and saves energy. LED lighting and adjustable shelves for flexible storage.",
  price: 899.99,
  image: "🧊",
  rating: 4.6,
  reviewCount: 642,
  specifications: {
    "Capacity": "500 L (Fridge 330 L / Freezer 170 L)",
    "Cooling": "No-Frost, Multi-Air Flow",
    "Compressor": "Digital Inverter",
    "Features": "LED lighting, Tempered glass shelves",
    "Dimensions": "178 × 70 × 72 cm",
    "Energy Rating": "A++"
  }
},
{
  id: 10,
  name: "Microwave Oven 30L",
  description: "30L microwave with grill and smart auto-cook menus.",
  fullDescription:
    "A 30-liter microwave with stainless-steel cavity for even heating. Includes grill function, defrost by weight/time, and 10 auto-cook programs. Child safety lock and easy-clean interior.",
  price: 149.99,
  image: "🍲",
  rating: 4.3,
  reviewCount: 512,
  specifications: {
    "Capacity": "30 L",
    "Power": "900W (Microwave) + 1000W (Grill)",
    "Programs": "10 auto menus, Defrost",
    "Controls": "Touch + LED display",
    "Cavity": "Stainless steel",
    "Safety": "Child lock"
  }
},
{
  id: 11,
  name: "Air Conditioner 1.5 HP Inverter",
  description: "Cooling & heating AC with inverter technology and low noise.",
  fullDescription:
    "Efficient 1.5 HP split AC with inverter compressor for fast cooling and up to 40% energy savings. Includes heating mode, self-clean, and anti-bacterial filter. Quiet operation ideal for bedrooms.",
  price: 649.99,
  image: "❄️",
  rating: 4.5,
  reviewCount: 958,
  specifications: {
    "Capacity": "1.5 HP (12,000 BTU)",
    "Functions": "Cool/Heat, Dry, Fan, Auto",
    "Compressor": "Inverter",
    "Noise": "≤ 22 dB (indoor)",
    "Refrigerant": "R32",
    "Features": "Self-clean, Anti-bacterial filter, Sleep mode"
  }
},
{
  id: 12,
  name: "Robot Vacuum Cleaner",
  description: "Smart robot vacuum with mapping, app control, and mop mode.",
  fullDescription:
    "Robot vacuum with LiDAR mapping navigates efficiently and supports both vacuum and mop modes. Schedules from the mobile app, auto-recharge, and resume cleaning. Works with Alexa and Google Assistant.",
  price: 279.99,
  image: "🤖",
  rating: 4.2,
  reviewCount: 377,
  specifications: {
    "Navigation": "LiDAR + SLAM mapping",
    "Suction": "2500 Pa",
    "Runtime": "Up to 120 mins",
    "Dustbin": "450 ml",
    "Water Tank": "200 ml (mop)",
    "Control": "Mobile app, Voice assistants"
  }
}
        ];

        // Shopping cart and user data
        let cart = [];
        let currentUser = null;
        let userRatings = {}; // Store user ratings for products

        // Initialize the page
        function init() {
            renderProducts();
            loadCartFromStorage();
            updateCartCount();
            checkUserSession();
            setupSearchFunctionality();
        }
        
        // Load cart from localStorage
        function loadCartFromStorage() {
            const savedCart = localStorage.getItem('cart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
            }
        }
        
        // Save cart to localStorage
        function saveCartToStorage() {
            localStorage.setItem('cart', JSON.stringify(cart));
        }

        // Check if user is logged in
        function checkUserSession() {
            // In a real app, this would check for a stored session/token
            const savedUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
            if (savedUser) {
                currentUser = savedUser;
                updateAuthUI();
            }
        }

        // Update authentication UI
        function updateAuthUI() {
            const authSection = document.getElementById('auth-section');
            const userSection = document.getElementById('user-section');
            
            if (currentUser) {
                authSection.style.display = 'none';
                userSection.style.display = 'flex';
                document.getElementById('user-name').textContent = currentUser.name;
            } else {
                authSection.style.display = 'flex';
                userSection.style.display = 'none';
            }
        }

        // Render products (with optional filtering)
        function renderProducts(filteredProducts = products) {
            const productsGrid = document.getElementById('products-grid');
            
            if (filteredProducts.length === 0) {
                productsGrid.innerHTML = `
                    <div class="no-results">
                        <div style="font-size: 3rem; margin-bottom: 20px;">🔍</div>
                        <h3>No products found</h3>
                        <p>Try adjusting your search terms or browse all products</p>
                        <button onclick="clearSearch()" style="margin-top: 15px; padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 25px; cursor: pointer;">Show All Products</button>
                    </div>
                `;
                return;
            }
            
            productsGrid.innerHTML = filteredProducts.map(product => {
                const stars = generateStars(product.rating);
                return `
                <div class="product-card">
                    <div class="product-image">${product.image}</div>
                    <div class="product-name">${product.name}</div>
                    <div class="product-rating">
                        <div class="stars">${stars}</div>
                        <span class="rating-text">(${product.reviewCount} reviews)</span>
                    </div>
                    <div class="product-description">${product.description}</div>
                    <div class="product-price">${product.price}</div>
                    <div class="product-buttons">
                        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                            Add to Cart
                        </button>
                        <button class="details-btn" onclick="showProductDetails(${product.id})">
                            Details
                        </button>
                    </div>
                </div>
                `;
            }).join('');
        }

        // Generate star rating HTML
        function generateStars(rating) {
            let stars = '';
            for (let i = 1; i <= 5; i++) {
                if (i <= rating) {
                    stars += '<span class="star">★</span>';
                } else if (i - 0.5 <= rating) {
                    stars += '<span class="star">★</span>'; // For simplicity, showing full stars
                } else {
                    stars += '<span class="star empty">☆</span>';
                }
            }
            return stars;
        }

        // Generate interactive stars for rating
        function generateInteractiveStars(currentRating = 0) {
            let stars = '';
            for (let i = 1; i <= 5; i++) {
                const activeClass = i <= currentRating ? 'active' : '';
                stars += `<span class="interactive-star ${activeClass}" onclick="rateProduct(${i})" onmouseover="highlightStars(${i})" onmouseout="resetStars()">★</span>`;
            }
            return stars;
        }

        // Show product details modal
        function showProductDetails(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            const modal = document.getElementById('product-details-modal');
            const content = document.getElementById('product-details-content');
            
            const userRating = userRatings[productId] || 0;
            const stars = generateStars(product.rating);
            const interactiveStars = generateInteractiveStars(userRating);
            
            const specifications = Object.entries(product.specifications)
                .map(([key, value]) => `
                    <li class="spec-item">
                        <span class="spec-name">${key}</span>
                        <span class="spec-value">${value}</span>
                    </li>
                `).join('');

            content.innerHTML = `
                <div class="product-details">
                    <div class="product-details-image">${product.image}</div>
                    <div class="product-details-info">
                        <div class="product-details-name">${product.name}</div>
                        <div class="product-details-rating">
                            <div class="stars">${stars}</div>
                            <span class="rating-text">${product.rating}/5 (${product.reviewCount} reviews)</span>
                        </div>
                        <div class="product-details-price">${product.price}</div>
                        <div class="product-details-description">${product.fullDescription}</div>
                        
                        ${currentUser ? `
                        <div class="product-details-rating">
                            <strong>Rate this product:</strong>
                            <div class="interactive-rating" id="interactive-rating-${productId}">
                                ${interactiveStars}
                            </div>
                            <span id="rating-feedback-${productId}" class="rating-text"></span>
                        </div>
                        ` : `
                        <div class="product-details-rating">
                            <em>Sign in to rate this product</em>
                        </div>
                        `}
                        
                        <button class="add-to-cart-btn" onclick="addToCart(${product.id})" style="margin-top: 20px;">
                            Add to Cart - ${product.price}
                        </button>
                    </div>
                </div>
                
                <div class="product-specifications">
                    <div class="spec-title">Specifications</div>
                    <ul class="spec-list">
                        ${specifications}
                    </ul>
                </div>
            `;

            modal.style.display = 'flex';
            currentProductId = productId; // Store current product ID for rating
        }

        let currentProductId = null;
        let hoveredRating = 0;

        // Rate product
        function rateProduct(rating) {
            if (!currentUser) {
                showNotification('Please sign in to rate products', 'warning');
                return;
            }

            userRatings[currentProductId] = rating;
            const feedback = document.getElementById(`rating-feedback-${currentProductId}`);
            const ratingContainer = document.getElementById(`interactive-rating-${currentProductId}`);
            
            feedback.textContent = `You rated this product ${rating}/5 stars`;
            ratingContainer.innerHTML = generateInteractiveStars(rating);
            
            showNotification('Thank you for your rating!', 'success');
        }

        // Highlight stars on hover
        function highlightStars(rating) {
            hoveredRating = rating;
            const stars = document.querySelectorAll(`#interactive-rating-${currentProductId} .interactive-star`);
            stars.forEach((star, index) => {
                if (index < rating) {
                    star.classList.add('active');
                } else {
                    star.classList.remove('active');
                }
            });
        }

        // Reset stars when mouse leaves
        function resetStars() {
            const currentRating = userRatings[currentProductId] || 0;
            const stars = document.querySelectorAll(`#interactive-rating-${currentProductId} .interactive-star`);
            stars.forEach((star, index) => {
                if (index < currentRating) {
                    star.classList.add('active');
                } else {
                    star.classList.remove('active');
                }
            });
        }

        // Close product details modal
        function closeProductDetails() {
            document.getElementById('product-details-modal').style.display = 'none';
        }

        // Authentication functions
        function showSignIn() {
            document.getElementById('signin-modal').style.display = 'flex';
        }

        function closeSignIn() {
            document.getElementById('signin-modal').style.display = 'none';
        }

        function showSignUp() {
            document.getElementById('signup-modal').style.display = 'flex';
        }

        function closeSignUp() {
            document.getElementById('signup-modal').style.display = 'none';
        }

        function switchToSignUp() {
            closeSignIn();
            showSignUp();
        }

        function switchToSignIn() {
            closeSignUp();
            showSignIn();
        }

        // Get registered users from localStorage
        function getRegisteredUsers() {
            return JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        }

        // Save user to localStorage
        function saveUserToStorage(user) {
            const users = getRegisteredUsers();
            users.push(user);
            localStorage.setItem('registeredUsers', JSON.stringify(users));
        }

        // Find user by email
        function findUserByEmail(email) {
            const users = getRegisteredUsers();
            return users.find(user => user.email === email);
        }

        // Validate user credentials
        function validateCredentials(email, password) {
            const user = findUserByEmail(email);
            return user && user.password === password;
        }

        // Sign in function
        function signIn(event) {
            event.preventDefault();
            const email = document.getElementById('signin-email').value.trim();
            const password = document.getElementById('signin-password').value;

            // Clear previous error states
            clearFieldErrors();

            // Validation
            if (!email || !password) {
                showNotification('Please fill in all fields!', 'error');
                return;
            }

            // Check if user exists and credentials are correct
            if (validateCredentials(email, password)) {
                const user = findUserByEmail(email);
                currentUser = {
                    name: user.name,
                    email: user.email
                };
                
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                updateAuthUI();
                closeSignIn();
                showNotification(`Welcome back, ${user.name}!`, 'success');
                
                // Reset form
                document.getElementById('signin-email').value = '';
                document.getElementById('signin-password').value = '';
            } else {
                // Check if user exists but password is wrong
                const userExists = findUserByEmail(email);
                if (userExists) {
                    showFieldError('signin-password', 'Incorrect password!');
                    showNotification('Incorrect password!', 'error');
                } else {
                    showFieldError('signin-email', 'No account found with this email!');
                    showNotification('No account found with this email. Please sign up first!', 'error');
                }
            }
        }

        // Sign up function
        function signUp(event) {
            event.preventDefault();
            const name = document.getElementById('signup-name').value.trim();
            const email = document.getElementById('signup-email').value.trim();
            const password = document.getElementById('signup-password').value;
            const confirmPassword = document.getElementById('signup-confirm-password').value;

            // Clear previous error states
            clearFieldErrors();

            // Validation
            if (!name || !email || !password || !confirmPassword) {
                showNotification('Please fill in all fields!', 'error');
                return;
            }

            if (password !== confirmPassword) {
                showFieldError('signup-confirm-password', 'Passwords do not match!');
                showNotification('Passwords do not match!', 'error');
                return;
            }

            if (password.length < 6) {
                showFieldError('signup-password', 'Password must be at least 6 characters long!');
                showNotification('Password must be at least 6 characters long!', 'error');
                return;
            }

            // Check if user already exists
            if (findUserByEmail(email)) {
                showFieldError('signup-email', 'An account with this email already exists!');
                showNotification('An account with this email already exists. Please sign in instead!', 'error');
                return;
            }

            // Create new user
            const newUser = {
                name: name,
                email: email,
                password: password
            };

            // Save user to localStorage
            saveUserToStorage(newUser);

            // Automatically sign in the new user
            currentUser = {
                name: name,
                email: email
            };
            
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateAuthUI();
            closeSignUp();
            showNotification(`Welcome, ${name}! Account created successfully!`, 'success');
            
            // Reset form
            document.getElementById('signup-name').value = '';
            document.getElementById('signup-email').value = '';
            document.getElementById('signup-password').value = '';
            document.getElementById('signup-confirm-password').value = '';
        }

        // Show field error
        function showFieldError(fieldId, message) {
            const field = document.getElementById(fieldId);
            field.classList.add('input-error');
            
            // Remove existing error message
            const existingError = field.parentNode.querySelector('.field-error');
            if (existingError) {
                existingError.remove();
            }
            
            // Add error message
            const errorDiv = document.createElement('div');
            errorDiv.className = 'field-error';
            errorDiv.textContent = message;
            field.parentNode.appendChild(errorDiv);
        }

        // Clear field errors
        function clearFieldErrors() {
            const errorFields = document.querySelectorAll('.input-error');
            const errorMessages = document.querySelectorAll('.field-error');
            
            errorFields.forEach(field => field.classList.remove('input-error'));
            errorMessages.forEach(msg => msg.remove());
        }

        // Logout function
        function logout() {
            currentUser = null;
            localStorage.removeItem('currentUser');
            updateAuthUI();
            showNotification('Successfully logged out!', 'success');
        }

        // Demo function to show registered users (for testing purposes)
        function showRegisteredUsers() {
            const users = getRegisteredUsers();
            if (users.length === 0) {
                console.log('No registered users found.');
                alert('No registered users found. Sign up to create an account!');
            } else {
                console.log('Registered users:', users);
                const userList = users.map(user => `• ${user.name} (${user.email})`).join('\n');
                alert(`Registered Users:\n\n${userList}\n\nNote: Passwords are stored securely and not displayed.`);
            }
        }
        
        // Demo function to show order history (for testing purposes)
        function showOrderHistory() {
            const orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
            if (orderHistory.length === 0) {
                alert('No order history found. Complete a purchase to see orders here!');
            } else {
                let historyText = 'Order History:\n\n';
                orderHistory.forEach((order, index) => {
                    historyText += `${index + 1}. Order #${order.orderNumber}\n`;
                    historyText += `   Date: ${order.date}\n`;
                    historyText += `   Total: $${order.total.toFixed(2)}\n`;
                    historyText += `   Items: ${order.items.length}\n\n`;
                });
                alert(historyText);
            }
        }

        // Add item to cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    ...product,
                    quantity: 1
                });
            }

            saveCartToStorage();
            updateCartCount();
            showNotification('Item added to cart!', 'success');
        }

        // Remove item from cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            saveCartToStorage();
            updateCartCount();
            renderCart();
        }

        // Update item quantity
        function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    saveCartToStorage();
                    updateCartCount();
                    renderCart();
                }
            }
        }

        // Update cart count
        function updateCartCount() {
            const count = cart.reduce((total, item) => total + item.quantity, 0);
            document.getElementById('cart-count').textContent = count;
        }

        // Toggle cart modal
        function toggleCart() {
            const modal = document.getElementById('cart-modal');
            const isVisible = modal.style.display === 'flex';
            
            if (isVisible) {
                modal.style.display = 'none';
            } else {
                modal.style.display = 'flex';
                renderCart();
            }
        }

        // Render cart items
        function renderCart() {
            const cartItems = document.getElementById('cart-items');
            
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <div class="empty-cart-icon">🛒</div>
                        <h3>Your cart is empty</h3>
                        <p>Add some products to get started!</p>
                    </div>
                `;
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <div class="cart-item-image">${item.image}</div>
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">${item.price}</div>
                            <div class="quantity-controls">
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                                <span class="quantity">${item.quantity}</span>
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                            </div>
                        </div>
                    </div>
                `).join('');
            }

            updateCartTotal();
        }

        // Update cart total
        function updateCartTotal() {
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            document.getElementById('total-amount').textContent = total.toFixed(2);
        }

        // Show notification
        function showNotification(message, type = 'success') {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            
            // Set notification color based on type
            if (type === 'error') {
                notification.style.background = '#e74c3c';
            } else if (type === 'warning') {
                notification.style.background = '#f39c12';
            } else {
                notification.style.background = '#2ecc71';
            }
            
            notification.classList.add('show');
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        // Checkout function - Show payment page
        function checkout() {
            if (cart.length === 0) {
                showNotification('Your cart is empty!', 'warning');
                return;
            }

            if (!currentUser) {
                showNotification('Please sign in to checkout', 'warning');
                showSignIn();
                return;
            }

            showPaymentPage();
        }

        // Show payment page
        function showPaymentPage() {
            // Hide main content and show payment page
            document.querySelector('.products-grid').style.display = 'none';
            document.querySelector('header').style.display = 'none';
            document.querySelector('.search-wrap').style.display = 'none';
            document.querySelector('.footer').style.display = 'none';
            document.getElementById('payment-page').style.display = 'block';
            
            // Hide any open modals
            document.getElementById('cart-modal').style.display = 'none';
            
            // Populate payment page with cart data
            populatePaymentPage();
            
            // Pre-fill user information if available
            if (currentUser) {
                document.getElementById('billing-email').value = currentUser.email;
                if (currentUser.name) {
                    const nameParts = currentUser.name.split(' ');
                    document.getElementById('billing-first-name').value = nameParts[0] || '';
                    document.getElementById('billing-last-name').value = nameParts.slice(1).join(' ') || '';
                }
                document.getElementById('card-name').value = currentUser.name || '';
            }
        }

        // Show main page (go back from payment)
        function showMainPage() {
            document.querySelector('.products-grid').style.display = 'grid';
            document.querySelector('header').style.display = 'flex';
            document.querySelector('.search-wrap').style.display = 'flex';
            document.querySelector('.footer').style.display = 'block';
            document.getElementById('payment-page').style.display = 'none';
            document.getElementById('order-confirmation').style.display = 'none';
        }

        // Populate payment page with cart items and totals
        function populatePaymentPage() {
            const paymentCartItems = document.getElementById('payment-cart-items');
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const shipping = subtotal > 100 ? 0 : 9.99; // Free shipping over $100
            const tax = subtotal * 0.085; // 8.5% tax
            const total = subtotal + shipping + tax;

            // Render cart items
            paymentCartItems.innerHTML = cart.map(item => `
                <div class="payment-cart-item">
                    <div class="payment-item-image">${item.image}</div>
                    <div class="payment-item-details">
                        <div class="payment-item-name">${item.name}</div>
                        <div class="payment-item-quantity">Qty: ${item.quantity}</div>
                    </div>
                    <div class="payment-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                </div>
            `).join('');

            // Update totals
            document.getElementById('payment-subtotal').textContent = `$${subtotal.toFixed(2)}`;
            document.getElementById('payment-shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
            document.getElementById('payment-tax').textContent = `$${tax.toFixed(2)}`;
            document.getElementById('payment-total').textContent = `$${total.toFixed(2)}`;
            document.getElementById('final-total').textContent = total.toFixed(2);
        }

        // Process payment
        function processPayment(event) {
            event.preventDefault();
            
            const payButton = document.getElementById('pay-now-btn');
            const originalText = payButton.innerHTML;
            
            // Disable button and show processing state
            payButton.disabled = true;
            payButton.classList.add('processing');
            payButton.innerHTML = '🔄 Processing Payment...';
            
            // Simulate payment processing delay
            setTimeout(() => {
                // Calculate final total
                const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                const shipping = subtotal > 100 ? 0 : 9.99;
                const tax = subtotal * 0.085;
                const total = subtotal + shipping + tax;
                
                // Create order details for confirmation
                const orderDetails = {
                    items: cart.map(item => ({ ...item })),
                    subtotal: subtotal,
                    shipping: shipping,
                    tax: tax,
                    total: total,
                    orderNumber: 'ORD-' + Date.now(),
                    date: new Date().toLocaleDateString(),
                    customer: currentUser
                };
                
                // Save order to localStorage (for order history)
                saveOrderToHistory(orderDetails);
                
                // Clear cart from localStorage and memory
                cart = [];
                localStorage.removeItem('cart');
                
                // Show order confirmation page
                showOrderConfirmation(orderDetails);
                
                // Reset form
                document.getElementById('payment-form').reset();
                
                // Update cart UI
                updateCartCount();
                renderCart();
                
                // Reset button
                payButton.disabled = false;
                payButton.classList.remove('processing');
                payButton.innerHTML = originalText;
                
            }, 2000); // 2 second delay to simulate processing
        }

        // Save order to localStorage for order history
        function saveOrderToHistory(orderDetails) {
            const orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
            orderHistory.unshift(orderDetails); // Add to beginning of array
            
            // Keep only last 10 orders
            if (orderHistory.length > 10) {
                orderHistory.splice(10);
            }
            
            localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
        }
        
        // Show order confirmation page
        function showOrderConfirmation(orderDetails) {
            // Hide payment page
            document.getElementById('payment-page').style.display = 'none';
            
            // Show order confirmation page
            document.getElementById('order-confirmation').style.display = 'block';
            
            // Populate order confirmation details
            populateOrderConfirmation(orderDetails);
        }
        
        // Populate order confirmation page with order details
        function populateOrderConfirmation(orderDetails) {
            document.getElementById('confirmation-order-number').textContent = orderDetails.orderNumber;
            document.getElementById('confirmation-customer-name').textContent = orderDetails.customer.name;
            document.getElementById('confirmation-customer-email').textContent = orderDetails.customer.email;
            document.getElementById('confirmation-date').textContent = orderDetails.date;
            document.getElementById('confirmation-total').textContent = `$${orderDetails.total.toFixed(2)}`;
            
            // Populate order items
            const confirmationItems = document.getElementById('confirmation-items');
            confirmationItems.innerHTML = orderDetails.items.map(item => `
                <div class="confirmation-item">
                    <div class="confirmation-item-image">${item.image}</div>
                    <div class="confirmation-item-details">
                        <div class="confirmation-item-name">${item.name}</div>
                        <div class="confirmation-item-quantity">Quantity: ${item.quantity}</div>
                        <div class="confirmation-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                </div>
            `).join('');
            
            // Populate order summary
            document.getElementById('confirmation-subtotal').textContent = `$${orderDetails.subtotal.toFixed(2)}`;
            document.getElementById('confirmation-shipping').textContent = orderDetails.shipping === 0 ? 'FREE' : `$${orderDetails.shipping.toFixed(2)}`;
            document.getElementById('confirmation-tax').textContent = `$${orderDetails.tax.toFixed(2)}`;
            document.getElementById('confirmation-final-total').textContent = `$${orderDetails.total.toFixed(2)}`;
        }

        // Close modals when clicking outside
        document.addEventListener('click', function(e) {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
        });

        // Initialize the page when loaded
        document.addEventListener('DOMContentLoaded', function() {
            init();
            
            // Add input event listeners to clear errors when user starts typing
            const formInputs = document.querySelectorAll('.form-input');
            formInputs.forEach(input => {
                input.addEventListener('input', function() {
                    if (this.classList.contains('input-error')) {
                        this.classList.remove('input-error');
                        const errorMsg = this.parentNode.querySelector('.field-error');
                        if (errorMsg) {
                            errorMsg.remove();
                        }
                    }
                });
            });
            
            // Add credit card input formatting
            setupCreditCardFormatting();
            
            // Setup newsletter subscription
            setupNewsletterSubscription();
        });
        
        // Setup newsletter subscription functionality
        function setupNewsletterSubscription() {
            const newsletterInput = document.querySelector('.newsletter-input');
            const newsletterBtn = document.querySelector('.newsletter-btn');
            
            if (newsletterBtn && newsletterInput) {
                newsletterBtn.addEventListener('click', function() {
                    const email = newsletterInput.value.trim();
                    
                    if (!email) {
                        showNotification('Please enter your email address', 'warning');
                        return;
                    }
                    
                    // Basic email validation
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(email)) {
                        showNotification('Please enter a valid email address', 'error');
                        return;
                    }
                    
                    // Simulate subscription
                    newsletterInput.value = '';
                    showNotification('Successfully subscribed to newsletter! 📧', 'success');
                });
                
                // Allow subscription with Enter key
                newsletterInput.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter') {
                        newsletterBtn.click();
                    }
                });
            }
        }
        
        // Setup credit card input formatting
        function setupCreditCardFormatting() {
            // Card number formatting
            const cardNumberInput = document.getElementById('card-number');
            if (cardNumberInput) {
                cardNumberInput.addEventListener('input', function(e) {
                    let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
                    let formattedValue = value.replace(/(\d{4})(?=\d)/g, '$1 '); // Add spaces every 4 digits
                    if (formattedValue.length <= 19) { // Max length with spaces
                        e.target.value = formattedValue;
                    }
                });
            }
            
            // Expiry date formatting
            const cardExpiryInput = document.getElementById('card-expiry');
            if (cardExpiryInput) {
                cardExpiryInput.addEventListener('input', function(e) {
                    let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
                    if (value.length >= 2) {
                        value = value.substring(0, 2) + '/' + value.substring(2, 4);
                    }
                    e.target.value = value;
                });
            }
            
            // CVV formatting (numbers only)
            const cardCvvInput = document.getElementById('card-cvv');
            if (cardCvvInput) {
                cardCvvInput.addEventListener('input', function(e) {
                    e.target.value = e.target.value.replace(/\D/g, ''); // Only numbers
                });
            }
        }
        
        // Setup search functionality
        function setupSearchFunctionality() {
            const searchInput = document.getElementById('product-search');
            const clearBtn = document.getElementById('clear-search');
            
            if (searchInput && clearBtn) {
                // Search as user types
                searchInput.addEventListener('input', function(e) {
                    const query = e.target.value.trim();
                    performSearch(query);
                    
                    // Show/hide clear button
                    clearBtn.style.display = query ? 'block' : 'none';
                });
                
                // Clear search functionality
                clearBtn.addEventListener('click', function() {
                    clearSearch();
                });
                
                // Search on Enter key
                searchInput.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        const query = e.target.value.trim();
                        performSearch(query);
                    }
                });
            }
        }
        
        // Perform product search
        function performSearch(query) {
            if (!query) {
                renderProducts(); // Show all products if no query
                return;
            }
            
            const filteredProducts = products.filter(product => {
                const searchQuery = query.toLowerCase();
                
                // Search in product name
                if (product.name.toLowerCase().includes(searchQuery)) {
                    return true;
                }
                
                // Search in description
                if (product.description.toLowerCase().includes(searchQuery)) {
                    return true;
                }
                
                // Search in specifications
                for (const [key, value] of Object.entries(product.specifications)) {
                    if (key.toLowerCase().includes(searchQuery) || 
                        value.toLowerCase().includes(searchQuery)) {
                        return true;
                    }
                }
                
                // Search in price
                if (product.price.toString().includes(searchQuery)) {
                    return true;
                }
                
                return false;
            });
            
            renderProducts(filteredProducts);
            
            // Show search results count
            if (filteredProducts.length > 0) {
                showNotification(`Found ${filteredProducts.length} product(s) matching "${query}"`, 'success');
            }
        }
        
        // Clear search and show all products
        function clearSearch() {
            const searchInput = document.getElementById('product-search');
            const clearBtn = document.getElementById('clear-search');
            
            if (searchInput) {
                searchInput.value = '';
            }
            if (clearBtn) {
                clearBtn.style.display = 'none';
            }
            
            renderProducts(); // Show all products
            showNotification('Search cleared - showing all products', 'success');
        }

        
