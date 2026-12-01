const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Stäng meny" : "Öppna meny"
        );
    });
}