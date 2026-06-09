const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

if (toggle && links) {
  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const currentPage = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((link) => {
  const href = link.getAttribute("href");
  if (href === currentPage) {
    link.classList.add("active");
  }
});

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const inquiryRecipient = "info@globalstudentpathways.org";

document.querySelectorAll('form[action="#"]').forEach((form) => {
  const status = document.createElement("p");
  status.className = "form-status";
  status.setAttribute("aria-live", "polite");
  form.appendChild(status);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const lines = [];
    data.forEach((value, key) => {
      if (String(value).trim()) {
        const label = key.replace(/[-_]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
        lines.push(`${label}: ${value}`);
      }
    });

    const subject = encodeURIComponent("Global Student Pathways Inquiry");
    const body = encodeURIComponent(lines.join("\n"));
    status.textContent = "Opening your email app with the inquiry details.";
    window.location.href = `mailto:${inquiryRecipient}?subject=${subject}&body=${body}`;
  });
});
