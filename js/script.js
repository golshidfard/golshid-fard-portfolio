(function () {
  "use strict";

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', function () {
    navToggle.classList.toggle('open');
    mainNav.classList.toggle('open');
  });
  mainNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      navToggle.classList.remove('open');
      mainNav.classList.remove('open');
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---------- Lightbox with transition movement between images ---------- */
  var lightbox = document.getElementById('lightbox');
  var lbImage = document.getElementById('lbImage');
  var lbCaption = document.getElementById('lbCaption');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');

  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  var currentGroup = [];
  var currentIndex = 0;
  var swapTimer = null;

  function groupForItem(item) {
    var chapter = item.closest('.chapter');
    return Array.prototype.slice.call(chapter.querySelectorAll('.g-item'));
  }

  function showImage(withTransition) {
    var item = currentGroup[currentIndex];
    var full = item.getAttribute('data-full');
    var caption = item.getAttribute('data-caption') || '';

    function swap() {
      lbImage.src = full;
      lbCaption.textContent = caption;
      lbImage.onload = function () {
        requestAnimationFrame(function () { lbImage.classList.add('show'); });
      };
    }

    if (withTransition) {
      lbImage.classList.remove('show');
      clearTimeout(swapTimer);
      swapTimer = setTimeout(swap, 220);
    } else {
      swap();
    }
  }

  function openLightbox(item) {
    currentGroup = groupForItem(item);
    currentIndex = currentGroup.indexOf(item);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    showImage(false);
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lbImage.classList.remove('show');
    document.body.style.overflow = '';
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % currentGroup.length;
    showImage(true);
  }
  function prevImage() {
    currentIndex = (currentIndex - 1 + currentGroup.length) % currentGroup.length;
    showImage(true);
  }

  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () { openLightbox(item); });
  });

  lbClose.addEventListener('click', closeLightbox);
  lbNext.addEventListener('click', nextImage);
  lbPrev.addEventListener('click', prevImage);

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  });

  /* simple swipe support on mobile */
  var touchStartX = null;
  lightbox.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', function (e) {
    if (touchStartX === null) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) { dx < 0 ? nextImage() : prevImage(); }
    touchStartX = null;
  }, { passive: true });

})();
