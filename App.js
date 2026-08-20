// ===============================
// GET HTML ELEMENTS
// ===============================

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const searchResult = document.getElementById("searchResult");
const productContainer = document.getElementById("productContainer");

const cartCount = document.getElementById("cartCount");
// ===============================
// LOGIN
// ===============================

const loginBtn = document.getElementById("loginBtn");

const loginModal = document.getElementById("loginModal");

const closeLogin = document.getElementById("closeLogin");

const loginSubmit = document.getElementById("loginSubmit");

const email = document.getElementById("email");

const password = document.getElementById("password");

const loginMessage = document.getElementById("loginMessage");


// Open login

loginBtn.addEventListener("click", function() {

    loginModal.style.display = "flex";

});


// Close login

closeLogin.addEventListener("click", function() {

    loginModal.style.display = "none";

});


// Login button

loginSubmit.addEventListener("click", function() {

    if (email.value === "" || password.value === "") {

        loginMessage.textContent =
            "Please enter email and password.";

        return;
    }


    loginMessage.textContent =
        "Login successful!";
        

});


// ===============================
// CART
// ===============================

let cart = [];


// ===============================
// GET ALL PRODUCTS
// ===============================

async function getAllProducts() {

    try {

        const response = await fetch(
            "https://dummyjson.com/products"
        );

        const data = await response.json();

        displayProducts(data.products);

    } catch (error) {

        console.log("Error:", error);

        productContainer.innerHTML =
            "<p>Unable to load products.</p>";
    }
}
async function filterProducts(category) {

    try {

        let url;

        if (category === "all") {

            url = "https://dummyjson.com/products";

        } else {

            url = `https://dummyjson.com/products/category/${category}`;

        }


        const response = await fetch(url);

        const data = await response.json();


        // Display products
        displayProducts(data.products);


        // Scroll to products
        productContainer.scrollIntoView({
            behavior: "smooth"
        });


    } catch (error) {

        console.log("Error:", error);

        productContainer.innerHTML = `
            <p>❌ Unable to load products.</p>
        `;

    }
}

// ===============================
// DISPLAY ALL PRODUCTS
// ===============================

function displayProducts(products) {

    productContainer.innerHTML = "";

    products.forEach(function(product) {

        productContainer.innerHTML += `

            <div class="product-card">

                <img 
                    src="${product.thumbnail}" 
                    alt="${product.title}"
                >

                <h2>
                    ${product.title}
                </h2>

                <p>
                    ${product.description}
                </p>

                <h3>
                    $${product.price}
                </h3>

                <p>
                    ⭐ ${product.rating}
                </p>

                <button 
                    class="order-btn"
                    onclick="orderProduct(${product.id})"
                >
                    Order Now
                </button>

            </div>

        `;

    });
}


// ===============================
// SEARCH PRODUCT
// ===============================
async function searchProduct() {

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {
        alert("Please enter a product name");
        return;
    }

    try {

        const response = await fetch(
            `https://dummyjson.com/products/search?q=${searchValue}`
        );

        const data = await response.json();

        if (data.products.length === 0) {
            searchResult.innerHTML = `
                <p>❌ No product found.</p>
            `;
            return;
        }

        // Display search results at the top
        searchResult.innerHTML = "";

        data.products.forEach(function(product) {

            searchResult.innerHTML += `

                <div class="product-card">

                    <img 
                        src="${product.thumbnail}" 
                        alt="${product.title}"
                    >

                    <h2>
                        ${product.title}
                    </h2>

                    <p>
                        ${product.description}
                    </p>

                    <h3>
                        $${product.price}
                    </h3>

                    <p>
                        ⭐ ${product.rating}
                    </p>

                    <button 
                        class="order-btn"
                        onclick="orderProduct(${product.id})"
                    >
                        Order Now
                    </button>

                </div>

            `;

        });

        // Move to search result
        searchResult.scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {

        console.log("Error:", error);

        searchResult.innerHTML = `
            <p>❌ Something went wrong.</p>
        `;
    }
}


// ===============================
// ORDER PRODUCT
// ===============================

function orderProduct(productId) {

    // Add product to cart
    cart.push(productId);

    // Update cart count
    cartCount.textContent = cart.length;

    // Show popup
    const cartPopup = document.getElementById("cartPopup");

    cartPopup.classList.add("show");

    // Hide popup after 3 seconds
    setTimeout(function() {

        cartPopup.classList.remove("show");

    }, 3000);

}


// ===============================
// SEARCH BUTTON CLICK
// ===============================

searchBtn.addEventListener(
    "click",
    searchProduct
);


// ===============================
// ENTER KEY SEARCH
// ===============================

searchInput.addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {

            searchProduct();

        }

    }
);


// ===============================
// LOAD PRODUCTS
// ===============================

getAllProducts();