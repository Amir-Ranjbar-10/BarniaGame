
// BarniaGame

// ==================================
// BARNIAGAME - MAIN JAVASCRIPT
// ==================================


// THEME SYSTEM

const themeButton = document.querySelector(".theme-btn");


const sunIcon = `
<svg class="theme-icon" viewBox="0 0 24 24" fill="none"
     xmlns="http://www.w3.org/2000/svg">

    <circle cx="12" cy="12" r="4.2" fill="currentColor"/>

    <g stroke="currentColor" stroke-width="1.8"
       stroke-linecap="round">
        <path d="M12 2V4"/>
        <path d="M12 20V22"/>
        <path d="M4.93 4.93L6.35 6.35"/>
        <path d="M17.65 17.65L19.07 19.07"/>
        <path d="M2 12H4"/>
        <path d="M20 12H22"/>
        <path d="M4.93 19.07L6.35 17.65"/>
        <path d="M17.65 6.35L19.07 4.93"/>
    </g>

</svg>
`;



const moonIcon = `
<svg class="theme-icon" viewBox="0 0 24 24" fill="none"
     xmlns="http://www.w3.org/2000/svg">
    <path
        d="M19.2 15.1C17.9 16.3 16.2 17 14.3 17
           C9.8 17 6.2 13.4 6.2 8.9
           C6.2 7.1 6.8 5.5 7.8 4.2
           C4.5 5.7 2.2 9 2.2 12.8
           C2.2 17.8 6.2 21.8 11.2 21.8
           C15.1 21.8 18.5 19.4 19.9 15.9
           C19.7 15.6 19.5 15.3 19.2 15.1Z"
        fill="currentColor"/>
</svg>
`;


function setTheme(isLight) {
    document.body.classList.toggle("light-theme", isLight);

    themeButton.innerHTML = isLight ? moonIcon : sunIcon;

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
