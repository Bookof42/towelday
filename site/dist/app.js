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

  // 4. Registry directory: live feed with bundled fallback
  var registryList = document.getElementById("footer-registry-list");
  if (registryList) {
    var CONSTELLATION_STUDIO = "https://www.theconstellationstudio.com";
    var BOOK_OF_42 = "https://www.thebookof42.com";
    function rewriteHref(href) {
      if (!href) return href;
      try {
        var url = new URL(href, window.location.origin);
        if (url.hostname === "moxie.grok.me") return CONSTELLATION_STUDIO;
        if (url.hostname === "bookof42.grok.me") return BOOK_OF_42 + url.pathname + url.search + url.hash;
        return url.href;
      } catch (e) {
        return href;
      }
    }
    function entryHref(entry) {
      var host = (entry && entry.host ? String(entry.host) : "").trim();
      var href = (entry && (entry.href || entry.url || entry.link) ? String(entry.href || entry.url || entry.link) : "").trim();
      if (!host && !href) href = (entry && entry.link ? String(entry.link) : "").trim();
      if (!href && host) href = /^https?:\/\//i.test(host) ? host : "https://" + host;
      if (!href && entry && entry.link) href = String(entry.link).trim();
      return rewriteHref(href);
    }
    function isExcluded(entry) {
      var name = String((entry && entry.name) || "").toLowerCase();
      var host = String((entry && (entry.host || entry.href || entry.url || entry.link)) || "").toLowerCase();
      return name.indexOf("explore with pip") !== -1 || host.indexOf("explorewithpip") !== -1;
    }
    function renderRegistry(feed) {
      var adults = feed && Array.isArray(feed.adults) ? feed.adults : [];
      var html = "";
      for (var i = 0; i < adults.length; i++) {
        var entry = adults[i];
        if (!entry || isExcluded(entry)) continue;
        var href = entryHref(entry);
        if (!href) continue;
        var name = String(entry.name || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        html += '<li><a href="' + href.replace(/"/g, "&quot;") + '" target="_blank" rel="noopener noreferrer">' + name + "</a></li>";
      }
      if (html) registryList.innerHTML = html;
    }
    function loadFeed(url) {
      return fetch(url, { credentials: "omit" }).then(function (res) {
        if (!res.ok) throw new Error("feed");
        return res.json();
      });
    }
    loadFeed("https://moxie.grok.me/footer.json").catch(function () {
      return loadFeed("/footer.json");
    }).then(renderRegistry).catch(function () {});
  }

})();
