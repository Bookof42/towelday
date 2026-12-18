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

  // 3. Shared Constellation JSON Footer
  var footerMount = document.getElementById("constellation-footer-links");
  if (footerMount) {
    fetch("https://www.theconstellationstudio.com/footer.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !Array.isArray(data.adults)) return;
        var picks = data.adults.slice(0, 10);
        footerMount.innerHTML = "";
        picks.forEach(function (site) {
          var a = document.createElement("a");
          a.href = site.href;
          a.textContent = site.name;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          footerMount.appendChild(a);
        });
      })
      .catch(function () {});
  }
})();
