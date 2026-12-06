const pageButtons = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");
const mainNav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");

function showPage(pageName) {
  pages.forEach(page => page.classList.toggle("active", page.id === pageName));
  navLinks.forEach(link => link.classList.toggle("active", link.dataset.page === pageName));
  mainNav.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

pageButtons.forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();
    showPage(button.dataset.page);
  });
});

menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
