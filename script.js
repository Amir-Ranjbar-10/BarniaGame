
// BarniaGame

// ==================================
// BARNIAGAME - MAIN JAVASCRIPT
// ==================================

// THEME SYSTEM

const themeButton = document.querySelector(".theme-btn");

function setTheme(isLight) {
    document.body.classList.toggle("light-theme", isLight);

    themeButton.textContent = isLight ? "🌙" : "☀️";

    themeButton.setAttribute(
        "aria-label",
        isLight ? "فعال کردن حالت تاریک" : "فعال کردن حالت روشن"
    );

    localStorage.setItem("barnia-theme", isLight ? "light" : "dark");
}

// Load saved theme
const savedTheme = localStorage.getItem("barnia-theme");

setTheme(savedTheme === "light");

// Toggle theme
themeButton.addEventListener("click", () => {
    const isLight = !document.body.classList.contains("light-theme");

    setTheme(isLight);
});

// SIDEBAR MENU

const menuButton = document.querySelector(".menu-btn");
const sidebar = document.querySelector("#sidebar");

menuButton.addEventListener("click", () => {
    sidebar.classList.toggle("active");
    menuButton.classList.toggle("active");
});
