(function () {
  "use strict";

  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  var form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = document.getElementById("name").value.trim();
      var suburb = document.getElementById("suburb").value.trim();
      var job = document.getElementById("job").value;
      var details = document.getElementById("details").value.trim();

      var message = [
        "Hi Kapil Construction and Fencing, I would like a free quote.",
        "",
        "Name: " + name,
        "Suburb: " + suburb,
        "Job: " + job
      ];

      if (details) {
        message.push("Details: " + details);
      }

      var url = "https://wa.me/61404584062?text=" + encodeURIComponent(message.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var revealTargets = document.querySelectorAll(".card, .gallery-item, .steps li, .quote-form");

  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }
})();
