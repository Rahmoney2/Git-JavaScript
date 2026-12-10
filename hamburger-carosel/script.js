//select Elements

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector("#navLinks");

// Handle Hamburger click

hamburger.addEventListener("click", () => {

    //Toggle the menu class
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("open");

    // update accessibility state
    const isOpen = hamburger.classList.contains("active");

    hamburger.setAttribute("aria-expanded", isOpen);

    hamburger.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

//Close Menu when a link is clicked

navLinks.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {

        hamburger.classList.remove("active");

        navLinks.classList.remove("open");

        hamburger.setAttribute("aria-expanded", "false");

        hamburger.setAttribute("aria-label", "Open navigation menu");
    }
});

//close menu with escape key

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        hamburger.classList.remove("active");
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "open navigation menu");
    }
})