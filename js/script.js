/* ===== Footer year ===== */
(function() {
    var year = document.getElementById("year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }
})();

/* ===== Scroll reveal: fade/slide elements in as they enter the screen ===== */
(function() {
    if (!("IntersectionObserver" in window)) {
        document.documentElement.classList.remove("js"); // show everything, no animation
        return;
    }

    var targets = document.querySelectorAll(
        ".section__title, .text-block, .facts, .card, .timeline__item, .section__lead, #resume .btn, #contact .actions"
    );

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var el = entry.target;
                el.classList.add("is-visible");
                observer.unobserve(el);
                // drop the stagger delay once revealed, so hover effects react instantly
                setTimeout(function() { el.style.transitionDelay = ""; }, 1100);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    targets.forEach(function(el, i) {
        el.classList.add("reveal");
        // small stagger for cards that sit side by side in a grid
        if (el.classList.contains("card")) {
            el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentNode.children, el) % 3) * 90 + "ms";
        }
        observer.observe(el);
    });
})();

/* ===== Highlight the nav link of the section currently in view ===== */
(function() {
    var links = document.querySelectorAll(".nav__links a");
    var sections = [];
    links.forEach(function(link) {
        var section = document.querySelector(link.getAttribute("href"));
        if (section) sections.push({ link: link, section: section });
    });
    if (!sections.length || !("IntersectionObserver" in window)) return;

    var hero = document.getElementById("hero"); // no nav link: clears the highlight at the top

    var spy = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (!entry.isIntersecting) return;
            sections.forEach(function(s) {
                s.link.classList.toggle("is-active", s.section === entry.target);
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" }); // fires when a section crosses the middle of the screen

    sections.forEach(function(s) { spy.observe(s.section); });
    if (hero) spy.observe(hero);
})();

/* ===== Scroll-progress bar: sets --progress (0 to 1) on the header ===== */
(function() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var ticking = false;

    function update() {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var p = max > 0 ? window.scrollY / max : 0;
        header.style.setProperty("--progress", Math.min(1, Math.max(0, p)).toFixed(4));
        ticking = false;
    }

    window.addEventListener("scroll", function() {
        if (!ticking) { ticking = true;
            requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
})();

/* ===== Card spotlight: the glow follows the mouse inside each card ===== */
(function() {
    document.querySelectorAll(".card").forEach(function(card) {
        card.addEventListener("pointermove", function(e) {
            var r = card.getBoundingClientRect();
            card.style.setProperty("--mx", (e.clientX - r.left) + "px");
            card.style.setProperty("--my", (e.clientY - r.top) + "px");
        });
    });
})();

/* ===== Hero headline: rotate through three phrases, one every 2 seconds ===== */
(function() {
    var words = document.querySelectorAll("#hero-rotator .rotator__word");
    if (words.length < 2) return;
    var i = 0;
    setInterval(function() {
        words[i].classList.remove("is-active");
        words[i].setAttribute("aria-hidden", "true");
        i = (i + 1) % words.length;
        words[i].classList.add("is-active");
        words[i].removeAttribute("aria-hidden");
    }, 2000);
})();