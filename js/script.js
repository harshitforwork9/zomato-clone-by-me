// Smooth placeholder animation
const searchInput = document.querySelector("main input");

const placeholders = [
    "Search for restaurant, cuisine or a dish",
    "Search for burgers, biryani, pizza...",
    "Order food from your favourite place",
    "Discover the best food near you"
];

let index = 0;

setInterval(() => {
    index = (index + 1) % placeholders.length;
    searchInput.classList.add("fade");

    setTimeout(() => {
        searchInput.placeholder = placeholders[index];
        searchInput.classList.remove("fade");
    }, 300);
}, 3000);

// Focus animation
searchInput.addEventListener("focus", () => {
    searchInput.style.transform = "scale(1.03)";
});

searchInput.addEventListener("blur", () => {
    searchInput.style.transform = "scale(1)";
});

// Header scroll effect
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.background = "rgba(226,55,68,0.95)";
        header.style.transition = "0.3s";
    } else {
        header.style.background = "transparent";
    }
});
