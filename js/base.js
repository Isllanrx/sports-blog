function iniciarNav() {
  var topBarHTML = [
    '<div class="topbar">',
    '  <div class="logo">',
    '    <a href="/">',
    '      <svg class="icon-svg material-symbols-outlined" viewBox="0 -960 960 960" width="24" height="24" aria-hidden="true"><path d="M510-200q-109 0-191.5-69.5T222-442l-74-74q-12-12-12-28t12-28l18-18q12-12 28-12t28 12l50 50q14-103 91-171.5T546-780q116 0 198 81.5T826-500q0 125-88 212.5T510-200Zm36-80q92 0 156-64t64-156q0-92-64-156t-156-64q-92 0-156 64t-64 156q0 92 64 156t156 64Zm0-120q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29Z"/></svg>',
    '      <span>Esporte.Blog</span>',
    '    </a>',
    '  </div>',
    '  <button class="hamburger" id="hamburger" aria-label="Abrir menu">',
    '    <span></span><span></span><span></span>',
    '  </button>',
    '  <nav class="paths-container" id="nav-menu">',
    '    <span class="home"><a href="/">Home</a></span>',
    '    <span class="paths">',
    '      <a href="/categorias/futebol">Futebol</a>',
    '      <a href="/categorias/basquete">Basquete</a>',
    '      <a href="/categorias/volei">Vôlei</a>',
    '      <a href="/pages/noticias">Notícias</a>',
    '      <a href="/pages/contatos">Contatos</a>',
    '    </span>',
    '  </nav>',
    '</div>',
  ].join("");

  var header = document.createElement("header");
  header.className = "main-header";
  header.innerHTML = topBarHTML;
  document.body.prepend(header);

  var footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML = "<span>Todos os direitos reservados &copy; CC1N, 2023</span>";
  document.body.append(footer);

  var hamburger = document.getElementById("hamburger");
  var navMenu = document.getElementById("nav-menu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", function (e) {
      e.stopPropagation();
      navMenu.classList.toggle("open");
      hamburger.classList.toggle("open");
    });

    document.addEventListener("click", function () {
      if (navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        hamburger.classList.remove("open");
      }
    });
  }

  var currentPath = window.location.pathname;
  document.querySelectorAll(".paths a, .home a").forEach(function (link) {
    try {
      var linkPath = new URL(link.href).pathname;
      if (currentPath === linkPath || ((currentPath === "/" || currentPath === "/index") && (linkPath === "/" || linkPath === "/index" || linkPath === "/index.html"))) {
        link.classList.add("active");
      }
    } catch (e) {}
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarNav);
} else {
  iniciarNav();
}

(function () {
  var prefetched = Object.create(null);

  function prefetchLink(e) {
    var link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!link || link.origin !== window.location.origin) return;
    var href = link.getAttribute("href");
    if (!href || href.charAt(0) === "#" || link.pathname === window.location.pathname) return;
    var url = link.href;
    if (prefetched[url]) return;
    prefetched[url] = true;
    var el = document.createElement("link");
    el.rel = "prefetch";
    el.as = "document";
    el.href = url;
    document.head.appendChild(el);
  }

  document.addEventListener("pointerenter", prefetchLink, true);
  document.addEventListener("touchstart", prefetchLink, { passive: true, capture: true });
})();
