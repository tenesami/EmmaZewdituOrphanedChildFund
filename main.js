/* Emma Zewditu — mobile site interactions */

document.addEventListener("DOMContentLoaded", function() {

    // -------- Burger menu toggle --------
    const burger = document.getElementById("burger");
    const nav = document.getElementById("primary-nav");

    if (burger && nav) {
        burger.addEventListener("click", function() {
            const isOpen = nav.classList.toggle("active");
            burger.setAttribute("aria-expanded", isOpen ? "true" : "false");
            burger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
        });

        // Close menu when a nav link is tapped
        nav.querySelectorAll("a").forEach(function(link) {
            link.addEventListener("click", function() {
                nav.classList.remove("active");
                burger.setAttribute("aria-expanded", "false");
                burger.setAttribute("aria-label", "Open menu");
            });
        });

        // Close menu when tapping outside
        document.addEventListener("click", function(e) {
            if (!nav.classList.contains("active")) return;
            if (e.target === burger || burger.contains(e.target)) return;
            if (nav.contains(e.target)) return;
            nav.classList.remove("active");
            burger.setAttribute("aria-expanded", "false");
            burger.setAttribute("aria-label", "Open menu");
        });
    }

    // -------- Hide FAB when CTA donate band is in view --------
    const fab = document.querySelector(".fab-donate");
    const cta = document.getElementById("donate");

    if (fab && cta && "IntersectionObserver" in window) {
        const ctaObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    fab.style.opacity = "0";
                    fab.style.pointerEvents = "none";
                    fab.style.transform = "scale(0.6)";
                } else {
                    fab.style.opacity = "1";
                    fab.style.pointerEvents = "auto";
                    fab.style.transform = "scale(1)";
                }
            });
        }, { threshold: 0.2 });

        ctaObserver.observe(cta);
        fab.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    }

    // -------- Donate button heart pulse on tap --------
    document.querySelectorAll(".btn-donate-large, .btn-donate-nav, .fab-donate").forEach(function(btn) {
        btn.addEventListener("click", function() {
            const svg = btn.querySelector("svg");
            if (svg && typeof svg.animate === "function") {
                svg.animate(
                    [
                        { transform: "scale(1)" },
                        { transform: "scale(1.3)" },
                        { transform: "scale(1)" }
                    ], { duration: 350, easing: "ease-out" }
                );
            }
        });
    });

    // -------- Smooth scroll active-link highlight --------
    const sections = document.querySelectorAll("section[id], main[id]");
    const navLinks = document.querySelectorAll("#primary-nav a[href^='#']");

    if (sections.length && navLinks.length && "IntersectionObserver" in window) {
        const navObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const id = "#" + entry.target.id;
                    navLinks.forEach(function(link) {
                        if (link.getAttribute("href") === id) {
                            link.setAttribute("aria-current", "page");
                        } else {
                            link.removeAttribute("aria-current");
                        }
                    });
                }
            });
        }, { rootMargin: "-30% 0px -60% 0px" });

        sections.forEach(function(s) { navObserver.observe(s); });
    }

});