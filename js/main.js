/* 全站交互，没引任何库。
   导航变色、滚动淡入、手机菜单，还有首屏那一点视差。 */
(function () {
  "use strict";

  // 往下滚之后，导航栏加一层底色
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // 手机上的菜单
  var toggle = document.getElementById("navToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // 点完链接就收起来
    document.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    // 按 Esc 也能关掉
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 滚到哪儿，哪儿才显示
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
      // 错开一点时间，别整屏一起蹦出来
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + "ms";
      io.observe(el);
    });
    // 兜底：观察器要是不触发（打印、禁用脚本之类），过几秒直接把内容全显示出来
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

  // 首屏背景跟着轻微上移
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
