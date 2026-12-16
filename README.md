<div align="center">

# ✨ FlowPilot

### Work smarter. Automate everything.

A polished, responsive landing page for a fictional AI-powered productivity platform.
Built with **HTML, CSS, and vanilla JavaScript**—no framework or build step.

[Explore the features](#-features) · [Run it locally](#-run-locally) · [Accessibility](#-accessibility)

<br />

![HTML5](https://img.shields.io/badge/HTML5-semantic-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-responsive-1572B6?logo=css3&logoColor=white)
![Vanilla JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![No framework](https://img.shields.io/badge/framework-none-7657E8)

</div>

---

## 👀 About the project

FlowPilot brings tasks, teams, schedules, and AI-powered automation together in one calm, modern SaaS experience. This project is a **frontend-only demo** designed to showcase a complete product landing page and its interactions.

> **Demo note:** The signup form validates in your browser, but does not create an account, transmit, or store your information. Contact addresses use `.example` placeholders and should be replaced before publishing.

## ✨ Features

| | |
|---|---|
| 🧭 **Responsive navigation** | Section links, keyboard-friendly mobile menu, and smooth scrolling |
| 🌗 **Light & dark themes** | Theme choice persists in `localStorage` |
| 💳 **Interactive pricing** | Monthly/yearly switch with a 20% yearly discount |
| ✉️ **Signup dialog** | Plan-aware form with required name and email validation |
| ❓ **Expandable FAQs** | Five accessible accordion items |
| 📊 **Product storytelling** | Dashboard preview, feature cards, workflow steps, metrics, and testimonials |
| ♿ **Accessibility-minded UI** | Semantic landmarks, visible focus, labels, ARIA states, and reduced-motion support |

## 🚀 Run locally

No dependencies to install. Either open `index.html` directly, or serve the folder:

```bash
python -m http.server 8000
```

Open <http://localhost:8000> in your browser.

## 🗂️ Project structure

```text
.
├── index.html   # Semantic page content and signup form
├── style.css    # Responsive layout, visual design, themes, and focus states
├── script.js    # Theme, navigation, pricing, signup, and FAQ interactions
└── README.md
```

## 🧪 Validation

Manually checked navigation, CTAs, mobile menu, theme persistence, both pricing modes, FAQ behavior, form validation, smooth scrolling, and browser console output.

Responsive layouts were checked at **375px, 425px** (reported as 426px by the browser), **768px, 1024px, and 1440px**. The signup dialog was also checked at each width.

Check JavaScript syntax with Node.js:

```bash
node --check script.js
```

## ♿ Accessibility

- One primary page heading and a logical section heading hierarchy.
- Skip link, visible keyboard focus, and focus management in the mobile menu.
- Form fields have visible labels and browser-native required/email validation.
- The menu, signup dialog, and FAQ accordions expose appropriate accessible names and state.
- Decorative graphics are hidden from assistive technology; the dashboard preview has an accessible label.

---

<div align="center">

**FlowPilot** · A frontend demo for better workdays ✦

</div>


---


<div align="center">

**View the site here** : https://**demoflowpilot.netlify.app/

</div>