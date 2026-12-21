// Registros del grupo 1. La memoria de carga es una estimación de LM Studio.
const hardware = {
    ram: 16,
    vram: 11.84
};

const modelLoading = [
    {
        model: "Q4_K_M",
        context: 4096,
        gpuMemory: 1.88,
        totalMemory: 4.38,
        gpuOffload: 15,
        image: "./assets/images/2-Carga-Gemma-4E2B-Q4-1.png"
    },
    {
        model: "Q4_K_M",
        context: 32768,
        gpuMemory: 2.04,
        totalMemory: 4.74,
        gpuOffload: 15,
        image: "./assets/images/2-Carga-Gemma-4E2B-Q4-2.png"
    },
    {
        model: "Q8_0",
        context: 4096,
        gpuMemory: 2.86,
        totalMemory: 5.89,
        gpuOffload: 17,
        image: "./assets/images/2-Carga-Gemma-4E2B-Q8-1.png"
    },
    {
        model: "Q8_0",
        context: 32768,
        gpuMemory: 3.04,
        totalMemory: 6.25,
        gpuOffload: 17,
        image: "./assets/images/2-Carga-Gemma-4E2B-Q8-2.png"
    }
];

const benchmarkQ4 = [
    {
        pregunta: 1,
        velocidad: [48.48, 48.21, 47.04],
        primerToken: [0.09, 0.12, 0.30]
    },
    {
        pregunta: 2,
        velocidad: [46.63, 45.43, 45.10],
        primerToken: [0.32, 0.12, 0.12]
    },
    {
        pregunta: 3,
        velocidad: [43.23, 44.93, 44.87],
        primerToken: [0.14, 0.16, 0.16]
    },
    {
        pregunta: 4,
        velocidad: [44.40, 41.92, 42.69],
        primerToken: [0.19, 0.17, 0.17]
    },
    {
        pregunta: 5,
        velocidad: [42.44, 41.28, 40.15],
        primerToken: [0.16, 0.14, 0.14]
    }
];

const benchmarkQ8 = [
    {
        pregunta: 1,
        velocidad: [34.73, 34.89, 34.14],
        primerToken: [0.11, 0.12, 0.22]
    },
    {
        pregunta: 2,
        velocidad: [33.92, 33.00, 32.76],
        primerToken: [0.21, 0.41, 0.12]
    },
    {
        pregunta: 3,
        velocidad: [32.43, 32.41, 32.53],
        primerToken: [0.13, 0.13, 0.13]
    },
    {
        pregunta: 4,
        velocidad: [32.26, 31.46, 31.14],
        primerToken: [0.19, 0.16, 0.17]
    },
    {
        pregunta: 5,
        velocidad: [30.96, 30.94, 30.99],
        primerToken: [0.16, 0.15, 0.14]
    }
];

const gpuExperiment = [
    {
        configuracion: "GPU normal",
        velocidad: 53.06
    },
    {
        configuracion: "GPU Offload con la mitad de capas",
        velocidad: 46.46
    }
];

const stories = [
    {
        temperature: 0.2,
        topK: null,
        text: "El paraguas no era solo tela y metal; era el escudo invisible contra la lluvia indiferente de la ciudad. Pero esa tarde, mientras la tormenta se desataba con una furia inesperada, algo se rompió. No fue un crujido, sino una fractura silenciosa que resonó en el silencio repentino. Cuando lo miré, vi cómo el arco se había doblado como una promesa rota, y entendí que, a veces, las cosas más pequeñas y frágiles son las que guardan los recuerdos más grandes y dolorosos."
    },
    {
        temperature: 1,
        topK: null,
        text: "El paraguas no era solo tela y metal; era el escudo invisible que había compartido incontables tormentas conmigo. Había visto mis risas bajo aguaceros feroces, y había sido el único testigo silencioso de mis lágrimas. Pero aquella tarde, mientras la lluvia se tornaba violenta, algo se fracturó en él. No fue un crujido, sino una rendición lenta y definitiva que resonó más profundamente en mi pecho que cualquier trueno. Cuando lo miré, vi cómo su arco se había doblado como una promesa rota, y entendí que a veces, las cosas más frágiles son las que guardan los recuerdos más pesados."
    },
    {
        temperature: 1.6,
        topK: null,
        text: "El paraguas no era solo tela y metal; era el escudo invisible que había compartido incontables tormentas conmigo. Había visto mis risas bajo aguaceros feroces, y había sido el único testigo silencioso de mis lágrimas. Pero aquella tarde, mientras la lluvia se tornaba violenta, algo se fracturó en él. No fue un crujido, sino una rendición lenta y definitiva que resonó más profundamente en mi pecho que cualquier trueno. Cuando lo miré, vi cómo su arco se había doblado como una promesa rota."
    },
    {
        temperature: 1,
        topK: 1,
        text: "El paraguas no era solo tela y metal; era el escudo invisible que había compartido incontables tormentas conmigo. Había visto mis risas bajo aguaceros feroces, y había sido el único testigo silencioso de mis lágrimas. Pero aquella tarde, mientras la lluvia se tornaba violenta, algo se fracturó en él. No fue un crujido, sino una rendición lenta y definitiva que resonó más profundamente en mi pecho que cualquier trueno. Cuando lo miré, vi cómo su arco se había doblado como una promesa rota, y comprendí que a veces, las cosas más frágiles son las que guardan los recuerdos más pesados."
    },
];

const systemPrompt = "Eres un programador de nivel avanzado en lenguajes HTML, CSS y Javascript de una pyme la cual se dedica a la gestion de webs de restaurantes locales. Contesta siempre con codigo a lo que te pida";

// Preguntas del material oficial de la práctica, en el orden del benchmark.
const questions = [
    "Explica en tres frases qué es la fotosíntesis.",
    "Escribe una lista de cinco consejos para estudiar mejor.",
    "Traduce al inglés: «Mañana tenemos examen de Historia a primera hora».",
    "Si un tren sale a las 9:40 y tarda 2 horas y 35 minutos, ¿a qué hora llega? Explica el cálculo.",
    "Escribe un poema de cuatro versos sobre la lluvia."
];

// Resúmenes del registro de clase. Las comprobaciones son independientes.
const documents = [
    {
        question: "¿Cuánto pagan dos adultos y dos niños de 10 años un sábado?",
        answer: "El modelo aplica la tarifa general de 6,40 € a cada adulto, sin descuentos adicionales, y la reducida de 3,90 € a cada niño.",
        detail: ["2 × 6,40 € = 12,80 €", "2 × 3,90 € = 7,80 €", "Total = 20,60 €"],
        article: 3,
        check: "Los menores de 14 años pagan la tarifa reducida. La gratuidad del primer miércoles de mes no se aplica el sábado. Con dos adultos a tarifa general, tanto las tarifas como la suma son correctas."
    },
    {
        question: "¿A qué hora empieza la última sesión de un jueves?",
        answer: "Identifica las sesiones y concluye que la última del jueves es Tormentas solares a las 17:15 h.",
        detail: ["11:30 h · Viaje a Proxima", "13:00 h · El cielo de los íberos", "17:15 h · Tormentas solares", "18:45 h · Noche de Valdemora (solo viernes y sábados)"],
        article: 2,
        check: "En un jueves de apertura, la última sesión empieza a las 17:15 h. El modelo aplica bien la restricción de la sesión de las 18:45 h."
    },
    {
        question: "¿Cuántos turnos de telescopio solar caben en un sábado?",
        answer: "Recupera el horario del sábado, de 12:00 a 14:00 h, y los turnos de tres minutos por persona. Considera que sin saber el número exacto de asistentes no se puede determinar cuántos turnos caben.",
        article: 6,
        error: true,
        check: "El telescopio se instala si el cielo está despejado. El modelo encuentra los dos datos necesarios, pero omite la división. La capacidad máxima con turnos seguidos y sin pausas es independiente de cuántas personas acudan."
    },
    {
        question: "¿Cuándo está adaptado el planetario para personas sordomudas?",
        answer: "Señala que las sesiones de los domingos a las 11:30 h incluyen interpretación en lengua de signos y que la cúpula dispone de bucle magnético para audífonos.",
        article: 7,
        check: "Los dos recursos están documentados. Para las personas sordas, el horario indicado corresponde a la interpretación en lengua de signos. El bucle magnético forma parte del equipamiento de la cúpula."
    }
];

function format(value, decimals = 2) {
    return value.toLocaleString("es-ES", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    });
}

function mean(values) {
    return values.reduce((sum, value) => sum + value, 0) / values.length;
}

// Calculamos con los valores originales. Solo redondeamos al escribir en pantalla.
function statistics(rows, metric) {
    const values = rows.flatMap(row => row[metric]);
    return {
        byQuestion: rows.map(row => mean(row[metric])),
        average: mean(values),
        min: Math.min(...values),
        max: Math.max(...values)
    };
}

const models = [
    { name: "Q4_K_M", color: "mint", rows: benchmarkQ4 },
    { name: "Q8_0", color: "violet", rows: benchmarkQ8 }
];

for (const model of models) {
    model.speed = statistics(model.rows, "velocidad");
    model.latency = statistics(model.rows, "primerToken");
    model.loads = modelLoading.filter(load => load.model === model.name);
}

const [q4, q8] = models;
const runs = models.reduce((total, model) =>
    total + model.rows.reduce((sum, row) => sum + row.velocidad.length, 0), 0);
const speedGain = q4.speed.average - q8.speed.average;
const timeSaved = q8.latency.average - q4.latency.average;
const gpuLoss = gpuExperiment[0].velocidad - gpuExperiment[1].velocidad;
const memoryGap = q8.loads[0].totalMemory - q4.loads[0].totalMemory;
