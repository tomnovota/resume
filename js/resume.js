// Shared by en/index.html and cz/index.html.

// Opened from disk (file://), a folder link shows the folder listing: point such links at index.html.
if (location.protocol === "file:") {
    document.querySelectorAll('a[href$="/"]:not([href^="http"])').forEach(link => {
        link.setAttribute("href", link.getAttribute("href") + "index.html");
    });
}

// Language switch: remember the choice (used by the root redirect) and keep the current section.
document.querySelectorAll(".lang-switch a").forEach(link => link.addEventListener("click", event => {
    try { localStorage.setItem("lang", link.hreflang === "cs" ? "cz" : "en"); } catch { }
    if (location.hash) {
        event.preventDefault();
        location.href = link.href + location.hash;
    }
}));

(() => {
    const nav = document.querySelector("nav[data-auto-nav]");
    // Nav follows reading order: main content first, then the skills panel.
    const sections = [
        ...document.querySelectorAll(".content section[id]"),
        ...document.querySelectorAll(".sticky-panel section[id]"),
    ];

    const links = sections.map(section => {
        const heading = section.querySelector("h2, summary");
        const link = document.createElement("a");
        link.href = `#${section.id}`;
        link.textContent = section.dataset.navTitle || heading?.textContent.trim() || section.id;
        nav.appendChild(link);
        return link;
    });

    // Collapsed sections open when their nav link is used.
    links.forEach((link, i) => link.addEventListener("click", () => {
        const details = sections[i].querySelector("details");
        if (details) details.open = true;
    }));

    const contentSections = sections.filter(s => s.closest(".content"));
    const updateActiveNav = () => {
        let currentId = contentSections[0].id;
        for (const section of contentSections) {
            if (section.getBoundingClientRect().top <= 120) currentId = section.id;
        }
        links.forEach(link => link.classList.toggle("active", link.hash === `#${currentId}`));
    };

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
})();
