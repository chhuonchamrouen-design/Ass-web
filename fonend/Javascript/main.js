
// ================= MOBILE MENU =================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("show");
});


// ================= SEARCH =================

const searchToggle = document.getElementById("searchToggle");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

const restaurantCards = document.querySelectorAll(".restaurant-card");
const noResults = document.getElementById("noResults");

searchToggle.addEventListener("click", () => {
    searchBox.classList.toggle("show");
});

function searchRestaurants() {

    const keyword = searchInput.value.toLowerCase().trim();
    let found = 0;

    restaurantCards.forEach(card => {

        const restaurantName = card.querySelector("h3").textContent.toLowerCase();
        const category = card.dataset.category.toLowerCase();

        if (
            restaurantName.includes(keyword) ||
            category.includes(keyword)
        ) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }

    });

    noResults.style.display = found === 0 ? "block" : "none";
}

searchButton.addEventListener("click", searchRestaurants);

searchInput.addEventListener("input", searchRestaurants);


// ================= CATEGORY FILTER =================

const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(category => {

    category.addEventListener("click", () => {

        const selectedCategory = category.dataset.category;

        // Remove old selected category
        categoryCards.forEach(item => {
            item.classList.remove("selected");
        });

        category.classList.add("selected");

        let found = 0;

        restaurantCards.forEach(card => {

            if (card.dataset.category === selectedCategory) {
                card.style.display = "block";
                found++;
            } else {
                card.style.display = "none";
            }

        });

        noResults.style.display = found === 0 ? "block" : "none";

        document.getElementById("restaurants").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ================= ADD TO CART =================

let cart = JSON.parse(localStorage.getItem("quickbiteCart")) || [];

const cartCount = document.getElementById("cartCount");

function updateCart() {

    const totalQuantity = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    cartCount.textContent = totalQuantity;

    localStorage.setItem("quickbiteCart", JSON.stringify(cart));
}

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        button.innerHTML = 'Added <i class="fa-solid fa-check"></i>';

        setTimeout(() => {
            button.innerHTML = 'Add to Cart <i class="fa-solid fa-plus"></i>';
        }, 1000);

    });

});

updateCart();


// ================= FAVORITES =================

const favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("active");

        const icon = button.querySelector("i");

        if (button.classList.contains("active")) {
            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");
        } else {
            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");
        }

    });

});


// ================= NEWSLETTER =================

const newsletterForm = document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", (event) => {

    event.preventDefault();

    alert("Thank you for subscribing to QuickBite!");

    newsletterForm.reset();

});
