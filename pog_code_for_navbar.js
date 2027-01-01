const menuBtn = document.querySelector(".menu-btn");
const menuDisplay = document.querySelector(".menu-display");
const listOfItem = [
    "about", "home", "address", "contact-us", "teachings-navbar",
    "prayers-navbar", "prophecies-navbar", "mirracles-navbar",
    "events-navbar"
];
const dictionary = {
    "about": "pog_vision.html", "home": "index.html", 
    "address": "pog_addresses.html", "teachings-navbar": "pog_teaching.html",
    "prayers-navbar": "pog_prayer.html", "prophecies-navbar": "pog_prophecy.html",
    "mirracles-navbar": "pog_mirracles_and_healing.html", "events-navbar": "pog_events.html",
    "contact-us": "contact_us.html"
};
// The menu stays open across pages until the X is pressed.
let menuOpen = false;

function setMenu(open) {
    menuOpen = open;
    menuBtn.classList.toggle("open", open);
    menuDisplay.classList.toggle("open", open);
    try { sessionStorage.setItem("menuOpen", open ? "1" : "0"); } catch (e) {}
}

function restoreMenu() {
    let saved = null;
    try { saved = sessionStorage.getItem("menuOpen"); } catch (e) {}
    const parts = [menuBtn, ...menuBtn.querySelectorAll("*")];
    parts.forEach(p => p.style.transition = "none"); // no re-opening animation
    setMenu(saved === "1");
    menuBtn.offsetWidth;
    parts.forEach(p => p.style.transition = "");
}

menuBtn.addEventListener("click", () => setMenu(!menuOpen));
window.addEventListener("pageshow", restoreMenu); // also covers the Back button
restoreMenu();

function addEvents() {
    listOfItem.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener("click", () => {
            window.location.href = dictionary[id]
            });
        }
    });
}


addEvents()            
