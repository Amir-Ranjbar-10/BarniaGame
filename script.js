const themeButton = document.getElementById("themeButton");
const themeIcon = document.getElementById("themeIcon");
const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");
const searchForm = document.getElementById("searchForm");
const gameSearch = document.getElementById("gameSearch");

function setTheme(isLight) {
    document.body.classList.toggle("light-theme", isLight);
    themeButton.classList.toggle("light-mode", isLight);

    if (isLight) {
        themeIcon.innerHTML = '<use href="#moon"></use>';
    } else {
        themeIcon.innerHTML = '<use href="#sun"></use>';
    }

    themeButton.setAttribute(
        "aria-label",
        isLight ? "فعال کردن حالت تاریک" : "فعال کردن حالت روشن"
    );

    localStorage.setItem("barnia-theme", isLight ? "light" : "dark");
}

setTheme(localStorage.getItem("barnia-theme") === "light");

themeButton.addEventListener("click", function() {
    const isLight = document.body.classList.contains("light-theme");
    setTheme(!isLight);
});

function closeMenu() {
    mainNav.classList.remove("active");
    menuButton.innerHTML = '<svg><use href="#menu"></use></svg>';
    menuButton.setAttribute("aria-label", "باز کردن منو");
}

menuButton.addEventListener("click", function() {
    const isOpen = mainNav.classList.toggle("active");

    if (isOpen) {
        menuButton.innerHTML = '<svg><use href="#close"></use></svg>';
        menuButton.setAttribute("aria-label", "بستن منو");
    } else {
        menuButton.innerHTML = '<svg><use href="#menu"></use></svg>';
        menuButton.setAttribute("aria-label", "باز کردن منو");
    }
});

mainNav.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("click", function(event) {
    if (
        !mainNav.contains(event.target) &&
        !menuButton.contains(event.target)
    ) {
        closeMenu();
    }
});

const sliders = [];

document.querySelectorAll(".game-panel").forEach(function(panel) {
    const track = panel.querySelector(".slider-track");
    const cards = track.querySelectorAll(".game-card");
    const previousButton = panel.querySelector(".slider-btn.prev");
    const nextButton = panel.querySelector(".slider-btn.next");
    const pagination = panel.querySelector(".slider-pagination");

    let currentIndex = 0;
    let autoPlay = null;

    function getVisibleCards() {
        return Array.from(cards).filter(function(card) {
            return !card.classList.contains("search-hidden");
        });
    }

    function updateSlider() {
        const visibleCards = getVisibleCards();

        if (visibleCards.length === 0) {
            currentIndex = 0;
            track.style.transform = "translateX(0)";
            pagination.innerHTML = "";
            previousButton.disabled = true;
            nextButton.disabled = true;
            return;
        }

        if (currentIndex >= visibleCards.length) {
            currentIndex = 0;
        }

        track.style.transform = "translateX(" + currentIndex * 100 + "%)";
        pagination.innerHTML = "";

        visibleCards.forEach(function(card, index) {
            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "slider-dot";
            dot.setAttribute("aria-label", "رفتن به اسلاید " + (index + 1));

            if (index === currentIndex) {
                dot.classList.add("active");
            }

            dot.addEventListener("click", function() {
                currentIndex = index;
                updateSlider();
                restartAutoPlay();
            });

            pagination.appendChild(dot);
        });

        const hasMultipleCards = visibleCards.length > 1;

        previousButton.disabled = !hasMultipleCards;
        nextButton.disabled = !hasMultipleCards;
    }

    function moveNext() {
        const visibleCards = getVisibleCards();

        if (visibleCards.length < 2) {
            return;
        }

        currentIndex++;

        if (currentIndex >= visibleCards.length) {
            currentIndex = 0;
        }

        updateSlider();
    }

    function movePrevious() {
        const visibleCards = getVisibleCards();

        if (visibleCards.length < 2) {
            return;
        }

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = visibleCards.length - 1;
        }

        updateSlider();
    }

    function stopAutoPlay() {
        if (autoPlay !== null) {
            clearInterval(autoPlay);
            autoPlay = null;
        }
    }

    function startAutoPlay() {
        stopAutoPlay();

        if (getVisibleCards().length < 2) {
            return;
        }

        autoPlay = setInterval(moveNext, 4500);
    }

    function restartAutoPlay() {
        startAutoPlay();
    }

    previousButton.addEventListener("click", function() {
        movePrevious();
        restartAutoPlay();
    });

    nextButton.addEventListener("click", function() {
        moveNext();
        restartAutoPlay();
    });

    panel.addEventListener("mouseenter", stopAutoPlay);
    panel.addEventListener("mouseleave", startAutoPlay);
    panel.addEventListener("touchstart", stopAutoPlay, { passive: true });
    panel.addEventListener("touchend", startAutoPlay, { passive: true });

    sliders.push({
        reset: function() {
            currentIndex = 0;
            updateSlider();
            restartAutoPlay();
        }
    });

    updateSlider();
    startAutoPlay();
});

function filterGames() {
    const query = gameSearch.value.trim().toLowerCase();

    document.querySelectorAll(".game-card").forEach(function(card) {
        const text = card.textContent.toLowerCase();
        card.classList.toggle(
            "search-hidden",
            query !== "" && !text.includes(query)
        );
    });

    sliders.forEach(function(slider) {
        slider.reset();
    });
}

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    filterGames();

    document.getElementById("games").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    searchForm.classList.remove("search-open");
});

gameSearch.addEventListener("input", function() {
    if (gameSearch.value.trim() === "") {
        filterGames();
    }
});

const searchButton = searchForm.querySelector("button");

searchButton.addEventListener("click", function(event) {
    if (window.matchMedia("(max-width: 650px)").matches) {
        if (!searchForm.classList.contains("search-open")) {
            event.preventDefault();
            searchForm.classList.add("search-open");
            gameSearch.focus();
        }
    }
});

document.addEventListener("click", function(event) {
    if (
        window.matchMedia("(max-width: 650px)").matches &&
        !searchForm.contains(event.target) &&
        gameSearch.value.trim() === ""
    ) {
        searchForm.classList.remove("search-open");
    }
});