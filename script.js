document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger-menu");
  const navLinks = document.querySelector(".nav-links");
  const body = document.body;

  // Toggle hamburger menu and navigation links
  hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
    body.classList.toggle("menu-open");
  });

  // Smooth scroll and close menu when a navigation link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault(); // Mencegah perilaku default link (lompat langsung)

      const targetId = this.getAttribute("href"); // Dapatkan ID target dari href
      const targetSection = document.querySelector(targetId); // Dapatkan elemen target

      if (targetSection) {
        // Gulir ke elemen target dengan efek smooth
        window.scrollTo({
          top:
            targetSection.offsetTop -
            (hamburger.style.display !== "none" ? 70 : 0), // Sesuaikan offset jika navbar fix
          behavior: "smooth",
        });

        // Tutup menu setelah link diklik (untuk mobile)
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
        body.classList.remove("menu-open");
      }
    });
  });
});
