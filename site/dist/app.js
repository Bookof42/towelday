(function () {
  // 1. One-tap Copy Link with full share text
  document.querySelectorAll("[data-copy-share]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy-share") || window.location.href;
      var label = btn.querySelector(".copy-label");
      var orig = label ? label.textContent : "Copy link";
      function markCopied() {
        if (label) label.textContent = "Copied";
        btn.setAttribute("aria-live", "polite");
        setTimeout(function () {
          if (label) label.textContent = orig;
        }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(function () {
          fallbackCopy(text, markCopied);
        });
      } else {
        fallbackCopy(text, markCopied);
      }
    });
  });

  function fallbackCopy(text, cb) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    cb();
  }

  // 2. Slide Gallery Lightbox
  var lb = document.getElementById("slide-lightbox");
  var lbImg = document.getElementById("slide-lightbox-img");
  var lbClose = document.getElementById("slide-lightbox-close");
  if (lb && lbImg) {
    document.querySelectorAll("[data-lightbox-src]").forEach(function (el) {
      el.addEventListener("click", function () {
        lbImg.src = el.getAttribute("data-lightbox-src");
        lbImg.alt = el.getAttribute("data-lightbox-alt") || "Conservatory slide";
        lb.classList.add("is-open");
      });
    });
    function closeLb() { lb.classList.remove("is-open"); }
    if (lbClose) lbClose.addEventListener("click", closeLb);
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });
  }

  // 2b. Per-station links open the collapsible verification drawer
  function openDrawerFromHash() {
    if (location.hash === "#verification-drawer") {
      var d = document.getElementById("verification-drawer");
      if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }
  }
  document.querySelectorAll('a[href="#verification-drawer"]').forEach(function (a) {
    a.addEventListener("click", function () { setTimeout(openDrawerFromHash, 0); });
  });
  window.addEventListener("hashchange", openDrawerFromHash);
  openDrawerFromHash();

  // 3. Twenty-card gallery viewer on /why-42/
  var viewer = document.getElementById("w42-viewer");
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-w42-index]"));
  if (viewer && links.length && typeof viewer.showModal === "function") {
    var vImg = document.getElementById("w42-viewer-img");
    var vCount = document.getElementById("w42-viewer-count");
    var vFull = document.getElementById("w42-viewer-full");
    var idx = 0;
    var opener = null;
    var render = function (i) {
      idx = (i + links.length) % links.length;
      var a = links[idx];
      var img = a.querySelector("img");
      vImg.src = a.getAttribute("href");
      vImg.alt = img ? img.getAttribute("alt") : "";
      vFull.href = a.getAttribute("href");
      vCount.textContent = "Card " + (idx + 1) + " of " + links.length;
    };
    links.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        opener = a;
        render(i);
        viewer.showModal();
      });
    });
    viewer.querySelector("[data-w42-close]").addEventListener("click", function () { viewer.close(); });
    viewer.querySelector("[data-w42-prev]").addEventListener("click", function () { render(idx - 1); });
    viewer.querySelector("[data-w42-next]").addEventListener("click", function () { render(idx + 1); });
    viewer.addEventListener("click", function (e) { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); render(idx + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); render(idx - 1); }
    });
    viewer.addEventListener("close", function () { if (opener) opener.focus(); });
  }

})();
