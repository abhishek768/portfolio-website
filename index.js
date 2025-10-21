// ==========================
// Mobile menu toggle
// ==========================
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
  // change icon text between menu/close
  if (menuBtn.textContent.trim() === "☰") {
    menuBtn.textContent = "✕";
  } else {
    menuBtn.textContent = "☰";
  }
});

// ==========================
// Close menu on link click (mobile UX)
// ==========================
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});

// ==========================
// Footer Year
// ==========================
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ==========================
// Contact Form (basic demo)
// ==========================
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const msg = contactForm.querySelector("textarea").value.trim();

    if (!name || !email || !msg) {
      alert("⚠️ Please fill out all fields.");
      return;
    }

    // Demo only
    alert(`✅ Thanks ${name}, your message has been sent!`);
    contactForm.reset();
  });
}
