// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((el) => {
      if (el.isIntersecting) {
        el.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 },
);
revealEls.forEach((el) => observer.observe(el));

// Form handler
function handleSend() {
  const btn = document.querySelector(".contact-form .btn-primary");
  btn.textContent = "✅ Yuborildi!";
  btn.style.background = "#6ee7b7";
  setTimeout(() => {
    btn.textContent = "✉ Xabar yuborish";
    btn.style.background = "";
  }, 3000);
}

// Smooth active nav
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  sections.forEach((section) => {
    const offset = section.offsetTop - 100;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav a[href="#${id}"]`);
    if (link && scrollY >= offset && scrollY < offset + height) {
      document.querySelectorAll(".nav a").forEach((a) => (a.style.color = ""));
      link.style.color = "#fff";
    }
  });
});
