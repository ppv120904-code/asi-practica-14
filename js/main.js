// Iconos lineales del laboratorio. El texto y los nombres accesibles viven en el HTML.
const icons = {
    home: "M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z",
    cpu: "M5 5h14v14H5z M9 9h6v6H9z M8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3m14-8h3m-3 4h3m-3 4h3",
    layers: "M2 7 12 2l10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5",
    chart: "M3 3v18h18M8 16v-5m5 5V5m5 11V8",
    sliders: "M3 5h4m4 0h10M3 12h10m4 0h4M3 19h3m4 0h11M7 3h4v4H7zM13 10h4v4h-4zM6 17h4v4H6z",
    file: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6",
    terminal: "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM6 9l3 3-3 3m6 0h5",
    flask: "M8 2h8m-6 0v7L3 19q-1 2 1 2h16q2 0 1-2L14 9V2M7 14h10",
    clipboard: "M9 4H5v18h14V4h-4M9 2h6v5H9zM8 12h8m-8 5h6",
    school: "m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7",
    box: "M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10m-4.5-17L16 9.5",
    memory: "M2 5h20v12H2zM6 9v4m4-4v4m4-4v4m4-4v4M5 17v3m4-3v3m6-3v3m4-3v3",
    activity: "M2 12h5L10 3l4 18 3-9h5",
    gauge: "M3 18a10 10 0 1 1 18 0zM12 14l5-6M6 12h1m5-6v1",
    down: "M12 3v18m-7-7 7 7 7-7",
    up: "M12 21V3m-7 7 7-7 7 7",
    external: "M5 19 19 5M6 5h13v13",
    chevron: "m9 6 6 6-6 6",
    panel: "M4 4h16q1 0 1 1v14q0 1-1 1H4q-1 0-1-1V5q0-1 1-1zM9 4v16",
    menu: "M3 6h18M3 12h18M3 18h18",
    book: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
    github: "M9 22v-4c-4 1-4-2-6-2m12 6v-4q0-1.6-.9-2.2c3-.3 6.2-1.5 6.2-6a5.2 5.2 0 0 0-1.5-3.7 5 5 0 0 0-.1-3.8S17.5 2 15 3.6a11 11 0 0 0-6 0C6.5 2 5.3 2.3 5.3 2.3a5 5 0 0 0-.1 3.8 5.2 5.2 0 0 0-1.5 3.7c0 4.5 3.2 5.7 6.2 6Q9 16.4 9 18",
    expand: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
    close: "M5 5l14 14m0-14L5 19",
    info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.4",
    alert: "M10.3 4a2 2 0 0 1 3.4 0L22 18q1 3-2 3H4q-3 0-2-3zM12 9v5m0 3v.2",
    umbrella: "M2 12a10 9 0 0 1 20 0ZM12 12v7a2.5 2.5 0 0 1-5 0M12 2v1M7 12q1-7 5-9 4 2 5 9",
    columns: "M3 4h18v16H3zM12 4v16",
    copy: "M9 9h12v12H9zM15 5V3H3v12h2",
    arrows: "M2 8h20l-5-5M22 16H2l5 5",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    check: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM8 12l3 3 5-6"
};

function icon(name) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
}

function showStats() {
    const stats = {
        models: String(models.length).padStart(2, "0"), ram: hardware.ram, vram: format(hardware.vram),
        runs, measures: runs * 2, speed4: format(q4.speed.average), speed8: format(q8.speed.average),
        time4: format(q4.latency.average, 3), time8: format(q8.latency.average, 3),
        layers4: q4.loads[0].gpuOffload, layers8: q8.loads[0].gpuOffload,
        gap: format(memoryGap), speedGain: format(speedGain), saved: format(timeSaved * 1000),
        speedPercent: format(speedGain / q8.speed.average * 100),
        timePercent: format(timeSaved / q8.latency.average * 100),
        gpuLoss: format(gpuLoss), gpuPercent: format(gpuLoss / gpuExperiment[0].velocidad * 100)
    };
    document.querySelectorAll("[data-stat]").forEach(node => {
        node.textContent = stats[node.dataset.stat];
    });
    document.querySelector("#vram").style.width = hardware.vram / hardware.ram * 100 + "%";
}

function setupStories() {
    const compare = document.querySelector("#compare");
    const selectors = document.querySelectorAll("#stories select");
    const options = document.querySelector("#highlight-options");
    const highlight = document.querySelector("#highlight");

    // Conservamos el principio y el final comunes y marcamos solo el tramo intermedio.
    function showChanges() {
        const [left, right] = Array.from(selectors, select => stories[select.selectedIndex].text.split(" "));
        let start = 0;
        let end = 0;
        const limit = Math.min(left.length, right.length);
        while (start < limit && left[start] === right[start]) start++;
        while (start + end < limit && left.at(-1 - end) === right.at(-1 - end)) end++;

        document.querySelectorAll("#stories blockquote").forEach((quote, i) => {
            const words = i === 0 ? left : right;
            const stop = words.length - end;
            if (options.hidden || !highlight.checked || start === stop) {
                quote.textContent = words.join(" ");
                return;
            }
            const mark = document.createElement("mark");
            mark.textContent = words.slice(start, stop).join(" ");
            const before = words.slice(0, start).join(" ");
            const after = words.slice(stop).join(" ");
            quote.replaceChildren(before ? before + " " : "", mark, after ? " " + after : "");
        });
    }
    highlight.addEventListener("change", showChanges);
    document.querySelector("#stories").addEventListener("change", showChanges);
    selectors.forEach((select, i) => {
        stories.forEach((story, j) => {
            const temp = story.temperature.toLocaleString("es-ES");
            select.add(new Option(`Prueba ${j + 1} · T = ${temp}` + (story.topK ? " · Top K = 1" : ""), j));
        });
        select.selectedIndex = i;
        function read() {
            const story = stories[select.selectedIndex];
            select.nextElementSibling.innerHTML = `
                <div class="parameters">
                    <div>Temperatura <b>${story.temperature.toLocaleString("es-ES")}</b>
                      <span class="track"><span style="width:${story.temperature / 1.6 * 100}%"></span></span>
                    </div>
                    <div>Top K <b>${story.topK ?? "Sin documentar"}</b></div>
                </div>
                <blockquote>${story.text}</blockquote>`;
        }
        select.addEventListener("change", read);
        read();
    });
    compare.addEventListener("click", () => {
        const second = selectors[1].parentElement;
        if (second.hidden && selectors[0].value === selectors[1].value) {
            selectors[1].selectedIndex = (selectors[0].selectedIndex + 1) % stories.length;
            selectors[1].dispatchEvent(new Event("change"));
        }
        second.hidden = !second.hidden;
        options.hidden = second.hidden;
        showChanges();
        compare.setAttribute("aria-pressed", !second.hidden);
        compare.innerHTML = icon("columns") + (second.hidden ? "Comparar cuentos" : "Ver un cuento");
    });
}

function showDocuments() {
    document.querySelector("#questions").innerHTML = documents.map((item, index) =>
        `<details ${index === 0 ? "open" : ""} class="${item.error ? "error" : ""}">
            <summary>
                <b>${"ABCD"[index]}</b>
                <span>${item.question}</span>
                <small><i data-icon="${item.error ? "alert" : "check"}"></i>${item.error ? "Incorrecta" : "Correcta"}</small>
            </summary>
            <div class="answer">
                <div><h3>Respuesta registrada</h3>
                    <p>${item.answer}</p>
                    ${item.detail ? `<ul>${item.detail.map(line => `<li>${line}</li>`).join("")}</ul>` : ""}
                </div>
                <div><h3>Verificación · Artículo ${item.article}</h3><p>${item.check}</p></div>
            </div>
        </details>`
    ).join("");
}

function setupCopy() {
    const code = document.querySelector("#prompt");
    const button = document.querySelector("#copy");
    const status = document.querySelector("#copy-status");
    code.textContent = systemPrompt;
    let reset;
    button.addEventListener("click", async () => {
        clearTimeout(reset);
        try {
            await navigator.clipboard.writeText(systemPrompt);
            button.innerHTML = icon("check") + "Copiado";
            status.textContent = "Prompt copiado al portapapeles.";
        } catch {
            const range = document.createRange();
            range.selectNodeContents(code);
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
            status.textContent = "Texto seleccionado. Usa la opción Copiar de tu dispositivo.";
        }
        reset = setTimeout(() => {
            button.innerHTML = icon("copy") + "Copiar";
            status.textContent = "";
        }, 3500);
    });
}

function setupLightbox() {
    const dialog = document.querySelector("#lightbox");
    const original = document.querySelector("#original");
    const zoom = document.querySelector("#zoom");
    function setZoom(on) {
        dialog.classList.toggle("zoomed", on);
        zoom.setAttribute("aria-pressed", on);
        zoom.textContent = on ? "Ajustar a pantalla" : "Ampliar";
        original.parentElement.scrollTo(0, 0);
    }
    for (const link of document.querySelectorAll(".capture")) {
        link.addEventListener("click", event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey) return;
            event.preventDefault();
            original.src = link.href;
            original.alt = link.querySelector("img").alt;
            document.querySelector("#image-title").textContent = link.textContent.trim();
            setZoom(false);
            dialog.showModal();
        });
    }
    zoom.addEventListener("click", () => setZoom(!dialog.classList.contains("zoomed")));
    original.addEventListener("click", () => zoom.click());
    document.querySelector("#close-image").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;
        const box = dialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right ||
            event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
}

function setupNavigation() {
    const mobile = matchMedia("(max-width: 960px)");
    const toggle = document.querySelector("#toggle-nav");
    const panel = document.querySelector("#sidebar");
    const links = [...panel.querySelectorAll("nav a")];
    const sections = links.map(link => document.querySelector(link.hash));
    const progress = document.querySelector("#progress");
    const percent = document.querySelector("#percent");
    const locationLabel = document.querySelector("#location");
    const page = document.querySelector(".page");

    function setMenu(open) {
        document.body.classList.toggle("menu-open", mobile.matches && open);
        document.body.classList.toggle("collapsed", !mobile.matches && !open);
        toggle.setAttribute("aria-expanded", open);
        toggle.innerHTML = icon(mobile.matches ? "menu" : "panel");
        panel.inert = !open;
        page.inert = mobile.matches && open;
        document.querySelector(".skip").inert = page.inert;
        if (mobile.matches && open) document.querySelector("#close-nav").focus();
    }
    function dismiss() {
        setMenu(false);
        toggle.focus({preventScroll: true});
    }
    setMenu(!mobile.matches);
    toggle.addEventListener("click", () => setMenu(panel.inert));
    mobile.addEventListener("change", () => setMenu(!mobile.matches));
    document.querySelector("#close-nav").addEventListener("click", dismiss);
    document.querySelector("#shade").addEventListener("click", dismiss);
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && document.body.classList.contains("menu-open")) dismiss();
    });
    panel.addEventListener("click", event => {
        const link = event.target.closest("a");
        if (!link || !mobile.matches) return;
        setMenu(false);
        const destination = document.querySelector(link.hash);
        destination.tabIndex = -1;
        destination.focus({preventScroll: true});
    });

    // Una sola lectura por fotograma, incluso al desplegar tablas o redimensionar.
    let pending = false;
    function update() {
        pending = false;
        const max = document.documentElement.scrollHeight - innerHeight;
        const value = Math.max(0, Math.min(100, scrollY / max * 100));
        const active = sections.findLastIndex(section =>
            section.getBoundingClientRect().top <= Math.max(90, Math.min(innerHeight * 0.32, 230)));
        const current = links[value >= 99.95 ? links.length - 1 : Math.max(active, 0)];
        if (!current.hasAttribute("aria-current")) {
            for (const link of links) link.removeAttribute("aria-current");
            current.setAttribute("aria-current", "location");
            locationLabel.textContent = current.lastChild.textContent;
        }
        progress.value = value;
        percent.textContent = Math.round(value) + " %";
        document.documentElement.style.setProperty("--read", value + "%");
    }
    function scheduleUpdate() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(update);
    }
    addEventListener("scroll", scheduleUpdate, {passive: true});
    new ResizeObserver(scheduleUpdate).observe(page);
    update();
}

showStats();
drawCharts();
setupStories();
showDocuments();
document.querySelectorAll("[data-icon]").forEach(node => {
    node.innerHTML = icon(node.dataset.icon);
});
setupCopy();
setupLightbox();
setupNavigation();

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.add("entered");
                observer.unobserve(entry.target);
            }
        }
    });
    document.querySelectorAll(".heading, .metrics, .processor").forEach(node => observer.observe(node));
}
