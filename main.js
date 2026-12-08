(function () {
  "use strict";

  var doc = document;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     Full-screen index
     --------------------------------------------------------- */
  var panel = doc.getElementById("index-panel");
  var openBtn = doc.querySelector("[data-index-open]");
  var closeBtn = doc.querySelector("[data-index-close]");

  if (panel && openBtn) {
    var pageParts = Array.prototype.filter.call(doc.body.children, function (el) {
      return el !== panel && el.tagName !== "SCRIPT" && el.tagName !== "STYLE";
    });
    var lastFocus = null;

    panel.inert = true;
    panel.setAttribute("aria-hidden", "true");

    function openIndex() {
      lastFocus = doc.activeElement;
      panel.inert = false;
      panel.removeAttribute("aria-hidden");
      panel.classList.add("is-open");
      openBtn.setAttribute("aria-expanded", "true");
      pageParts.forEach(function (el) { el.inert = true; });
      doc.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function closeIndex() {
      panel.classList.remove("is-open");
      panel.inert = true;
      panel.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      pageParts.forEach(function (el) { el.inert = false; });
      doc.body.style.overflow = "";
      if (lastFocus && typeof lastFocus.focus === "function") {
        lastFocus.focus({ preventScroll: true });
      }
    }

    openBtn.addEventListener("click", function () {
      if (panel.classList.contains("is-open")) closeIndex();
      else openIndex();
    });

    if (closeBtn) closeBtn.addEventListener("click", closeIndex);

    panel.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeIndex();
        return;
      }
      if (event.key !== "Tab") return;
      var focusables = Array.prototype.filter.call(
        panel.querySelectorAll("a[href], button:not([disabled])"),
        function (el) { return el.offsetParent !== null; }
      );
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    panel.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeIndex();
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key !== "i" || event.metaKey || event.ctrlKey || event.altKey) return;
      if (panel.classList.contains("is-open")) return;
      var tag = (doc.activeElement && doc.activeElement.tagName) || "";
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (doc.activeElement && doc.activeElement.isContentEditable)) return;
      event.preventDefault();
      openIndex();
    });
  }

  /* ---------------------------------------------------------
     Reveal + stitched rule drawing
     --------------------------------------------------------- */
  var revealEls = doc.querySelectorAll(".reveal, .stitch-rule");

  if ("IntersectionObserver" in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -7% 0px" });

    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------------------------------------------------------
     Scroll needle
     --------------------------------------------------------- */
  var needle = doc.querySelector(".scroll-needle");

  if (needle) {
    var thread = needle.querySelector(".sn-thread");
    var bead = needle.querySelector(".sn-bead");
    var pct = needle.querySelector(".sn-pct");
    var trackHeight = 168;
    var ticking = false;

    function paintNeedle() {
      var root = doc.documentElement;
      var max = root.scrollHeight - root.clientHeight;
      var progress = max > 0 ? root.scrollTop / max : 0;
      progress = Math.max(0, Math.min(1, progress));
      var y = Math.round(progress * trackHeight);
      if (thread) thread.style.height = y + "px";
      if (bead) bead.style.top = y + "px";
      if (pct) pct.textContent = Math.round(progress * 100) + "%";
      ticking = false;
    }

    function requestNeedle() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(paintNeedle);
    }

    window.addEventListener("scroll", requestNeedle, { passive: true });
    window.addEventListener("resize", requestNeedle);
    paintNeedle();
  }

  /* ---------------------------------------------------------
     Hero textile drift (max 20px, reduced-motion aware)
     --------------------------------------------------------- */
  var heroArt = doc.querySelector(".hero-art");

  if (heroArt && !reduceMotion && window.matchMedia("(min-width: 981px)").matches) {
    var driftTicking = false;

    function paintDrift() {
      var rect = heroArt.getBoundingClientRect();
      var travel = Math.max(0, Math.min(1, (0 - rect.top) / (rect.height + 220)));
      heroArt.style.setProperty("--drift", (-18 * travel).toFixed(1) + "px");
      driftTicking = false;
    }

    function requestDrift() {
      if (driftTicking) return;
      driftTicking = true;
      window.requestAnimationFrame(paintDrift);
    }

    window.addEventListener("scroll", requestDrift, { passive: true });
    window.addEventListener("resize", requestDrift);
    paintDrift();
  }

  /* ---------------------------------------------------------
     Maker passport flips
     --------------------------------------------------------- */
  doc.querySelectorAll(".passport").forEach(function (card) {
    var front = card.querySelector(".passport-front");
    var back = card.querySelector(".passport-back");

    card.addEventListener("click", function () {
      var isFlipped = card.getAttribute("aria-pressed") === "true";
      var next = !isFlipped;
      card.setAttribute("aria-pressed", String(next));
      if (front) front.setAttribute("aria-hidden", String(next));
      if (back) back.setAttribute("aria-hidden", String(!next));
    });
  });

  /* ---------------------------------------------------------
     Makers filter
     --------------------------------------------------------- */
  var filterButtons = doc.querySelectorAll("[data-filter]");
  var makerCards = doc.querySelectorAll(".maker-card");
  var makerCount = doc.querySelector("[data-maker-count]");

  if (filterButtons.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        filterButtons.forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === btn));
        });

        var shown = 0;
        makerCards.forEach(function (card) {
          var show = filter === "all" || card.getAttribute("data-craft") === filter;
          card.hidden = !show;
          card.classList.toggle("is-hidden", !show);
          if (show) shown += 1;
        });

        if (makerCount) {
          makerCount.textContent = "Showing " + shown + " of " + makerCards.length + " makers";
        }
      });
    });
  }

  /* ---------------------------------------------------------
     Demo form
     --------------------------------------------------------- */
  doc.querySelectorAll("form[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = form.querySelector(".form-status");
      if (!form.checkValidity()) {
        if (status) {
          status.textContent = "Please complete the required fields. Nothing is sent anywhere.";
        }
        form.reportValidity();
        return;
      }
      if (status) {
        status.textContent = "Received. This is a design demo — nothing was sent and no data was stored.";
      }
      form.reset();
    });
  });

  /* ---------------------------------------------------------
     Demo buttons / toast
     --------------------------------------------------------- */
  var toast = doc.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  doc.body.appendChild(toast);
  var toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-on");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-on");
    }, 3800);
  }

  doc.addEventListener("click", function (event) {
    var demo = event.target.closest("[data-demo]");
    if (!demo) return;
    event.preventDefault();
    showToast(demo.getAttribute("data-demo") || "Design demo — nothing here submits or downloads.");
  });

  /* ---------------------------------------------------------
     Current year
     --------------------------------------------------------- */
  doc.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
