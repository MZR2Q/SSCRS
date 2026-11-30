/* ============================================================
   SSCRS — hero news slider
   أخبار الصفحة الرئيسية

   The sliding panel beside the logo on the home page is rendered
   from the list below, so a new item is a new entry — no markup to
   edit. Each slide is a photo above a date, headline and link, so
   any photo works: nothing is laid over it but the category chip.
   Everything is given in both languages because the slider
   re-renders when the language changes.

   Slides travel sideways. The bar under the active slide fills over
   AUTO_MS and its animationend is what advances the slider, so
   pausing that animation (hover, focus, hidden tab) pauses autoplay
   exactly where it was.

   PLACEHOLDERS: every entry below is invented for layout review.
   Replace with the society's real news and photographs.
   ============================================================ */

window.SSCRS_NEWS = [
  {
    id: "forum-2026",
    kind:  { en: "Annual Forum",             ar: "الملتقى السنوي" },
    title: { en: "SSCRS Annual Forum 2026 — registration now open",
             ar: "الملتقى السنوي للجمعية ٢٠٢٦ — التسجيل مفتوح الآن" },
    when:  { en: "15 April 2026",            ar: "١٥ أبريل ٢٠٢٦" },
    image: "events/forum-2026.jpg",
    href:  "index.html#news"
  },
  {
    id: "screening-guidelines",
    kind:  { en: "Research",                 ar: "بحث علمي" },
    title: { en: "New colorectal cancer screening guidelines published",
             ar: "نشر أدلة وطنية محدثة للفحص المبكر لسرطان القولون والمستقيم" },
    when:  { en: "28 March 2026",            ar: "٢٨ مارس ٢٠٢٦" },
    image: "events/webinar-screening.jpg",
    href:  "index.html#news"
  },
  {
    id: "fellowship-2026",
    kind:  { en: "Training",                 ar: "تدريب" },
    title: { en: "Fellowship programme applications open for the 2026 cycle",
             ar: "فتح باب التقديم لبرنامج الزمالة لدورة ٢٠٢٦" },
    when:  { en: "10 March 2026",            ar: "١٠ مارس ٢٠٢٦" },
    image: "events/fellowship-2026.jpg",
    href:  "index.html#news"
  },
  {
    id: "awareness-march",
    kind:  { en: "Awareness",                ar: "توعية" },
    title: { en: "Colorectal Cancer Awareness Month campaign launches",
             ar: "انطلاق حملة شهر التوعية بسرطان القولون والمستقيم" },
    when:  { en: "1 March 2026",             ar: "١ مارس ٢٠٢٦" },
    image: "events/awareness-march.jpg",
    href:  "index.html#news"
  },
  {
    id: "workshop-laparoscopic",
    kind:  { en: "Workshop",                 ar: "ورشة عمل" },
    title: { en: "Advanced laparoscopic colorectal skills workshop announced",
             ar: "الإعلان عن ورشة المهارات المتقدمة لجراحة القولون والمستقيم بالمنظار" },
    when:  { en: "20 February 2026",         ar: "٢٠ فبراير ٢٠٢٦" },
    image: "events/workshop-laparoscopic.jpg",
    href:  "education.html#education"
  }
];

(function () {
  "use strict";

  var CTA = { en: "Read more", ar: "اقرأ المزيد" };
  var OF  = { en: "of", ar: "من" };
  var AUTO_MS = 6000;

  document.addEventListener("DOMContentLoaded", function () {
    var slider = document.querySelector("[data-hero-slider]");
    if (!slider) return;

    var root = document.documentElement;
    var slidesEl = slider.querySelector("[data-hs-slides]");
    var dotsEl = slider.querySelector("[data-hs-dots]");
    var countEl = slider.querySelector("[data-hs-count]");
    var prevBtn = slider.querySelector("[data-hs-prev]");
    var nextBtn = slider.querySelector("[data-hs-next]");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var data = window.SSCRS_NEWS || [];
    var index = 0;
    var auto = !reduce && data.length > 1;

    slider.style.setProperty("--hs-ms", AUTO_MS + "ms");
    slider.classList.toggle("is-auto", auto);

    function lang() { return root.lang === "ar" ? "ar" : "en"; }
    function esc(v) {
      return String(v).replace(/[&<>"]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
      });
    }
    function num(n) {
      var s = (n < 10 ? "0" : "") + n;
      if (lang() !== "ar") return s;
      return s.replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".charAt(+d); });
    }

    function render() {
      var l = lang();
      slidesEl.innerHTML = data.map(function (e, i) {
        return '<article class="hs-slide" role="group" aria-roledescription="slide" ' +
          'aria-label="' + (i + 1) + " " + OF[l] + " " + data.length + '">' +
          '<a class="hs-media" href="' + esc(e.href) + '" tabindex="-1" aria-hidden="true">' +
            '<img class="hs-img" src="' + esc(e.image) + '" alt="" ' + (i === 0 ? "" : 'loading="lazy" ') + 'decoding="async">' +
            '<span class="hs-kind">' + esc(e.kind[l]) + "</span>" +
          "</a>" +
          '<div class="hs-body">' +
            '<p class="hs-when">' + esc(e.when[l]) + "</p>" +
            '<h2 class="hs-title"><a href="' + esc(e.href) + '">' + esc(e.title[l]) + "</a></h2>" +
            '<a class="hs-cta" href="' + esc(e.href) + '">' + CTA[l] + "</a>" +
          "</div></article>";
      }).join("");

      dotsEl.innerHTML = data.map(function (e, i) {
        return '<button type="button" role="tab" class="hs-dot" aria-label="' + esc(e.title[l]) +
          '" data-go="' + i + '"><span class="hs-fill"></span></button>';
      }).join("");

      show(index);
    }

    function show(n) {
      index = (n + data.length) % data.length;
      slidesEl.style.setProperty("--i", index);
      var slides = slidesEl.children, dots = dotsEl.children;
      for (var i = 0; i < slides.length; i++) {
        var on = i === index;
        slides[i].classList.toggle("is-active", on);
        // Off-screen slides stay in the DOM for the slide-through, so
        // take them out of the tab order and the accessibility tree.
        slides[i].inert = !on;
        if (on) slides[i].removeAttribute("aria-hidden"); else slides[i].setAttribute("aria-hidden", "true");
        if (dots[i]) {
          dots[i].classList.toggle("is-active", on);
          dots[i].classList.toggle("is-done", i < index);
          dots[i].setAttribute("aria-selected", on);
        }
      }
      if (countEl) countEl.textContent = num(index + 1) + " / " + num(data.length);
    }

    // In RTL the "next" arrow sits on the left and should still mean
    // "the following slide"; direction of travel is logical, not visual.
    function next() { show(index + 1); }
    function prev() { show(index - 1); }

    // Autoplay: the active bar's fill animation finishing is the tick.
    // elapsedTime guards against stylesheets that shorten animations.
    dotsEl.addEventListener("animationend", function (e) {
      if (!auto || e.animationName !== "hs-fill" || e.elapsedTime < 1) return;
      next();
    });
    function pause() { slider.classList.add("is-paused"); slidesEl.setAttribute("aria-live", "polite"); }
    function resume() {
      if (slider.matches(":hover") || slider.contains(document.activeElement) || document.hidden) return;
      slider.classList.remove("is-paused");
      slidesEl.setAttribute("aria-live", auto ? "off" : "polite");
    }

    if (prevBtn) prevBtn.addEventListener("click", prev);
    if (nextBtn) nextBtn.addEventListener("click", next);
    dotsEl.addEventListener("click", function (e) {
      var b = e.target.closest("[data-go]");
      if (b) show(+b.getAttribute("data-go"));
    });
    slider.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); root.dir === "rtl" ? prev() : next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); root.dir === "rtl" ? next() : prev(); }
    });

    ["mouseenter", "focusin", "touchstart"].forEach(function (ev) {
      slider.addEventListener(ev, pause, { passive: true });
    });
    ["mouseleave", "focusout", "touchend"].forEach(function (ev) {
      slider.addEventListener(ev, function () { setTimeout(resume, 0); }, { passive: true });
    });
    document.addEventListener("visibilitychange", function () { document.hidden ? pause() : resume(); });

    // swipe
    var x0 = null;
    slider.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) < 45) return;
      var forward = dx < 0;                       // swipe left = forward in LTR
      if (root.dir === "rtl") forward = !forward;
      forward ? next() : prev();
    }, { passive: true });

    document.addEventListener("sscrs:languagechange", render);

    slidesEl.setAttribute("aria-live", auto ? "off" : "polite");
    render();

    window.SSCRS_SLIDER = { show: show, next: next, prev: prev, get index() { return index; } };
  });
})();
