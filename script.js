// 1. Dark / Light Mode Toggle
const themeToggleBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  if (themeToggleBtn) themeToggleBtn.textContent = "Light Mode";
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  });
}

// 2. Contact Form Email Validation
const contactForm = document.querySelector("#contact form");
const emailInput = document.getElementById("email");
const nameInput = document.getElementById("name");
const messageInput = document.getElementById("message");

let statusBox = document.getElementById("form-status");
if (!statusBox && contactForm) {
  statusBox = document.createElement("p");
  statusBox.id = "form-status";
  statusBox.setAttribute("role", "status");
  statusBox.style.marginTop = "10px";
  statusBox.style.fontWeight = "600";
  contactForm.appendChild(statusBox);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

if (contactForm && emailInput) {
  contactForm.setAttribute("novalidate", "");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailVal = emailInput.value.trim();

    if (!emailVal || !isValidEmail(emailVal)) {
      statusBox.textContent = "Please enter a valid email address.";
      statusBox.style.color = "#b91c1c";
      emailInput.focus();
      return;
    }

    if (nameInput && messageInput && (!nameInput.value.trim() || !messageInput.value.trim())) {
      statusBox.textContent = "Please fill in your name and message before sending.";
      statusBox.style.color = "#b91c1c";
      return;
    }

    statusBox.textContent = "Form validated! Your message is ready to send.";
    statusBox.style.color = "#15803d";
    contactForm.reset();
  });
}

// 3. Back to Top Button
const backToTopBtn = document.getElementById("back-to-top");

function toggleBackToTop() {
  if (!backToTopBtn) return;
  if (window.scrollY > 250) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
}

window.addEventListener("scroll", toggleBackToTop);

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}