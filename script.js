document.addEventListener("DOMContentLoaded", () => {
  const config = window.CALIFAX_CONFIG || {};
  const whatsappNumber = String(config.whatsappNumber || "").replace(/\D/g, "");
  const emailAddress = config.emailAddress || "";

  // Keep every WhatsApp call consistent by building links from config.js.
  document.querySelectorAll(".whatsapp-link").forEach((link) => {
    link.href = whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Califax-Tech, I would like to discuss a digital project.")}`
      : "#";
  });

  document.querySelectorAll(".email-link").forEach((link) => {
    link.textContent = emailAddress;
    link.href = `mailto:${emailAddress}`;
  });

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  function closeMenu() {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    document.body.classList.remove("menu-open");
  }

  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    document.body.classList.toggle("menu-open", isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const form = document.querySelector("#inquiry-form");
  if (form) {
    const fields = {
      name: form.elements.name,
      contact: form.elements.contact,
      service: form.elements.service,
      message: form.elements.message
    };

    function setError(fieldName, message) {
      const field = fields[fieldName];
      const error = document.querySelector(`#${fieldName}-error`);
      field.classList.toggle("invalid", Boolean(message));
      field.setAttribute("aria-invalid", String(Boolean(message)));
      field.setAttribute("aria-describedby", `${fieldName}-error`);
      error.textContent = message;
    }

    function validate() {
      let valid = true;
      if (!fields.name.value.trim()) {
        setError("name", "Please enter your name.");
        valid = false;
      } else setError("name", "");

      if (!fields.contact.value.trim()) {
        setError("contact", "Please enter an email address or phone number.");
        valid = false;
      } else setError("contact", "");

      if (!fields.service.value) {
        setError("service", "Please choose a service.");
        valid = false;
      } else setError("service", "");

      if (!fields.message.value.trim()) {
        setError("message", "Please tell us a little about your project.");
        valid = false;
      } else setError("message", "");
      return valid;
    }

    Object.keys(fields).forEach((fieldName) => {
      fields[fieldName].addEventListener("input", () => {
        if (fields[fieldName].classList.contains("invalid")) validate();
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validate()) {
        form.querySelector(".invalid")?.focus();
        return;
      }

      const text = [
        "Hello Califax-Tech,",
        "",
        `Name: ${fields.name.value.trim()}`,
        `Email or phone: ${fields.contact.value.trim()}`,
        `Service: ${fields.service.value}`,
        `Message: ${fields.message.value.trim()}`
      ].join("\n");

      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener");
    });
  }
});
