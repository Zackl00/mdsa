// Custom GSAP + ScrollTrigger animations (injected by assistant)
if (typeof gsap !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

(function () {
  // Helper: get animation type by data-animate or class
  function getAnimProps(el) {
    var type = el.dataset.animate || "";
    var props = { opacity: 0, y: 20, x: 0, duration: 1, ease: "power3.out" };
    if (type.indexOf("fade-up") >= 0 || el.classList.contains("fade-up")) {
      props.y = 90; props.x = 0; props.duration = 1.6;
    }
    if (type.indexOf("slide-left") >= 0 || el.classList.contains("slide-left")) {
      props.x = 180; props.y = 0; props.duration = 2.0;
    }
    if (type.indexOf("slide-right") >= 0 || el.classList.contains("slide-right")) {
      props.x = -180; props.y = 0; props.duration = 2.0;
    }
    if (type.indexOf("img-slide-left") >= 0 || el.classList.contains("img-slide-left")) {
      props.x = 280; props.y = 0; props.duration = 2.0;
    }
    if (type.indexOf("img-slide-right") >= 0 || el.classList.contains("img-slide-right")) {
      props.x = -280; props.y = 0; props.duration = 2.0;
    }
    return props;
  }

  // Observe elements with class 'animate' or data-animate attribute
  var targets = document.querySelectorAll("[data-animate], .animate");
  targets.forEach(function (el) {
    // ensure hidden initial state
    el.classList.add("animate-hidden");

    var props = getAnimProps(el);
    // Create ScrollTrigger animation
    gsap.fromTo(el,
      { opacity: 0, x: props.x, y: props.y },
      {
        opacity: 1, x: 0, y: 0, duration: props.duration, ease: props.ease,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          end: "bottom 20%",
          toggleActions: "play none none none",
          // markers: true // uncomment for debugging
        }
      });
  });

  // Convenience: if elements are added dynamically, observe mutations and init
  var observer = new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      m.addedNodes.forEach(function (n) {
        if (n.nodeType === 1 && (n.matches("[data-animate]") || n.classList.contains("animate"))) {
          // init new node
          var el = n;
          el.classList.add("animate-hidden");
          var props = getAnimProps(el);
          gsap.fromTo(el,
            { opacity: 0, x: props.x, y: props.y },
            {
              opacity: 1, x: 0, y: 0, duration: props.duration, ease: props.ease,
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                end: "bottom 20%",
                toggleActions: "play none none none"
              }
            });
        }
      });
    });
  });
  observer.observe(document.body, { childList: true, subtree: true });

})();

// DEBUG SCROLL//
window.addEventListener("load", () => {
  setTimeout(() => {
    window.dispatchEvent(new Event("scroll"));
  }, 300);
});

document.addEventListener("DOMContentLoaded", () => {
  const animatedItems = document.querySelectorAll("[data-animate]");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const anim = el.dataset.animate;

          el.classList.add("is-visible", anim);
          observer.unobserve(el);
        }
      });
    },
    {
      threshold: 0.2
    }
  );

  animatedItems.forEach(el => {
    el.classList.add("will-animate");
    observer.observe(el);
  });
});
