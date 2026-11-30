/* ============================================================
   SSCRS — hero news slider
   أخبار الصفحة الرئيسية

   The sliding panel beside the logo on the home page is rendered
   from the list below, so a new item is a new entry — no markup to
   edit. Images are photos or posters, shown edge to edge behind the
   text, so pick ones that read well with a dark overlay.
   Everything is given in both languages because the slider
   re-renders when the language changes.

   Slides travel sideways and advance on their own every AUTO_MS;
   hovering, focusing or touching the panel pauses it.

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

  document.addEventListener("DOMContentLoaded", function () {
    var slider = document.querySelector("[data-hero-slider]");
    if (!slider) return;

    var root = document.documentElement;
    var slidesEl = slider.querySelector("[data-hs-slides]");
    var dotsEl = slider.querySelector("[data-hs-dots]");
    var prevBtn = slider.querySelector("[data-hs-prev]");
    var nextBtn = slider.querySelector("[data-hs-next]");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var data = window.SSCRS_NEWS || [];
    var index = 0;
    var timer = null;
    var AUTO_MS = 5500;

    function lang() { return root.lang === "ar" ? "ar" : "en"; }
    function esc(v) {
      return String(v).replace(/[&<>"]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
      });
    }

    function render() {
      var l = lang();
      slidesEl.innerHTML = data.map(function (e, i) {
        return '<article class="hs-slide" role="group" ' +
          'aria-roledescription="slide" aria-label="' + (i + 1) + " " + OF[l] + " " + data.length + '">' +
          '<img class="hs-img" src="' + esc(e.image) + '" alt="" ' + (i === 0 ? "" : 'loading="lazy" ') + 'decoding="async">' +
          '<div class="hs-body">' +
            '<span class="hs-kind">' + esc(e.kind[l]) + "</span>" +
            '<h2 class="hs-title">' + esc(e.title[l]) + "</h2>" +
            '<p class="hs-when">' + esc(e.when[l]) + "</p>" +
            '<a class="btn btn-green hs-cta" href="' + esc(e.href) + '"' + (i === index ? "" : ' tabindex="-1"') + ">" + CTA[l] + "</a>" +
          "</div></article>";
      }).join("");

      dotsEl.innerHTML = data.map(function (e, i) {
        return '<button type="button" role="tab" class="hs-dot" aria-label="' + esc(e.title[l]) + '" data-go="' + i + '"></button>';
      }).join("");

      show(index);
    }

    function show(n) {
      index = (n + data.length) % data.length;
      var slides = slidesEl.children, dots = dotsEl.children;
      for (var i = 0; i < slides.length; i++) {
        var on = i === index;
        slides[i].classList.toggle("is-active", on);
        // Slides already passed wait on the far side, so the row
        // always travels the same way when it advances.
        slides[i].classList.toggle("is-before", i < index);
        slides[i].inert = !on;
        if (on) slides[i].removeAttribute("aria-hidden"); else slides[i].setAttribute("aria-hidden", "true");
        var cta = slides[i].querySelector(".hs-cta");
        if (cta) { if (on) cta.removeAttribute("tabindex"); else cta.setAttribute("tabindex", "-1"); }
        if (dots[i]) { dots[i].classList.toggle("is-active", on); dots[i].setAttribute("aria-selected", on); }
      }
    }

    // In RTL the "next" arrow sits on the left and should still mean
    // "the following slide"; direction of travel is logical, not visual.
    function next() { show(index + 1); }
    function prev() { show(index - 1); }

    function startAuto() {
      if (reduce || timer || data.length < 2) return;
      timer = setInterval(next, AUTO_MS);
      slidesEl.setAttribute("aria-live", "off");
    }
    function stopAuto() {
      if (timer) { clearInterval(timer); timer = null; }
      slidesEl.setAttribute("aria-live", "polite");
    }
    function restartAuto() { stopAuto(); startAuto(); }

    if (prevBtn) prevBtn.addEventListener("click", function () { prev(); restartAuto(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { next(); restartAuto(); });
    dotsEl.addEventListener("click", function (e) {
      var b = e.target.closest("[data-go]");
      if (b) { show(+b.getAttribute("data-go")); restartAuto(); }
    });
    slider.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); root.dir === "rtl" ? prev() : next(); restartAuto(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); root.dir === "rtl" ? next() : prev(); restartAuto(); }
    });

    ["mouseenter", "focusin", "touchstart"].forEach(function (ev) {
      slider.addEventListener(ev, stopAuto, { passive: true });
    });
    ["mouseleave", "focusout"].forEach(function (ev) { slider.addEventListener(ev, startAuto); });
    document.addEventListener("visibilitychange", function () { document.hidden ? stopAuto() : startAuto(); });

    // swipe
    var x0 = null;
    slider.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) < 45) return;
      var forward = dx < 0;                       // swipe left = forward in LTR
      if (root.dir === "rtl") forward = !forward;
      forward ? next() : prev(); restartAuto();
    }, { passive: true });

    document.addEventListener("sscrs:languagechange", function () { render(); });

    render();
    startAuto();

    window.SSCRS_SLIDER = { show: show, next: next, prev: prev, get index() { return index; } };
  });
})();
