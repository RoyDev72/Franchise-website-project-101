const navMenu = document.querySelector(".nav-menu");
const dropdownToggle = document.querySelector(".dropdown-toggle");
const modal = document.getElementById("successModal");

function toggleMenu() {
  if (!navMenu) return;
  navMenu.classList.toggle("active");
}

function closeModal() {
  if (!modal) return;
  modal.style.display = "none";
}

function showSuccessModal() {
  if (!modal) return;
  modal.style.display = "block";
  setTimeout(closeModal, 5000);
}

function toggleFAQ(element) {
  const currentItem = element.parentElement;
  document.querySelectorAll(".faq-item").forEach((item) => {
    if (item !== currentItem) item.classList.remove("active");
  });
  currentItem.classList.toggle("active");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  const cleanPhone = phone.replace(/[\s()-]/g, "");
  return /^\d{3}[-.\s]?\d{3}[-.\s]?\d{4}$/.test(cleanPhone);
}

function handleFormSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const fullname = formData.get("fullname").trim();
  const email = formData.get("email").trim();
  const phone = formData.get("phone").trim();
  const city = formData.get("city").trim();
  const state = formData.get("state").trim();

  if (!fullname || !email || !phone || !city || !state) {
    alert("Please fill in all required fields.");
    return;
  }

  if (!isValidEmail(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (!isValidPhone(phone)) {
    alert("Please enter a valid phone number (e.g., (555) 123-4567).");
    return;
  }

  const inquiryData = {
    fullName: fullname,
    email,
    phone,
    city,
    state,
    experience: formData.get("experience"),
    investment: formData.get("investment"),
    interests: Array.from(formData.getAll("interests")),
    message: formData.get("message").trim(),
    submittedAt: new Date().toISOString(),
  };

  const inquiries = JSON.parse(
    localStorage.getItem("franchiseInquiries") || "[]",
  );
  inquiries.push(inquiryData);
  localStorage.setItem("franchiseInquiries", JSON.stringify(inquiries));

  event.target.reset();
  showSuccessModal();
}

function formatPhoneInput(value) {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function setupNavigation() {
  if (!navMenu) return;

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (
        link.classList.contains("dropdown-toggle") &&
        window.innerWidth <= 768
      ) {
        return;
      }
      navMenu.classList.remove("active");
    });
  });

  if (dropdownToggle) {
    dropdownToggle.addEventListener("click", (event) => {
      if (window.innerWidth <= 768) {
        event.preventDefault();
        const dropdown = dropdownToggle.closest(".nav-dropdown");
        if (dropdown) dropdown.classList.toggle("open");
      }
    });
  }
}

function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const section = document.querySelector(href);
      if (!section) return;
      event.preventDefault();
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function setupNavActiveState() {
  const hashLinks = Array.from(
    document.querySelectorAll('.nav-menu a[href^="#"]'),
  );
  if (hashLinks.length === 0) return;

  window.addEventListener("scroll", () => {
    let currentId = "";
    document.querySelectorAll("section[id]").forEach((section) => {
      if (window.scrollY >= section.offsetTop - 200) {
        currentId = section.id;
      }
    });

    hashLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });
}

function setupFormInputs() {
  document.querySelectorAll('input[type="email"]').forEach((input) => {
    input.addEventListener("blur", () => {
      if (!input.value) {
        input.style.borderColor = "#ecf0f1";
        return;
      }
      input.style.borderColor = isValidEmail(input.value)
        ? "#ecf0f1"
        : "#e74c3c";
    });
  });

  document.querySelectorAll('input[type="tel"]').forEach((input) => {
    input.addEventListener("blur", () => {
      if (!input.value) {
        input.style.borderColor = "#ecf0f1";
        return;
      }
      input.style.borderColor = isValidPhone(input.value)
        ? "#ecf0f1"
        : "#e74c3c";
    });
  });

  const phoneInput = document.getElementById("phone");
  if (phoneInput) {
    phoneInput.addEventListener("input", (event) => {
      event.target.value = formatPhoneInput(event.target.value);
    });
  }
}

function setupModalEvents() {
  window.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupSmoothScroll();
  setupNavActiveState();
  setupFormInputs();
  setupModalEvents();
});
