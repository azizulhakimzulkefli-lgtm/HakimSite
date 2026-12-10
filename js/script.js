
/* =========================================
   HAKIM PERSONAL PORTFOLIO
   IMD318 INDIVIDUAL PROJECT
   MAIN JAVASCRIPT
========================================= */

/* 1. DIGITAL CLOCK */
function updateClock() {
    const clock = document.getElementById("digitalClock");

    if (!clock) return;

    const now = new Date();

    const dateOptions = {
        timeZone: "Asia/Kuala_Lumpur",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    const timeOptions = {
        timeZone: "Asia/Kuala_Lumpur",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    };

    const date = now.toLocaleDateString("en-MY", dateOptions);
    const time = now.toLocaleTimeString("en-MY", timeOptions);

    clock.textContent = date + " | " + time;
}

updateClock();
setInterval(updateClock, 1000);


/* 2. COPYRIGHT YEAR */
const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* 3. LAST UPDATED */
const updatedElement = document.getElementById("lastUpdated");

if (updatedElement) {
    const lastUpdated = new Date("2026-12-09T00:00:00");

    updatedElement.textContent = lastUpdated.toLocaleDateString("en-MY", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


/* 4. WELCOME NOTIFICATION */
document.addEventListener("DOMContentLoaded", function () {

    const welcomeToast = document.getElementById("welcomeToast");
    const closeToast = document.getElementById("closeToast");

    if (welcomeToast) {
        setTimeout(function () {
            welcomeToast.classList.add("show");
        }, 1500);
    }

    if (closeToast && welcomeToast) {
        closeToast.addEventListener("click", function () {
            welcomeToast.classList.remove("show");
        });
    }

});


/* 5. MOBILE NAVIGATION */
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "×" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

            menuToggle.textContent = "☰";

        });

    });

});


/* 6. PROFILE IMAGE FALLBACK */
document.addEventListener("DOMContentLoaded", function () {

    const profileImage = document.getElementById("profileImage");
    const avatarFallback = document.getElementById("avatarFallback");

    if (!profileImage || !avatarFallback) return;

    profileImage.addEventListener("error", function () {
        profileImage.style.display = "none";
        avatarFallback.style.display = "block";
    });

    profileImage.addEventListener("load", function () {
        avatarFallback.style.display = "none";
    });

    if (profileImage.complete && profileImage.naturalWidth === 0) {
        profileImage.style.display = "none";
        avatarFallback.style.display = "block";
    }

});


/* 7. PAGE TRANSITION */
document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll('a[href]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const destination = link.getAttribute("href");

            if (
                !destination ||
                destination.startsWith("#") ||
                link.target === "_blank" ||
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return;
            }

            if (!/\.html(?:[?#].*)?$/i.test(destination)) {
                return;
            }

            event.preventDefault();

            document.body.classList.add("page-leave");

            setTimeout(function () {
                window.location.href = destination;
            }, 300);

        });

    });

});


/* 8. CINEMATIC INTRO - ALL PAGES */
document.addEventListener("DOMContentLoaded", function () {

    const intro = document.getElementById("intro-screen");
    const enterButton = document.getElementById("intro-enter");
    const pageName = document.getElementById("intro-page-name");

    if (!intro || !enterButton) return;

    if (pageName) {
        pageName.textContent = document.body.dataset.page || "MY JOURNEY";
    }

    document.body.style.overflow = "hidden";

    enterButton.addEventListener("click", function () {

    intro.classList.add("intro-hidden");

    document.body.style.overflow = "auto";
    document.documentElement.style.overflow = "auto";

    document.body.style.height = "auto";
    document.documentElement.style.height = "auto";

    setTimeout(function () {
        intro.remove();

        document.body.style.overflowY = "auto";
        document.documentElement.style.overflowY = "auto";

    }, 900);

});

});


/* 9. CONSOLE MESSAGE */
console.log("Welcome to Hakim's Personal Portfolio Website!");
console.log("Website developed for IMD318 Individual Project.");
