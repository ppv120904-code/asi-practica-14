// Gráficas sin librerías. Cada marca se puede consultar con ratón, teclado o toque.
function bar(label, value, max, unit, color, detail) {
    const exact = `${format(value)} ${unit}`;
    return `<button class="bar ${color}" aria-expanded="false">
        <span class="measure"><span>${label}</span><b>${exact}</b></span>
        <span class="track"><span style="width:${value / max * 100}%"></span></span>
        <span class="tooltip">${detail} · ${exact}</span>
    </button>`;
}

function showContext(index) {
    const loads = models.map(model => model.loads[index]);
    const gap = loads[1].totalMemory - loads[0].totalMemory;
    const gpuGap = loads[1].gpuMemory - loads[0].gpuMemory;
    const scale = Math.ceil(Math.max(...modelLoading.map(load => load.totalMemory)));

    document.querySelectorAll("#contexts button").forEach((button, i) => {
        button.setAttribute("aria-pressed", i === index);
    });
    document.querySelector("#load-chart").innerHTML = `
        <div class="split">${models.map((model, i) => {
            const load = loads[i];
            const growth = model.loads[1].totalMemory - model.loads[0].totalMemory;
            const tooltip = `${model.name} · ${format(load.context, 0)} tokens`;
            return `<div class="load-column">
                <h4 class="${model.color}">${model.name}</h4>
                ${bar("Memoria total", load.totalMemory, scale, "GB", model.color, tooltip)}
                ${bar("Memoria GPU", load.gpuMemory, scale, "GB", model.color, tooltip)}
                <p class="annotation">De ${format(model.loads[0].context, 0)} a ${format(model.loads[1].context, 0)} tokens se añaden <b>${format(growth)}&nbsp;GB</b>.</p>
            </div>`;
        }).join("")}</div>
        <p class="difference">Con ${format(loads[0].context, 0)} tokens, Q8 requiere <b>${format(gap)} GB más</b> en total y <b>${format(gpuGap)} GB más</b> de GPU que Q4.</p>`;
}

function loadingCharts() {
    const controls = document.querySelector("#contexts");
    q4.loads.forEach((load, index) => {
        const button = document.createElement("button");
        button.textContent = format(load.context, 0) + " tokens";
        button.addEventListener("click", () => showContext(index));
        controls.append(button);
    });
    showContext(0);
    document.querySelector("#load-table").innerHTML = models.map(model =>
        model.loads.map(load => `<tr>
            <th class="${model.color}">${model.name}</th>
            <td>${format(load.context, 0)} tokens</td>
            <td>${format(load.gpuMemory)} GB</td>
            <td>${format(load.totalMemory)} GB</td>
            <td>${load.gpuOffload} capas</td>
        </tr>`).join("")
    ).join("");
    document.querySelector("#load-images").innerHTML = modelLoading.map(load => {
        const caption = `${load.model} · ${format(load.context, 0)}`;
        return `<a class="capture panel" href="${load.image}">
            <img src="${load.image}" alt="Estimación y ajustes de carga para ${caption} tokens" width="600" height="614" loading="lazy">
            <span>${caption} <i data-icon="expand"></i></span>
        </a>`;
    }).join("");
}

function globalMeans() {
    document.querySelector("#averages").innerHTML = models.map(model =>
        `<article class="panel average ${model.color}">
            <h3>${model.name}</h3>
            <div>${["speed", "latency"].map(metric => {
                const speed = metric === "speed";
                const data = model[metric];
                return `<div>
                    <p>${speed ? "Velocidad media" : "Primer token"}</p>
                    <strong>${format(data.average, speed ? 2 : 3)} <small>${speed ? "tok/s" : "s"}</small></strong>
                    <p><span>Mín. ${format(data.min)}</span> <span>Máx. ${format(data.max)}</span></p>
                </div>`;
            }).join("")}</div>
        </article>`
    ).join("");
}

// Coordenadas normalizadas para que el trazado se adapte al ancho del contenedor.
function questionChart(metric, floor, ceiling, unit) {
    const x = index => 6 + 88 * index / (questions.length - 1);
    const y = value => 100 * (ceiling - value) / (ceiling - floor);
    const series = models.map(model => {
        const points = model[metric].byQuestion.map((value, i) => `${x(i)},${y(value)}`);
        return `<polyline class="${model.color}" points="${points.join(" ")}" vector-effect="non-scaling-stroke"/>`;
    });
    const grid = Array.from({length: 5}, (_, i) => {
        const value = ceiling - i * (ceiling - floor) / 4;
        return `<span class="gridline" style="top:${i * 25}%"><span>${format(value, metric === "speed" ? 0 : 2)}</span></span>`;
    });
    const markers = questions.map((question, i) => {
        const marks = models.map(model =>
            `<span class="point ${model.color}" style="top:${y(model[metric].byQuestion[i])}%"></span>`
        );
        const values = models.map(model =>
            `<span class="${model.color}">${model.name} · ${format(model[metric].byQuestion[i], 4)} ${unit}</span>`
        );
        return `<button class="marker" style="left:${x(i)}%" aria-expanded="false">
            ${marks.join("")}<span class="tick">P${i + 1}</span>
            <span class="tooltip">Pregunta ${i + 1}${values.join("")}</span>
        </button>`;
    });
    document.getElementById(metric).innerHTML = `
        <div class="axes">${grid.join("")}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${series.join("")}</svg>
            ${markers.join("")}
        </div>`;
}

function benchmarkTables() {
    const cells = (time, speed) => `<td>${format(time, 3)}</td><td>${format(speed)}</td>`;
    document.querySelector("#means").innerHTML = questions.map((question, i) =>
        `<tr><th><span>P${i + 1}</span> ${question}</th>${models.map(model =>
            cells(model.latency.byQuestion[i], model.speed.byQuestion[i])).join("")}</tr>`
    ).join("");
    document.querySelector("#overall").innerHTML = `<tr><th>Media global</th>${models.map(model =>
        cells(model.latency.average, model.speed.average)).join("")}</tr>`;

    const filter = document.querySelector("#filter");
    questions.forEach((_, i) => filter.add(new Option("Pregunta " + (i + 1), i + 1)));
    function renderRuns() {
        let html = "";
        for (const model of models) {
            for (const row of model.rows) {
                if (filter.value !== "all" && Number(filter.value) !== row.pregunta) continue;
                row.velocidad.forEach((value, i) => {
                    html += `<tr><th>P${row.pregunta}</th><td>${i + 1}</td>
                        <td class="${model.color}">${model.name}</td>
                        <td>${format(row.primerToken[i])}</td><td>${format(value)}</td></tr>`;
                });
            }
        }
        document.querySelector("#runs").innerHTML = html;
    }
    filter.addEventListener("change", renderRuns);
    renderRuns();
}

function drawCharts() {
    loadingCharts();
    globalMeans();
    questionChart("speed", 30, 50, "tok/s");
    questionChart("latency", 0.1, 0.26, "s");
    benchmarkTables();
    const scale = Math.ceil(Math.max(...gpuExperiment.map(row => row.velocidad)) / 10) * 10;
    document.querySelector("#gpu-chart").innerHTML = gpuExperiment.map((row, i) =>
        bar(row.configuracion, row.velocidad, scale, "tok/s", i ? "cyan" : "mint", "Q4_K_M · " + (i ? "Mitad de capas" : "GPU normal"))
    ).join("");

    // El clic fija el valor en pantallas táctiles. Escape también cierra la ayuda de foco.
    document.addEventListener("click", event => {
        const target = event.target.closest(".marker, .bar");
        const open = document.querySelector('.marker[aria-expanded="true"], .bar[aria-expanded="true"]');
        if (open) open.setAttribute("aria-expanded", "false");
        if (target) {
            target.classList.toggle("dismissed", open === target);
            target.setAttribute("aria-expanded", open !== target);
        }
    });
    document.addEventListener("keydown", event => {
        if (event.key !== "Escape") return;
        for (const item of document.querySelectorAll(".bar, .marker")) {
            item.setAttribute("aria-expanded", "false");
            item.classList.add("dismissed");
        }
    });
    for (const event of ["pointerover", "focusin"]) {
        document.addEventListener(event, e => {
            e.target.closest(".marker, .bar")?.classList.remove("dismissed");
        });
    }
}
