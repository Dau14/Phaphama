document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const backToTop = document.getElementById("back-to-top");

  const closeMenu = () => {
    nav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.forEach(link => link.addEventListener("click", closeMenu));

  const updateScrollUI = () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
    backToTop.classList.toggle("visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", link.getAttribute("href"));
    });
  });

  document.querySelectorAll(".details-toggle").forEach(button => {
    button.addEventListener("click", () => {
      const details = button.nextElementSibling;
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      details.classList.toggle("open", open);
      button.childNodes[0].nodeValue = open ? "Hide activities " : "View activities ";
      button.querySelector("span").textContent = open ? "−" : "+";
    });
  });

  document.querySelectorAll(".project-toggle").forEach(button => {
    button.addEventListener("click", () => {
      const detail = button.nextElementSibling;
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      detail.classList.toggle("open", open);
      button.textContent = open ? "Show less" : "Read more";
    });
  });

  document.querySelectorAll(".project-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".project-tab").forEach(item => {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".project-category").forEach(panel => panel.classList.remove("active"));
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      document.querySelector(`[data-category-panel="${tab.dataset.category}"]`).classList.add("active");
    });
  });

  const revealObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;
  document.querySelectorAll(".reveal").forEach(element => {
    if (revealObserver) revealObserver.observe(element);
    else element.classList.add("visible");
  });

  const sections = [...document.querySelectorAll("main section[id]")];
  const activeObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
        const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
        if (!visible) return;
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
        });
      }, { rootMargin: "-35% 0px -55%", threshold: [0, .25, .5] })
    : null;
  if (activeObserver) sections.forEach(section => activeObserver.observe(section));

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  form.addEventListener("submit", event => {
    event.preventDefault();
    status.textContent = "";
    form.querySelectorAll(".invalid").forEach(field => field.classList.remove("invalid"));
    const requiredFields = [...form.querySelectorAll("[required]")];
    const invalid = requiredFields.filter(field => !field.checkValidity());
    if (invalid.length) {
      invalid.forEach(field => field.classList.add("invalid"));
      status.textContent = "Please complete all required fields and enter a valid email address.";
      invalid[0].focus();
      return;
    }
    const data = new FormData(form);
    const subject = `Website enquiry: ${data.get("service")}`;
    const body = [
      `Full Name: ${data.get("name")}`,
      `Company/Organisation: ${data.get("company") || "Not provided"}`,
      `Email Address: ${data.get("email")}`,
      `Telephone Number: ${data.get("telephone") || "Not provided"}`,
      `Service Required: ${data.get("service")}`,
      "",
      data.get("message")
    ].join("\n");
    status.textContent = "Opening your email application...";
    window.location.href = `mailto:phaphamaresources@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});
