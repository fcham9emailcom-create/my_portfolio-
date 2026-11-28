document.addEventListener("DOMContentLoaded", function () {
  // Tells CSS that JavaScript is working (so reveal effects are safe to use)
  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  // ===== 1. MOBILE MENU =====
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");
  var navLinks = document.querySelectorAll(".nav-link");

  function closeMenu() {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }
  navToggle.addEventListener("click", function () {
    var open = navMenu.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  // Close after clicking any link inside the menu (including the mobile button)
  navMenu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeMenu);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  // ===== 2. PROFILE IMAGE FALLBACK =====
  var img = document.getElementById("profileImg");
  var placeholder = document.getElementById("imgPlaceholder");
  function showPlaceholder() {
    img.style.display = "none";
    placeholder.style.display = "flex";
  }
  img.addEventListener("error", showPlaceholder);
  if (img.complete && img.naturalWidth === 0) showPlaceholder();

  // ===== 3. TYPING ANIMATION =====
  var phrases = [
    "Aspiring ICT Professional",
    "Networking Enthusiast",
    "Cybersecurity Learner",
    "IT Support Enthusiast",
    "Exploring AI & Digital Innovation",
  ];
  var typedEl = document.getElementById("typedText");
  var phraseIndex = 0,
    charIndex = 0,
    deleting = false;

  function type() {
    var current = phrases[phraseIndex];
    var delay = deleting ? 40 : 80;

    if (!deleting) {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        delay = 1600;
      } // pause on full text
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 400;
      }
    }
    setTimeout(type, delay);
  }
  // Reduced motion: show the first headline without animating
  if (!reduceMotion) {
    typedEl.textContent = "";
    type();
  }

  // ===== 4. ACTIVE LINK + SCROLL-TO-TOP =====
  var sections = document.querySelectorAll("main section[id]");
  var scrollTopBtn = document.getElementById("scrollTop");

  function onScroll() {
    var pos = window.scrollY + 140;
    sections.forEach(function (s) {
      if (pos >= s.offsetTop && pos < s.offsetTop + s.offsetHeight) {
        navLinks.forEach(function (l) {
          l.classList.toggle("active", l.getAttribute("href") === "#" + s.id);
        });
      }
    });
    scrollTopBtn.classList.toggle("show", window.scrollY > 400);
  }
  window.addEventListener("scroll", onScroll);
  onScroll();
  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  // ===== 5. SCROLL REVEAL =====
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  // ===== 6. CONTACT FORM VALIDATION =====
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");

  function setError(id, msg) {
    document.getElementById(id + "Error").textContent = msg;
    document
      .getElementById(id)
      .parentElement.classList.toggle("invalid", msg !== "");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var subject = document.getElementById("subject").value.trim();
    var message = document.getElementById("message").value.trim();
    var valid = true;
    status.textContent = "";

    if (name.length < 2) {
      setError("name", "Please enter your full name.");
      valid = false;
    } else setError("name", "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("email", "Please enter a valid email address.");
      valid = false;
    } else setError("email", "");
    if (subject.length < 3) {
      AA("subject", "Please enter a subject.");
      valid = false;
    } else setError("subject", "");
    if (message.length < 10) {
      setError("message", "Message must be at least 10 characters.");
      valid = false;
    } else setError("message", "");
    if (!valid) return;

    // No backend exists, so we open the visitor's email app with the message pre-filled
    var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
    window.location.href =
      "mailto:fcham9email.com@gmail.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    status.textContent =
      "This form is a front-end demonstration. Your email app should open so you can send the message.";
    form.reset();
  });

  // ===== 7. COPYRIGHT YEAR =====
  document.getElementById("year").textContent = new Date().getFullYear();
});
