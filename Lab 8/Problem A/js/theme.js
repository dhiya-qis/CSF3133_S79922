document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const form = document.getElementById("enquiryForm");
  const successAlert = document.getElementById("formSuccess");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.classList.add("was-validated");

      if (form.checkValidity()) {
        if (successAlert) {
          successAlert.classList.remove("d-none");
        }
      } else if (successAlert) {
        successAlert.classList.add("d-none");
      }
    });
  }

  const menuEl = document.getElementById("menu");
  const navLinks = document.querySelectorAll("#menu .nav-link");

  if (menuEl && typeof bootstrap !== "undefined" && bootstrap.Collapse) {
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (menuEl.classList.contains("show")) {
          bootstrap.Collapse.getOrCreateInstance(menuEl).hide();
        }
      });
    });
  }
});
