(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
      });
    });
  }

  const filterButtons = [...document.querySelectorAll(".filter-button")];
  const journalEntries = [...document.querySelectorAll(".journal-entry")];

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });

      journalEntries.forEach((entry) => {
        const visible = selectedFilter === "all" || entry.dataset.category === selectedFilter;
        entry.hidden = !visible;
      });
    });
  });

  const prompts = [
    "What would you make if you weren't worried about getting it right?",
    "Which small detail from today deserves to be remembered?",
    "What have you changed your mind about recently?",
    "If you followed your curiosity for an hour, where would it take you?",
    "What is something ordinary that you find quietly beautiful?",
    "What would your future self thank you for starting today?"
  ];
  const promptText = document.getElementById("thought-prompt");
  const promptButton = document.getElementById("new-prompt");
  let previousPrompt = 0;

  if (promptText && promptButton) {
    promptButton.addEventListener("click", () => {
      let nextPrompt = Math.floor(Math.random() * prompts.length);
      if (prompts.length > 1 && nextPrompt === previousPrompt) {
        nextPrompt = (nextPrompt + 1) % prompts.length;
      }
      previousPrompt = nextPrompt;
      promptText.textContent = prompts[nextPrompt];
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window && navLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", active);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  if (prefersReducedMotion || !window.gsap) return;

  if (window.gsap.registerPlugin && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.from(".site-header", { y: -18, opacity: 0, duration: 0.8, ease: "power2.out" });
  gsap.from(".reveal-up", {
    y: 28,
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    ease: "power3.out",
    delay: 0.15
  });
  gsap.from(".reveal-art", {
    y: 34,
    opacity: 0,
    scale: 0.94,
    duration: 1.25,
    ease: "power3.out",
    delay: 0.35
  });

  if (window.ScrollTrigger) {
    gsap.utils.toArray(".journal-entry, .garden-note, .about-copy, .contact-section").forEach((element) => {
      gsap.from(element, {
        y: 34,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true }
      });
    });

    const statement = document.querySelector(".intro-statement");
    if (statement) {
      const words = statement.textContent.trim().split(/\s+/);
      statement.innerHTML = words.map((word) => '<span class="reveal-word">' + word.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + '</span>').join(" ");
      const revealWords = statement.querySelectorAll(".reveal-word");
      gsap.fromTo(revealWords,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: statement,
            start: "top 82%",
            end: "bottom 42%",
            scrub: 1
          }
        }
      );
    }

    if (window.matchMedia("(min-width: 900px)").matches) {
      gsap.to(".about-medallion", {
        y: -28,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });
    }
  }
})();