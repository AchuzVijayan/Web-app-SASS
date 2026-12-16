const themeToggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const themeStorageKey = "flowpilot-theme";
const copyrightYear = document.querySelector("[data-current-year]");

if (copyrightYear) {
  const currentYear = String(new Date().getFullYear());
  copyrightYear.textContent = currentYear;
  copyrightYear.setAttribute("datetime", currentYear);
}

function readSavedTheme() {
  try {
    return localStorage.getItem(themeStorageKey) === "dark" ? "dark" : "light";
  } catch (error) {
    console.warn("FlowPilot could not read the saved theme preference.", error);
    return "light";
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch (error) {
    console.warn("FlowPilot could not save the theme preference.", error);
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
  );
  themeColor.content = theme === "dark" ? "#171622" : "#f8f9ff";
}

applyTheme(readSavedTheme());

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  saveTheme(nextTheme);
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

function closeNavigation() {
  if (!menuToggle || !primaryNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.querySelector(".sr-only").textContent = "Open navigation menu";
  primaryNav.classList.remove("is-open");
  document.body.classList.remove("nav-open");
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.querySelector(".sr-only").textContent = isOpen
      ? "Open navigation menu"
      : "Close navigation menu";
    primaryNav.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("nav-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a[href^='#']") : null;
    if (!link) return;

    const destination = document.querySelector(link.hash);
    if (!destination) return;

    event.preventDefault();
    closeNavigation();
    history.pushState(null, "", link.hash);

    const heading = destination.querySelector("h1, h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }

    destination.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeNavigation();
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) {
      const menuButtonHasFocus = document.activeElement === menuToggle;
      closeNavigation();
      if (menuButtonHasFocus) primaryNav.querySelector("a")?.focus();
    }
  });
}

const billingInputs = document.querySelectorAll('input[name="billing"]');
const priceElements = document.querySelectorAll(".price-line strong[data-monthly]");
const captionElements = document.querySelectorAll(".billing-caption[data-monthly-caption]");

function formatPrice(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

function updatePricing(billingPeriod) {
  priceElements.forEach((element) => {
    const monthlyPrice = Number(element.dataset.monthly);
    const yearlyPrice = Number(element.dataset.yearly);
    element.textContent = formatPrice(billingPeriod === "yearly" ? yearlyPrice : monthlyPrice);
  });

  captionElements.forEach((element) => {
    element.textContent = billingPeriod === "yearly"
      ? element.dataset.yearlyCaption
      : element.dataset.monthlyCaption;
  });
}

billingInputs.forEach((input) => {
  input.addEventListener("change", () => {
    if (input.checked) updatePricing(input.value);
  });
});

const signupDialog = document.querySelector("#signup-dialog");
const signupForm = document.querySelector("#signup-form");
const signupTitle = document.querySelector("#signup-title");
const signupPlan = document.querySelector("#signup-selected-plan");
const signupStatus = document.querySelector("#signup-status");

if (signupDialog && signupForm && signupTitle && signupPlan && signupStatus) {
  document.querySelectorAll("[data-open-signup]").forEach((button) => {
    button.addEventListener("click", () => {
      const plan = button.dataset.signupPlan || "Starter";
      signupTitle.textContent = plan === "Professional"
        ? "Start your Professional trial"
        : "Start with FlowPilot";
      signupPlan.textContent = `${plan} plan`;
      signupForm.reset();
      signupStatus.hidden = true;
      signupStatus.textContent = "";
      signupDialog.showModal();
    });
  });

  signupDialog.querySelector("[data-close-signup]")?.addEventListener("click", () => {
    signupDialog.close();
  });

  signupDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      signupDialog.close();
    }
  });

  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!signupForm.reportValidity()) return;

    signupStatus.textContent =
      "Your details pass validation. This demo does not create an account or send your information.";
    signupStatus.hidden = false;
  });
}

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const isExpanded = question.getAttribute("aria-expanded") === "true";
    const answer = document.getElementById(question.getAttribute("aria-controls"));

    if (!answer) return;

    question.setAttribute("aria-expanded", String(!isExpanded));
    answer.hidden = isExpanded;
  });
});
