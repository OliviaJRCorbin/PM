const menuToggleBtn = document.querySelector("#menu-toggle-btn");
const navLinks = document.querySelector("#nav-links");

if (menuToggleBtn && navLinks) {
  menuToggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

const contactForm = document.querySelector(".contact-section form");

if (contactForm) {
  contactForm.setAttribute("novalidate", "");

  const fields = contactForm.querySelectorAll("input[required], textarea[required]");

  const showError = (field, message) => {
    const group = field.closest(".form-group");
    const errorSpan = group ? group.querySelector(".error-message") : null;

    field.setAttribute("aria-invalid", "true");
    if (errorSpan) {
      errorSpan.setAttribute("role", "alert");
      errorSpan.textContent = message;
    }
  };

  const clearError = (field) => {
    const group = field.closest(".form-group");
    const errorSpan = group ? group.querySelector(".error-message") : null;

    field.removeAttribute("aria-invalid");
    if (errorSpan) {
      errorSpan.removeAttribute("role");
      errorSpan.textContent = "";
    }
  };

  const validateField = (field) => {
    const value = field.value.trim();
    const label = contactForm.querySelector(`label[for="${field.id}"]`);
    const fieldName = label ? label.textContent.replace("*", "").trim() : "This field";

    if (value === "") {
      showError(field, `${fieldName} is required.`);
      return false;
    }

    if (field.type === "email" && !field.validity.valid) {
      showError(field, "Please enter a valid email address.");
      return false;
    }

    if (field.type === "tel") {
      const digitsOnly = value.replace(/\D/g, "");
      if (digitsOnly.length < 7) {
        showError(field, "Please enter a valid phone number.");
        return false;
      }
    }

    clearError(field);
    return true;
  };

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      validateField(field);
    });
  });

  contactForm.addEventListener("submit", (event) => {
    let firstInvalidField = null;

    fields.forEach((field) => {
      const isValid = validateField(field);
      if (!isValid && !firstInvalidField) {
        firstInvalidField = field;
      }
    });

    if (firstInvalidField) {
      event.preventDefault();
      firstInvalidField.focus();
    }
  });
}
