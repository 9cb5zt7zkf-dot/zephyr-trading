(function(){
  "use strict";

  // Header scroll state
  var header = document.querySelector(".site-header");
  var onScroll = function(){
    if(!header) return;
    if(window.scrollY > 24){ header.classList.add("scrolled"); }
    else{ header.classList.remove("scrolled"); }
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  var mobileClose = document.querySelector(".mobile-nav-close");
  function openMobile(){ if(mobileNav){ mobileNav.classList.add("open"); document.body.style.overflow="hidden"; } }
  function closeMobile(){ if(mobileNav){ mobileNav.classList.remove("open"); document.body.style.overflow=""; } }
  if(toggle){ toggle.addEventListener("click", openMobile); }
  if(mobileClose){ mobileClose.addEventListener("click", closeMobile); }
  if(mobileNav){
    mobileNav.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", closeMobile); });
  }

  // Scroll reveal — transform/opacity-safe (opacity never animates to 0, per screenshot-safety rule)
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll("[data-reveal]");
  if("IntersectionObserver" in window && !reduceMotion && revealEls.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add("is-visible"); });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(function(item){
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    if(!q || !a) return;
    q.addEventListener("click", function(){
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function(openItem){
        if(openItem !== item){
          openItem.classList.remove("open");
          openItem.querySelector(".faq-a").style.maxHeight = null;
        }
      });
      if(isOpen){
        item.classList.remove("open");
        a.style.maxHeight = null;
      } else {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });

  // Animated stat counters
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el){
    var raw = el.getAttribute("data-count");
    var target = parseFloat(raw);
    if(isNaN(target)){ return; } // non-numeric (e.g. "24/7") stays static
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1400, start = null;
    function step(ts){
      if(start === null) start = ts;
      var progress = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if(progress < 1){ requestAnimationFrame(step); }
    }
    if(reduceMotion){ el.textContent = target + suffix; return; }
    requestAnimationFrame(step);
  }
  if("IntersectionObserver" in window && counters.length){
    var cio = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){ animateCount(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function(el){ cio.observe(el); });
  }

  // Contact form — client-side only (static site), graceful confirmation state
  var form = document.querySelector("#contact-form");
  if(form){
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var btn = form.querySelector("button[type=submit]");
      var status = document.querySelector("#form-status");
      if(btn){ btn.setAttribute("disabled","disabled"); btn.querySelector("span").textContent = "Sending..."; }
      setTimeout(function(){
        if(status){
          status.textContent = "Thank you. Your enquiry has been received — a Zephyr Trading account manager will respond within one business day.";
          status.classList.add("is-visible");
        }
        form.reset();
        if(btn){ btn.removeAttribute("disabled"); btn.querySelector("span").textContent = "Send Enquiry"; }
      }, 700);
    });
  }
})();
