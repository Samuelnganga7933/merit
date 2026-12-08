const header = document.querySelector("[data-header]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const desktopQuery = window.matchMedia("(min-width: 1101px)");

if (header) {
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

const menuItems = Array.from(document.querySelectorAll("[data-menu]"));

const closeMenu = (item, restoreFocus = false) => {
  const trigger = item.querySelector("[data-menu-trigger]");
  const panel = item.querySelector("[data-menu-panel]");
  if (!trigger || !panel) return;

  item.classList.remove("is-open");
  trigger.setAttribute("aria-expanded", "false");
  panel.inert = true;

  if (restoreFocus) trigger.focus();
};

const closeAllMenus = (except) => {
  menuItems.forEach((item) => {
    if (item !== except) closeMenu(item);
  });
};

menuItems.forEach((item) => {
  const trigger = item.querySelector("[data-menu-trigger]");
  const panel = item.querySelector("[data-menu-panel]");
  if (!trigger || !panel) return;

  let openTimer;
  let closeTimer;

  const openMenu = () => {
    window.clearTimeout(closeTimer);
    closeAllMenus(item);
    item.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    panel.inert = false;
  };

  const scheduleOpen = () => {
    window.clearTimeout(openTimer);
    openTimer = window.setTimeout(openMenu, 120);
  };

  const scheduleClose = () => {
    window.clearTimeout(openTimer);
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => closeMenu(item), 220);
  };

  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    if (item.classList.contains("is-open")) {
      closeMenu(item);
    } else {
      openMenu();
    }
  });

  item.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse" || !desktopQuery.matches) return;
    scheduleOpen();
  });

  item.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse" || !desktopQuery.matches) return;
    scheduleClose();
  });

  item.addEventListener("focusout", (event) => {
    if (!item.contains(event.relatedTarget)) {
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => closeMenu(item), 120);
    }
  });

  item.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && item.classList.contains("is-open")) {
      event.preventDefault();
      closeMenu(item, true);
    }
  });
});

document.addEventListener("click", (event) => {
  if (!menuItems.some((item) => item.contains(event.target))) {
    closeAllMenus();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeAllMenus();
});

const navToggle = document.querySelector("[data-nav-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");

if (navToggle && mobileMenu) {
  let previousFocus = null;

  const focusableSelector =
    'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  const openMobile = () => {
    previousFocus = document.activeElement;
    mobileMenu.inert = false;
    mobileMenu.setAttribute("aria-hidden", "false");
    mobileMenu.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("is-locked");
    window.setTimeout(() => {
      const first = mobileMenu.querySelector(focusableSelector);
      if (first) first.focus();
    }, 120);
  };

  const closeMobile = (restoreFocus = true) => {
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("is-locked");
    window.setTimeout(() => {
      mobileMenu.inert = true;
      if (restoreFocus && previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    }, 260);
  };

  navToggle.addEventListener("click", () => {
    if (mobileMenu.classList.contains("is-open")) {
      closeMobile();
    } else {
      openMobile();
    }
  });

  mobileMenu.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMobile();
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = Array.from(
      mobileMenu.querySelectorAll(focusableSelector)
    ).filter((el) => el.offsetParent !== null);

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  desktopQuery.addEventListener("change", (event) => {
    if (event.matches && mobileMenu.classList.contains("is-open")) {
      closeMobile(false);
    }
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("is-locked");
      mobileMenu.inert = true;
    });
  });
}

const revealTargets = Array.from(document.querySelectorAll("[data-reveal]"));

document.querySelectorAll("[data-reveal-group]").forEach((group) => {
  const children = Array.from(group.querySelectorAll("[data-reveal]"));
  children.forEach((child, index) => {
    child.style.setProperty(
      "--reveal-delay",
      `${Math.min(index * 70, 350)}ms`
    );
  });
});

if (reduceMotion.matches || !("IntersectionObserver" in window)) {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
  );

  revealTargets.forEach((el) => observer.observe(el));
}
