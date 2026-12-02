// Shared navbar and footer for every page: <site-nav active="key"></site-nav> and <site-footer></site-footer>.
// Loaded (not deferred) in <head>, so the elements render as they are parsed, with no flash.

const PAGES = [
    { key: "introduction", href: "index.html", label: "Introduction" },
    { key: "progression", href: "progression.html", label: "Progression" },
    { key: "multiblocks", href: "multiblocks.html", label: "Multi-Blocks" },
    { key: "other", href: "other-machines.html", label: "Other Machines" },
    { key: "ct", href: "ct.html", label: "CraftTweaker" },
    { key: "changelog", href: "changelog.html", label: "Changelog" },
];

const NEW_VERSION_URL = "https://www.curseforge.com/minecraft/mc-mods/hearth-well";

const LINKS = [
    { href: "https://discord.gg/prpWgGu", label: "Discord" },
    { href: "https://www.patreon.com/bePatron?u=23491431", label: "Patreon" },
];

customElements.define("site-nav", class extends HTMLElement {
    connectedCallback() {
        const active = this.getAttribute("active");
        const items = PAGES.map(p => {
            const current = p.key === active;
            return `<li class="nav-item"><a class="nav-link${current ? " active" : ""}"${current ? ' aria-current="page"' : ""} href="${p.href}">${p.label}</a></li>`;
        }).join("");
        this.innerHTML = `
            <div class="legacy-banner" role="note">
                <div class="container">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M8.98 1.56a1.13 1.13 0 0 0-1.96 0L.17 13.2A1.13 1.13 0 0 0 1.15 15h13.7a1.13 1.13 0 0 0 .98-1.8L8.98 1.56zM8 5c.54 0 .96.46.9 1l-.35 3.5a.55.55 0 0 1-1.1 0L7.1 6a.9.9 0 0 1 .9-1zm0 6.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
                    </svg>
                    <span>This is the old version of Hearthwell (Minecraft 1.12).
                        For the new version, go to <a href="${NEW_VERSION_URL}">CurseForge</a>.</span>
                </div>
            </div>
            <nav class="navbar navbar-expand-lg sticky-top">
                <div class="container">
                    <a class="navbar-brand d-flex align-items-center gap-2" href="index.html">
                        <img src="assets/hearthwell128.png" width="28" height="28" class="pixelated" alt="">
                        Hearthwell
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav"
                        aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="nav">
                        <ul class="navbar-nav ms-auto">${items}</ul>
                    </div>
                </div>
            </nav>`;
    }
});

customElements.define("site-footer", class extends HTMLElement {
    connectedCallback() {
        const links = LINKS.map(l => `<a href="${l.href}">${l.label}</a>`).join("");
        this.innerHTML = `
            <footer class="py-4">
                <div class="container d-flex flex-wrap justify-content-between gap-2">
                    <span>Hearthwell by Wolforce</span>
                    <span class="d-flex gap-3">${links}</span>
                </div>
            </footer>`;
    }
});
