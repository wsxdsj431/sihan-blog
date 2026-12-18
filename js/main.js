/* ==========================================================
   思涵小站 · 全站脚本
   功能：主题切换、移动端菜单、滚动显隐、回到顶部、分类筛选、年份
   ========================================================== */

(function () {
  "use strict";

  /* ---------- 0. 图标库（内联 SVG，不依赖网络） ---------- */
  var ICONS = {
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    top: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>'
  };

  /* ---------- 1. 深浅色主题：记忆用户选择 ---------- */
  var THEME_KEY = "sihan-theme";
  var root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "切换到浅色模式" : "切换到深色模式");
      btn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (e) { saved = null; }
  if (!saved) {
    saved = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  applyTheme(saved);

  function initThemeToggle() {
    var btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;
    applyTheme(root.getAttribute("data-theme") || "light");
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  }

  /* ---------- 2. 移动端菜单 ---------- */
  function initMenu() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var links = document.querySelector("[data-nav-links]");
    if (!toggle || !links) return;

    toggle.innerHTML = ICONS.menu;

    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.innerHTML = open ? ICONS.close : ICONS.menu;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("is-open");
        toggle.innerHTML = ICONS.menu;
      }
    });
  }

  /* ---------- 3. 滚动：头部描边、元素显隐、回到顶部 ---------- */
  function initScrollEffects() {
    var header = document.querySelector(".site-header");
    var toTop = document.createElement("button");
    toTop.className = "to-top";
    toTop.setAttribute("aria-label", "回到顶部");
    toTop.innerHTML = ICONS.top;
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.body.appendChild(toTop);

    var onScroll = function () {
      var y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle("is-scrolled", y > 8);
      toTop.classList.toggle("is-on", y > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(targets, function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    Array.prototype.forEach.call(targets, function (el) { io.observe(el); });
  }

  /* ---------- 4. 文章分类筛选 ---------- */
  function initFilter() {
    var bar = document.querySelector("[data-filter-bar]");
    var list = document.querySelector("[data-post-list]");
    if (!bar || !list) return;

    bar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      Array.prototype.forEach.call(bar.querySelectorAll(".filter-btn"), function (b) {
        b.classList.remove("is-on");
      });
      btn.classList.add("is-on");
      var key = btn.getAttribute("data-filter");
      Array.prototype.forEach.call(list.querySelectorAll(".post-row"), function (row) {
        var show = key === "all" || row.getAttribute("data-cat") === key;
        row.style.display = show ? "" : "none";
      });
    });
  }

  /* ---------- 5. 页脚年份 ---------- */
  function initYear() {
    var y = document.querySelector("[data-year]");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- 启动 ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initMenu();
    initScrollEffects();
    initFilter();
    initYear();
  });
})();
