console.log("Welcome to Mavella!");
let productName = "Love Note Crop Tee";
console.log(productName);

const productPrice = 599;
console.log(productPrice);

let brandName = "Mavella";
let isAvailable = true;

console.log(brandName);
console.log(productPrice);
console.log(isAvailable);

// MAVella - ADD TO CART

// MAVella - SHOPPING CART

let cartItems = JSON.parse(localStorage.getItem("mavellaCart")) || [];

const addToCartButton = document.querySelector(".add-to-cart");
const cartCountDisplay = document.querySelector("#cart-count");
const cartIconButton = document.querySelector(".cart-button");
const cartPanel = document.querySelector("#cart-panel");
const closeCartButton = document.querySelector("#close-cart");

const cartItemsDisplay = document.querySelector("#cart-items");
const cartTotalDisplay = document.querySelector("#cart-total");

// Update cart display
function updateCart() {

    let totalQuantity = 0;
    let totalPrice = 0;

    cartItems.forEach(function(item) {
        totalQuantity += item.quantity;
        totalPrice += item.price * item.quantity;
    });

    if (cartCountDisplay) {
        cartCountDisplay.textContent = totalQuantity;
    }

    if (cartTotalDisplay) {
        cartTotalDisplay.textContent = totalPrice;
    }

    localStorage.setItem("mavellaCart", JSON.stringify(cartItems));

    if (!cartItemsDisplay) return;

    if (cartItems.length === 0) {
        cartItemsDisplay.innerHTML = "<p>Your bag is empty!</p>";
        return;
    }

    cartItemsDisplay.innerHTML = "";

    cartItems.forEach(function(item) {

        cartItemsDisplay.innerHTML += `
            <div class="cart-product">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>

                <div class="quantity-controls">
                    <button class="decrease-quantity" data-name="${item.name}">−</button>
                    <span>${item.quantity}</span>
                    <button class="increase-quantity" data-name="${item.name}">+</button>
                </div>

                <p>Subtotal: ₹${item.price * item.quantity}</p>

                <button class="remove-item" data-name="${item.name}">
                    Remove
                </button>
            </div>
        `;

    });
}

// Add product to cart
if (addToCartButton) {

    addToCartButton.addEventListener("click", function() {

        let existingProduct = cartItems.find(function(item) {
            return item.name === "Love Note Crop Tee";
        });

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cartItems.push({
                name: "Love Note Crop Tee",
                price: 599,
                quantity: 1
            });
        }

        updateCart();
    });
}

// Open shopping cart
if (cartIconButton) {
    cartIconButton.addEventListener("click", function() {
        cartPanel.classList.add("active");
    });
}

// Close shopping cart
if (closeCartButton) {
    closeCartButton.addEventListener("click", function() {
        cartPanel.classList.remove("active");
    });
}
// Display saved cart when website loads
updateCart();

 // MAVella - QUANTITY CONTROLS

if (cartItemsDisplay) {

    cartItemsDisplay.addEventListener("click", function(event) {

    const productName = event.target.dataset.name;

    if (!productName) return;

    const product = cartItems.find(function(item) {
        return item.name === productName;
    });

    if (!product) return;

    if (event.target.classList.contains("increase-quantity")) {
        product.quantity++;
    }

    if (event.target.classList.contains("decrease-quantity")) {
        product.quantity--;

        if (product.quantity <= 0) {
            cartItems = cartItems.filter(function(item) {
                return item.name !== productName;
            });
        }
    }

    if (event.target.classList.contains("remove-item")) {
        cartItems = cartItems.filter(function(item) {
            return item.name !== productName;
        });
    }

    updateCart();
});
}
// MAVella SEARCH AND ACCOUNT ICONS

const searchToggle = document.getElementById("search-toggle");
const searchPanel = document.getElementById("search-panel");
const closeSearch = document.getElementById("close-search");

const accountToggle = document.getElementById("account-toggle");
const accountPanel = document.getElementById("account-panel");
const closeAccount = document.getElementById("close-account");

if (searchToggle && searchPanel && closeSearch) {

    searchToggle.addEventListener("click", () => {
        searchPanel.classList.toggle("active");

        if (accountPanel) {
            accountPanel.classList.remove("active");
        }

        if (searchPanel.classList.contains("active")) {
            document.getElementById("search-input").focus();
        }
    });

    closeSearch.addEventListener("click", () => {
        searchPanel.classList.remove("active");
    });
}

if (accountToggle && accountPanel && closeAccount) {

    accountToggle.addEventListener("click", () => {
        accountPanel.classList.toggle("active");

        if (searchPanel) {
            searchPanel.classList.remove("active");
        }
    });

    closeAccount.addEventListener("click", () => {
        accountPanel.classList.remove("active");
    });
}

// SEARCH SUBMISSION

const searchForm = document.getElementById("search-form");

if (searchForm) {

    searchForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const searchValue = document.getElementById("search-input").value.trim();

        if (searchValue) {
            window.location.href = "shop.html?search=" + encodeURIComponent(searchValue);
        }
    });
}

// ACCOUNT FORM
const accountForm = document.getElementById("account-form");

if (accountForm) {
    accountForm.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("account-message").textContent =
            "Account login will be available soon!";
    });
}

// SEARCH SUBMISSION
document.getElementById("search-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const searchValue = document.getElementById("search-input").value.trim();
    if (searchValue) {
        window.location.href = "shop.html?search=" + encodeURIComponent(searchValue);
    }
});


// ACCOUNT FORM
document.getElementById("account-form").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("account-message").textContent =
        "Account login will be available soon!";
});
