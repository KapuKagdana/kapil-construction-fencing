(function () {
  "use strict";

  function track(eventName, params) {
    var payload = params || {};

    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, payload);
      return;
    }

    window.dataLayer = window.dataLayer || [];
    var payload = { event: eventName };

    if (params) {
      Object.keys(params).forEach(function (key) {
        payload[key] = params[key];
      });
    }

    window.dataLayer.push(payload);
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest("a") : null;
    if (!link) {
      return;
    }

    var href = link.getAttribute("href") || "";
    var linkText = (link.textContent || "").trim().slice(0, 80);

    if (link.hasAttribute("data-review-link")) {
      track("review_click", {
        link_url: href,
        link_text: linkText,
        review_source: link.getAttribute("data-review-link") || "page"
      });
    } else if (href.indexOf("tel:") === 0) {
      track("call_click", { link_url: href, link_text: linkText });
    } else if (href.indexOf("https://wa.me/") === 0) {
      track("whatsapp_click", { link_url: href, link_text: linkText });
    } else if (href.indexOf("mailto:") === 0) {
      track("email_click", { link_url: href, link_text: linkText });
    }
  });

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

  var matrix = document.querySelector("[data-project-matrix]");
  if (matrix) {
    var filters = matrix.querySelectorAll("[data-colour-filter]");
    var projectCards = matrix.querySelectorAll("[data-project-colour]");
    var projectStatus = matrix.querySelector("[data-project-status]");

    var applyProjectFilter = function (colour) {
      var visible = 0;
      var selectedLabel = "All";

      projectCards.forEach(function (card) {
        var show = colour === "all" || card.getAttribute("data-project-colour") === colour;
        card.hidden = !show;
        if (show) {
          visible += 1;
        }
      });

      filters.forEach(function (button) {
        var selected = button.getAttribute("data-colour-filter") === colour;
        button.setAttribute("aria-pressed", String(selected));
        if (selected) {
          selectedLabel = (button.textContent || "").trim();
        }
      });

      if (projectStatus) {
        if (colour === "all") {
          projectStatus.textContent = "Showing all " + visible + " fences";
        } else {
          projectStatus.textContent =
            "Showing " + visible + " " + selectedLabel + " fence" + (visible === 1 ? "" : "s");
        }
      }
    };

    filters.forEach(function (button) {
      button.addEventListener("click", function () {
        applyProjectFilter(button.getAttribute("data-colour-filter"));
      });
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

      track("quote_submit", { job_type: job, form_name: "quote_form" });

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
