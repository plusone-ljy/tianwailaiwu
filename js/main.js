/* ============================================================
   全站交互（约 40 行，无任何依赖）
   1. 导航滚动后加深背景与细线
   2. 元素进入视口时淡入（IntersectionObserver）
   3. 首页首屏轻微视差
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 1. 导航状态 ---------- */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- 1.5 移动端菜单 ---------- */
  var toggle = document.getElementById("navToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    /* 点任意链接后收起，避免遮住新页面内容 */
    document.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    /* Esc 关闭 */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 2. 滚动入场 ---------- */
  var items = document.querySelectorAll(".reveal");
  function showAll() {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    items.forEach(function (el, i) {
      /* 同一屏的元素依次出现，错开 70ms，避免“一起蹦出来” */
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + "ms";
      io.observe(el);
    });
    /* 兜底：万一观察器没触发（老浏览器、打印、截图工具），1.5 秒后强制显示，
       宁可没有动画，也不能让内容永远看不见 */
    window.setTimeout(function () {
      items.forEach(function (el) {
        if (!el.classList.contains("in")) {
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight * 1.2) el.classList.add("in");
        }
      });
    }, 1500);
    window.setTimeout(showAll, 3200);
  } else {
    showAll();
  }

  /* ---------- 3. 首屏视差 ---------- */
  var hero = document.querySelector(".hero");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (hero && !reduce && window.matchMedia("(min-width: 900px)").matches) {
    window.addEventListener(
      "scroll",
      function () {
        var y = window.scrollY;
        if (y < window.innerHeight) {
          hero.style.setProperty("--shift", y * 0.12 + "px");
        }
      },
      { passive: true }
    );
  }
})();
