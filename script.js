const mobileMenuButton = document.querySelector(".mobile-menu");
const navigation = document.querySelector("nav");

mobileMenuButton?.addEventListener("click", () => {
    navigation?.classList.toggle("open");
    const isOpen = navigation?.classList.contains("open") ?? false;
    mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
});