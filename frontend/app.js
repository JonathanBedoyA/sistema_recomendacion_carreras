// Sistema de Recomendación Vocacional ITT - JavaScript

document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeTest();
    loadCareers();
});

// Base URL para llamadas al backend (configurable desde index.html mediante window.API_BASE)
const API_BASE = (window && window.API_BASE) ? window.API_BASE : 'http://localhost:3000';

// Navegación entre secciones
function initializeNavigation() {
    // Obtener todos los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav a');
    
    // Agregar event listeners a cada enlace
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1); // Remover el #
            showPage(targetId);
        });
    });
}

function showPage(pageId) {
    // Ocultar todas las páginas
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Mostrar la página seleccionada
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Actualizar navegación activa
    updateActiveNavigation(pageId);
}

function updateActiveNavigation(activePageId) {
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activePageId}`) {
            link.classList.add('active');
        }
    });
}

// Función para iniciar el test desde el botón principal
function startTest() {
    showPage('test');
}

// Inicializar funcionalidad del test
function initializeTest() {
    // Inicializar cuestionario
    console.log('Inicializando test vocacional...');
    Quiz.init();
}

// Cargar información de carreras del ITT
function loadCareers() {
    // Cargar datos de carreras en la UI
    Careers.loadInitial();
}

// Navegación con scroll suave (alternativo)
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/* ------------------ Modelo de Carreras (ITT) ------------------ */
const Careers = (function () {
    // Puedes agregar más carreras aquí
    const careers = [
    // Nuevas carreras agregadas
    { id: 'arquitectura', name: 'Arquitectura', area: 'ingenieria', keywords: ['diseño','construccion','creatividad'], description: 'Diseño y construcción de espacios arquitectónicos.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/arq-plan-reticular/' } ], estudios: 'Diseño arquitectónico, construcción, urbanismo, dibujo técnico, sustentabilidad, materiales y estructuras.', perfil: 'Creativo, visual, capacidad de análisis espacial.', campo_laboral: 'Despachos de arquitectura, construcción, obra pública, diseño urbano, inmobiliarias, supervisión de obra.' },
    { id: 'administracion', name: 'Lic. en Administración', area: 'administracion', keywords: ['administracion','gestion','negocios'], description: 'Gestión y administración de organizaciones.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/la-plan-reticular/' } ], estudios: 'Gestión de negocios, recursos humanos, finanzas, mercadotecnia y planeación estratégica.', perfil: 'Liderazgo, comunicación, toma de decisiones.', campo_laboral: 'Empresas privadas y públicas, emprendimiento, consultorías, dirección administrativa.' },
    { id: 'contaduria', name: 'Contador Público', area: 'administracion', keywords: ['finanzas','contabilidad','negocios'], description: 'Gestión contable y financiera de empresas.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/cp-plan-reticular-2/' } ], estudios: 'Finanzas, impuestos, auditoría, contabilidad, costos y leyes fiscales.', perfil: 'Analítico, ordenado, responsable.', campo_laboral: 'Auditorías, SAT, bancos, empresas, administrador o contador independiente.' },
    { id: 'ambiental', name: 'Ing. Ambiental', area: 'ingenieria', keywords: ['medio ambiente','energia','sustentabilidad'], description: 'Soluciones para el cuidado del medio ambiente.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/ial-plan-reticular/' } ], estudios: 'Gestión ambiental, tratamiento de aguas, contaminación, impacto ambiental, energías limpias.', perfil: 'Interés por el medio ambiente y soluciones sustentables.', campo_laboral: 'SEMARNAT, CONAGUA, industrias, consultoría ambiental.' },
    { id: 'biomedica', name: 'Ing. Biomédica', area: 'ingenieria', keywords: ['salud','tecnologia','biomedica'], description: 'Tecnología aplicada a la salud.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/ib-plan-reticular/' } ], estudios: 'Equipos médicos, electrónica aplicada al cuerpo humano, prótesis, mantenimiento hospitalario.', perfil: 'Interesado en medicina y tecnología.', campo_laboral: 'Hospitales, clínicas, laboratorios, investigación, empresas de tecnología médica.' },
    { id: 'civil', name: 'Ing. Civil', area: 'ingenieria', keywords: ['construccion','infraestructura','diseño'], description: 'Diseño y construcción de obras civiles.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/civil-plan-reticular/' } ], estudios: 'Construcción, estructuras, carreteras, puentes, hidráulica, cimentaciones.', perfil: 'Interés por obras, matemáticas y gestión de proyectos.', campo_laboral: 'Constructoras, gobierno, obra civil, diseño estructural, supervisión.' },
    { id: 'disenoindustrial', name: 'Ing. en Diseño Industrial', area: 'ingenieria', keywords: ['diseño','innovacion','productos'], description: 'Diseño y desarrollo de productos industriales.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/idi-plan-reticular/' } ], estudios: 'Diseño de productos, ergonomía, manufactura, prototipado, modelado CAD/CAM.', perfil: 'Creativo y orientado al diseño y producción.', campo_laboral: 'Industria manufacturera, diseño de productos, automotriz, mobiliario.' },
    { id: 'electronica', name: 'Ing. Electrónica', area: 'ingenieria', keywords: ['electronica','circuitos','tecnologia'], description: 'Desarrollo de sistemas electrónicos.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/ie-plan-reticular/' } ], estudios: 'Circuitos, control, automatización, microcontroladores, telecomunicaciones, IoT.', perfil: 'Interés por hardware y sistemas.', campo_laboral: 'Industria electrónica, telecomunicaciones, automatización industrial.' },
    
    { id: 'logistica', name: 'Ing. en Logística', area: 'ingenieria', keywords: ['logistica','procesos','suministro'], description: 'Gestión de cadenas de suministro y logística.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/ilog-plan-reticular/' } ], estudios: 'Transporte, cadena de suministro, compras, aduanas, inventarios.', perfil: 'Planificador y analítico.', campo_laboral: 'Empresas de transporte, aduanas, frontera, comercio internacional.' },
    { id: 'nanotecnologia', name: 'Ing. en Nanotecnología', area: 'ingenieria', keywords: ['nanotecnologia','innovacion','ciencia'], description: 'Aplicación de la nanotecnología en la industria.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/in-plan-reticular/' } ], estudios: 'Materiales, electrónica nano, química avanzada, laboratorio y desarrollo científico.', perfil: 'Científico e innovador.', campo_laboral: 'Medicina, energía, industria química, laboratorios de investigación.' },
    { id: 'quimica', name: 'Ing. Química', area: 'ingenieria', keywords: ['quimica','procesos','industria'], description: 'Procesos químicos industriales.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/iq-plan-reticular/' } ], estudios: 'Procesos químicos, plantas industriales, energía, petroquímica, seguridad industrial.', perfil: 'Analítico y práctica de laboratorio.', campo_laboral: 'PEMEX, industrias plásticas, alimentos, farmacéutica, agua y gas.' },
    { id: 'aeronautica', name: 'Ing. Aeronáutica', area: 'ingenieria', keywords: ['aeronautica','mecanica','tecnologia'], description: 'Diseño y mantenimiento de aeronaves.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/ai-plan-reticular/' } ], estudios: 'Diseño de aeronaves, aerodinámica, motores, materiales aeroespaciales.', perfil: 'Pasión por aviación y tecnología.', campo_laboral: 'Aerolíneas, mantenimiento aeronáutico, industria aeroespacial (ej: empresas en Mexicali).' },
    { id: 'bioquimica', name: 'Ing. Bioquímica', area: 'ingenieria', keywords: ['bioquimica','ciencia','laboratorio'], description: 'Procesos bioquímicos y biotecnológicos.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/ibq-plan-reticular/' } ], estudios: 'Bioprocesos, biotecnología, alimentos, farmacéutica y microbiología.', perfil: 'Interés por química y biología aplicada.', campo_laboral: 'Industrias alimentarias, laboratorio, bebidas, biocombustibles, cosméticos.' },
    { id: 'electromecanica', name: 'Ing. Electromecánica', area: 'ingenieria', keywords: ['electromecanica','mecanica','electronica'], description: 'Integración de sistemas eléctricos y mecánicos.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/iem-plan-reticular/' } ], estudios: 'Mecánica + electricidad + control industrial.', perfil: 'Práctico y orientado a máquinas.', campo_laboral: 'Industria automotriz, mantenimiento industrial, manufactura.' },
    { id: 'informatica', name: 'Ing. Informática', area: 'sistemas', keywords: ['informatica','software','programacion'], description: 'Desarrollo y gestión de sistemas informáticos.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/li-plan-reticular/' } ], estudios: 'Programación, bases de datos, redes, diseño web, desarrollo de software.', perfil: 'Creativo y lógico.', campo_laboral: 'Empresas tech, desarrollo web, sistemas informáticos y soporte técnico.' },
    { id: 'tic', name: 'Ing. en Tecnologías de la Información y Comunicaciones', area: 'sistemas', keywords: ['tic','comunicaciones','redes'], description: 'Gestión de tecnologías de la información y comunicaciones.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/tics-plan-reticular/' } ], estudios: 'Redes, telecomunicaciones, infraestructura TI, servicios en la nube.', perfil: 'Orientado a redes e infraestructura.', campo_laboral: 'Ciberseguridad, telecomunicaciones, servidores, soporte IT.' },
    { id: 'ciberseguridad', name: 'Ing. en Ciberseguridad', area: 'sistemas', keywords: ['ciberseguridad','seguridad','informatica'], description: 'Protección de sistemas y datos informáticos.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/wp-content/uploads/2024/08/Reticula-ICBS-2024-249-P.pdf' } ], estudios: 'Seguridad informática, hacking ético, criptografía, redes seguras.', perfil: 'Analítico y estratégico.', campo_laboral: 'Auditoría de seguridad, protección de datos, SOC, empresas privadas y gobierno.' },
    { id: 'ia', name: 'Ing. en Inteligencia Artificial', area: 'sistemas', keywords: ['ia','inteligencia artificial','programacion'], description: 'Desarrollo de soluciones de inteligencia artificial.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/wp-content/uploads/2024/08/Reticula-IIART-2024-248-P.pdf' } ], estudios: 'Machine learning, big data, robótica, IA generativa, visión artificial.', perfil: 'Innovador, matemático y creativo.', campo_laboral: 'Empresas tecnológicas, automatización, análisis de datos, investigación.' },
    
    { id: 'mecanica', name: 'Ing. Mecánica', area: 'ingenieria', keywords: ['mecanica','diseño','industria'], description: 'Diseño y mantenimiento de sistemas mecánicos.', links: [ { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/im-plan-reticular/' } ], estudios: 'Máquinas, termodinámica, diseño mecánico, manufactura, motores.', perfil: 'Creativo y práctico.', campo_laboral: 'Industria automotriz, metalmecánica, maquinaria y energía.' },
        {
            id: 'sistemas',
            name: 'Ingeniería en Sistemas Computacionales',
            area: 'sistemas',
            keywords: ['programacion', 'algoritmos', 'software', 'computacion'],
            description: 'Forma profesionales capaces de diseñar, desarrollar e implementar sistemas computacionales.',
            links: [
                { label: 'Plan de estudios', url: 'https://www.tijuana.tecnm.mx/isc/plan.pdf' },
                { label: 'Calendario escolar', url: 'https://www.tijuana.tecnm.mx/calendario' },
                { label: 'Sitio oficial', url: 'https://www.tijuana.tecnm.mx/isc/' },
                { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/isc/kardex.pdf' },
                { label: 'Kardex (reticular)', url: 'https://www.tijuana.tecnm.mx/isc-plan-reticular/' }
            ],
            estudios: 'Software, programación avanzada, bases de datos, redes, IA, apps web y móviles.',
            perfil: 'Lógico y creativo.',
            campo_laboral: 'Desarrollo de software, apps, videojuegos, sistemas empresariales.'
        },
        {
            id: 'industrial',
            name: 'Ingeniería Industrial',
            area: 'ingenieria',
            keywords: ['procesos', 'optimización', 'productividad', 'logistica'],
            description: 'Optimización de procesos productivos y sistemas organizacionales.',
            links: [
                { label: 'Plan de estudios', url: 'https://www.tijuana.tecnm.mx/ii/plan.pdf' },
                { label: 'Calendario escolar', url: 'https://www.tijuana.tecnm.mx/calendario' },
                { label: 'Sitio oficial', url: 'https://www.tijuana.tecnm.mx/ii/' },
                { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/ii/kardex.pdf' }
            ],
            estudios: 'Optimización de procesos, calidad, logística, eficiencia en producción.',
            perfil: 'Liderazgo y organización.',
            campo_laboral: 'Maquiladoras, plantas de producción, automotriz, manufactura.'
        },
        {
            id: 'gestion',
            name: 'Ingeniería en Gestión Empresarial',
            area: 'administracion',
            keywords: ['administracion', 'negocios', 'gestion', 'economia'],
            description: 'Administración y gestión de empresas con enfoque tecnológico.',
            links: [
                { label: 'Plan de estudios', url: 'https://www.tijuana.tecnm.mx/ige/plan.pdf' },
                { label: 'Calendario escolar', url: 'https://www.tijuana.tecnm.mx/calendario' },
                { label: 'Sitio oficial', url: 'https://www.tijuana.tecnm.mx/ige/' },
                { label: 'Kardex', url: 'https://www.tijuana.tecnm.mx/ige/kardex.pdf' },
                { label: 'Kardex (gg)', url: 'https://www.tijuana.tecnm.mx/gg-plan-reticular/' }
            ],
            estudios: 'Procesos de negocio, administración, calidad, mejora continua y liderazgo.',
            perfil: 'Líder, solución de problemas, organización.',
            campo_laboral: 'Recursos humanos, logística, dirección de empresas, consultoría.'
        }
    ];

    function getAll() { return careers; }
    function getById(id) { return careers.find(c => c.id === id); }
    function loadInitial() {
        const grid = document.getElementById('careersGrid');
        if (!grid) return;
        grid.innerHTML = '';
        careers.forEach(career => {
            const card = document.createElement('div');
            card.className = 'career-card';
            card.dataset.area = career.area;
            card.innerHTML = `
                <h3>${career.name}</h3>
                <p>${career.description}</p>
                <span class="career-area">${career.area.charAt(0).toUpperCase() + career.area.slice(1)}</span>
                <button class="btn-primary" onclick="showCareerModal('${career.id}')">Ver detalles</button>
                <button class="btn-secondary" onclick="showKardexLink('${career.id}')">Kardex</button>
            `;
            grid.appendChild(card);
        });
    }
    return { loadInitial, getAll, getById };
})();

// Abrir el link del kardex directamente al hacer clic en el área
function showKardexLink(careerId) {
    const career = Careers.getById(careerId);
    if (!career) return;
    let url = '';
    const kardex = (career.links || []).find(l => l.label.toLowerCase().includes('kardex'));
    // Prefer explicit kardex link from the career metadata. Fallback to legacy hardcoded Sistemas reticula.
    if (kardex) {
        url = kardex.url;
    } else if (career.id === 'sistemas') {
        url = 'https://www.tijuana.tecnm.mx/wp-content/uploads/2021/05/RETICULA-ING-EN-SISTEMAS-2021.pdf';
    }
    if (url) {
        window.open(url, '_blank');
    } else {
        alert('No hay kardex disponible para esta carrera.');
    }
}

// Modal de detalles de carrera
    function showCareerModal(careerId) {
    const career = Careers.getById(careerId);
    const modal = document.getElementById('careerModal');
    const details = document.getElementById('careerDetails');
    if (!career || !modal || !details) return;
    // Build HTML with available fields: description, estudios, perfil, campo_laboral, links
    const estudiosHtml = career.estudios ? `<h4>Qué estudias</h4><p>${career.estudios}</p>` : '';
    const perfilHtml = career.perfil ? `<h4>Perfil</h4><p>${career.perfil}</p>` : '';
    const campoHtml = career.campo_laboral ? `<h4>Campo laboral</h4><p>${career.campo_laboral}</p>` : '';
    const linksHtml = (career.links && career.links.length) ? `<h4>Enlaces</h4><ul>${career.links.map(l => `<li><a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a></li>`).join('')}</ul>` : '';
    details.innerHTML = `
        <h2>${career.name}</h2>
        <p>${career.description || ''}</p>
        ${estudiosHtml}
        ${perfilHtml}
        ${campoHtml}
        ${linksHtml}
    `;
    // Use flex so the CSS centering works (modal is styled as a flex container)
    modal.style.display = 'flex';
}

// Global wrappers para los botones inline en HTML
function nextQuestion() { Quiz.nextQuestion(); }
function previousQuestion() { Quiz.previousQuestion(); }
function restartTest() { Quiz.init(); showPage('test'); }

// Mostrar/ocultar overlay de carga
function showLoading() {
    const o = document.getElementById('loadingOverlay');
    if (o) o.style.display = 'flex';
}
function hideLoading() {
    const o = document.getElementById('loadingOverlay');
    if (o) o.style.display = 'none';
}

// Filtrado simple para la lista de carreras
function filterCareers() {
    const q = document.getElementById('careerSearch').value.toLowerCase();
    const area = document.getElementById('areaFilter').value;
    const cards = document.querySelectorAll('#careersGrid .career-card');
    cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const desc = (card.querySelector('p') && card.querySelector('p').textContent.toLowerCase()) || '';
        const matchesQuery = q === '' || title.includes(q) || desc.includes(q);
        const matchesArea = !area || card.dataset.area === area;
        card.style.display = (matchesQuery && matchesArea) ? '' : 'none';
    });
}

// Cerrar modal de carrera
function closeCareerModal() {
    const m = document.getElementById('careerModal');
    if (m) m.style.display = 'none';
}

/* ------------------ Export / Utilidades ------------------ */
function downloadResults() {
    const data = window._lastResults;
    if (!data) {
        alert('No hay resultados para descargar. Realiza el test primero.');
        return;
    }

    // Preparar texto legible para bloc de notas
    const scored = Array.isArray(data.scored) ? data.scored : [];
    // Cada item en scored tiene la forma { carrera: { id,name,keywords,description }, score }
    const scoresByKey = data.scores || {};

    const sorted = scored.slice().sort((a, b) => b.score - a.score);
    const top = sorted[0];

    const lines = [];
    lines.push('Resultados del Test Vocacional - Instituto Tecnológico de Tijuana');
    lines.push('Fecha: ' + new Date().toLocaleString());
    lines.push('');

    if (top && top.carrera) {
        lines.push('Carrera recomendada: ' + top.carrera.name);
        lines.push('Puntuación: ' + top.score + ' pts');
        lines.push('Descripción: ' + (top.carrera.description || 'No disponible'));
        lines.push('');
        lines.push('Razones y contribuciones por palabra clave:');
        const kws = Array.isArray(top.carrera.keywords) ? top.carrera.keywords : [];
        if (kws.length === 0) {
            lines.push('- No hay keywords asociadas a esta carrera.');
        } else {
            kws
                .map(k => ({ k, v: Number(scoresByKey[k] || 0) }))
                .sort((a, b) => b.v - a.v)
                .forEach(item => {
                    lines.push(`- ${item.k}: ${item.v} pts`);
                });
        }
    } else {
        lines.push('No se pudo determinar una carrera recomendada.');
    }

    lines.push('');
    lines.push('Otras afinidades (ordenadas por puntuación):');
    if (sorted.length === 0) {
        lines.push('- No hay otras afinidades.');
    } else {
        sorted.slice(0, 10).forEach((s, idx) => {
            const name = s.carrera && s.carrera.name ? s.carrera.name : 'Sin nombre';
            const kws = (s.carrera && s.carrera.keywords) ? s.carrera.keywords.join(', ') : '';
            lines.push(`${idx + 1}. ${name} - ${s.score} pts${kws ? ' (keywords: ' + kws + ')' : ''}`);
        });
    }

    lines.push('');
    lines.push('Puntajes por área/keyword:');
    Object.keys(scoresByKey).sort().forEach(k => {
        lines.push(`- ${k}: ${scoresByKey[k]} pts`);
    });

    lines.push('');
    // No incluir respuestas crudas por privacidad. Mostrar solo un resumen.
    const answersCount = data.answers ? Object.keys(data.answers).length : 0;
    lines.push('Respuestas: (omitidas por privacidad)');
    lines.push(`Número de preguntas respondidas: ${answersCount}`);

    const content = lines.join('\r\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resultados_test_vocacional.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

/* ------------------ Puntos de extensión para IA / LLM ------------------ */
// Si en el futuro quieres integrar un LLM (por ejemplo OpenAI), usa un servidor proxy seguro
// que acepte las respuestas del cuestionario, llame al LLM y devuelva una recomendación.
// No pongas la API key en el frontend.

async function sendToLLMForExplanation(scored) {
    // Ejemplo (requiere endpoint backend): POST /api/llm/recommend
    // payload: { scored }
    // backend: llama a OpenAI / LLM con la API key y devuelve texto explicativo
    try {
        const res = await fetch(`${API_BASE}/api/llm/recommend`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ scored })
        });
        if (!res.ok) throw new Error('Error en LLM');
        const json = await res.json();
        return json;
    } catch (err) {
        console.error('LLM error', err);
        return null;
    }
}

const Quiz = (function () {
    // Preguntas dirigidas a estudiantes de preparatoria / primer semestre
    const questions = [
        { id: 1, text: 'Estoy dispuesto/a a estudiar una carrera que dure 4 años o más.', key: 'duracion' },
        { id: 2, text: 'Quiero que lo que aprenda en la carrera lo pueda aplicar en mi vida diaria o trabajo.', key: 'practico' },
        { id: 3, text: 'Elijo la carrera por mí y no solo para complacer a mis padres.', key: 'autonomia' },
        { id: 4, text: 'Me interesa estudiar en la universidad y seguir una carrera profesional.', key: 'educacion' },
        { id: 5, text: 'Siento interés real por la carrera que estoy pensando elegir.', key: 'interes' },
        { id: 6, text: 'Prefiero carreras con materias prácticas, talleres o laboratorios.', key: 'laboratorio' },
        { id: 7, text: 'Me atrae trabajar con computadores y programar soluciones.', key: 'programacion' },
        { id: 8, text: 'Me gustaría diseñar productos, espacios o soluciones creativas.', key: 'diseño' },
        { id: 9, text: 'Prefiero trabajos que impliquen gestionar empresas o proyectos.', key: 'administracion' },
        { id: 10, text: 'Me interesa la salud y trabajar en equipos que cuidan a personas.', key: 'salud' },
        { id: 11, text: 'Me motiva crear o dirigir mi propio negocio en el futuro.', key: 'emprendimiento' },
        { id: 12, text: 'Prefiero ambientes de trabajo al aire libre o en obra (construcción, campo).', key: 'construccion' },
        { id: 13, text: 'Me gusta analizar datos y tomar decisiones basadas en números.', key: 'analisis' },
        { id: 14, text: 'Me atrae la electrónica, los circuitos y la robótica.', key: 'electronica' },
        { id: 15, text: 'Me interesa el diseño y desarrollo de software y aplicaciones web.', key: 'web' },
        { id: 16, text: 'Valoro la estabilidad y buenas oportunidades de empleo en la carrera elegida.', key: 'productividad' },
        { id: 17, text: 'Quiero una carrera con enfoque en energía, medio ambiente o sustentabilidad.', key: 'energia' },
        { id: 18, text: 'Me interesa la seguridad informática y proteger sistemas y datos.', key: 'ciberseguridad' },
        { id: 19, text: 'Me gustaría trabajar en logística, transporte o cadenas de suministro.', key: 'logistica' },
        { id: 20, text: 'Me atrae la investigación científica y trabajar en laboratorios.', key: 'investigacion' },
        { id: 21, text: 'Disfruto actividades creativas como arte, diseño gráfico o multimedia.', key: 'arte' },
        { id: 22, text: 'Me interesa la contabilidad, finanzas y llevar registros empresariales.', key: 'finanzas' },
        { id: 23, text: 'Quiero oportunidades para trabajar o estudiar en el extranjero.', key: 'internacional' },
        { id: 24, text: 'Me siento cómodo/a trabajando en equipo y liderando grupos pequeños.', key: 'liderazgo' }
    ];

    // Preguntas adicionales: preparación para matemáticas, duración de materias y estilo de aprendizaje
    const extraQuestions = [
        { id: 25, text: 'Me siento preparado/a para materias que incluyan mucha matemática (álgebra, cálculo).', key: 'matematicas' },
        { id: 26, text: 'Estoy dispuesto/a a tomar materias con sesiones de 2 horas seguidas.', key: 'clases2h' },
        { id: 27, text: 'Estoy dispuesto/a a tomar materias con sesiones de 4 horas seguidas (laboratorios largos o prácticas).', key: 'clases4h' },
        { id: 28, text: 'Me siento cómodo/a aprendiendo por mi cuenta y dedicando tiempo fuera del aula (estudio independiente).', key: 'autodidacta' },
        { id: 29, text: 'Prefiero materias y carreras que sean más teóricas (conceptos, pruebas y demostraciones).', key: 'teoria' },
        { id: 30, text: 'Prefiero materias y carreras más prácticas (talleres, proyectos y prácticas en laboratorio).', key: 'practica' },
        { id: 31, text: 'Puedo dedicar varias horas diarias al estudio cuando sea necesario.', key: 'horasestudio' }
    ];

    // Preguntas adicionales sobre entorno de trabajo y preferencias físicas
    const environmentQuestions = [
        { id: 32, text: 'Estoy preparado/a para trabajar muchas horas al aire libre bajo el sol (por ejemplo en construcción o obra).', key: 'exterior' },
        { id: 33, text: 'Prefiero o estoy preparado/a para pasar la mayor parte del día frente a la computadora.', key: 'computadora' },
        { id: 34, text: 'Estoy dispuesto/a a realizar visitas de campo y trabajo fuera de la oficina (sitios de obra, laboratorios externos).', key: 'visitas' },
        { id: 35, text: 'Me siento cómodo/a con tareas que requieren esfuerzo físico moderado (trabajo de campo, desplazamientos).', key: 'fisico' },
        { id: 36, text: 'Estoy dispuesto/a a viajar con frecuencia por trabajo o prácticas profesionales.', key: 'viajar' }
    ];

    // Combinar ambas listas para presentar al usuario
    const allQuestions = questions.concat(extraQuestions).concat(environmentQuestions);
    // Reemplazar questions por allQuestions para que el resto del módulo use el nuevo conjunto
    // (se asigna más abajo en el closure mediante clausura, por lo que reasignamos)
    // Nota: las funciones internas usan la variable `questions` definida arriba; reasignamos vía este alcance.
    // Para mantener compatibilidad simple, reasignamos la referencia.
    // eslint-disable-next-line no-shadow
    questions.length = 0;
    allQuestions.forEach(q => questions.push(q));

    let answers = {}; // { questionId: score }
    let current = 0;

    function init() {
        current = 0;
        answers = {};
        renderQuestion(current);
        updateNavigationButtons();
        showPage('test');
    }

    function renderQuestion(index) {
        const q = questions[index];
        const title = document.getElementById('questionTitle');
        const options = document.getElementById('questionOptions');
        const progressText = document.getElementById('progressText');
        const progressFill = document.getElementById('progressFill');
        if (!q || !title || !options) return;
        title.textContent = q.text;
        options.innerHTML = `
            <label class="option"><input type="radio" name="q${q.id}" value="2"> Totalmente de acuerdo</label>
            <label class="option"><input type="radio" name="q${q.id}" value="1"> De acuerdo</label>
            <label class="option"><input type="radio" name="q${q.id}" value="0"> Neutral</label>
            <label class="option"><input type="radio" name="q${q.id}" value="-1"> En desacuerdo</label>
            <label class="option"><input type="radio" name="q${q.id}" value="-2"> No aplica</label>
        `;
        // restaurar selección si existe
        if (answers[q.id] !== undefined) {
            const radios = options.querySelectorAll(`input[name=q${q.id}]`);
            radios.forEach(r => { if (Number(r.value) === answers[q.id]) r.checked = true; });
        }
        // Habilitar/deshabilitar el botón 'Siguiente' según selección
        const nextBtn = document.getElementById('nextBtn');
        if (nextBtn) {
            nextBtn.disabled = true;
            const radios = options.querySelectorAll(`input[name=q${q.id}]`);
            radios.forEach(radio => {
                radio.addEventListener('change', () => {
                    nextBtn.disabled = false;
                });
            });
            // Si ya hay respuesta, habilitar
            if (answers[q.id] !== undefined) {
                nextBtn.disabled = false;
            }
        }
        // actualizar progreso
        if (progressText) progressText.textContent = `Pregunta ${index + 1} de ${questions.length}`;
        if (progressFill) progressFill.style.width = `${((index + 1) / questions.length) * 100}%`;
        // Botón anterior
        const prevBtn = document.getElementById('prevBtn');
        if (prevBtn) prevBtn.disabled = (current === 0);
    }

    function updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        if (prevBtn) prevBtn.disabled = (current === 0);
        if (nextBtn) nextBtn.style.display = 'inline-block';
    }

    function nextQuestion() {
        // Guardar respuesta
        const q = questions[current];
        const options = document.getElementById('questionOptions');
        if (!q || !options) return;
        const selected = options.querySelector('input[type=radio]:checked');
        if (!selected) return; // No permitir avanzar sin respuesta
        answers[q.id] = Number(selected.value);
        if (current < questions.length - 1) {
            current++;
            renderQuestion(current);
            updateNavigationButtons();
        } else {
            // Mostrar resultados
            showResults();
        }
    }

    function previousQuestion() {
        if (current > 0) {
            current--;
            renderQuestion(current);
            updateNavigationButtons();
        }
    }

    function showResults() {
        // Sumar puntos por key
        const scores = {};
        questions.forEach(q => {
            if (answers[q.id] !== undefined) {
                scores[q.key] = (scores[q.key] || 0) + answers[q.id];
            }
        });
        // Buscar carrera más afín por keywords
        const carreras = Careers.getAll();
        let best = null;
        let bestScore = -1;
        let scored = [];
        carreras.forEach(c => {
            let score = 0;
            c.keywords.forEach(k => {
                score += (scores[k] || 0);
            });
            scored.push({ carrera: c, score });
            if (score > bestScore) {
                bestScore = score;
                best = c;
            }
        });
        // Guardar resultados globales
        window._lastResults = { answers, scores, scored };
        // Renderizar resultados
        renderResults(best, scored);
        showPage('resultados');
    }

    function renderResults(best, scored) {
        const summary = document.getElementById('resultsSummary');
        const recs = document.getElementById('recommendedCareers');
        if (summary) {
            summary.innerHTML = best ? `<h2>Tu carrera recomendada es:</h2><h3>${best.name}</h3><p>${best.description}</p>` : '<p>No se pudo determinar una carrera recomendada.</p>';
            // Añadir explicación de por qué se recomendó esta carrera
            if (best) {
                const scores = (window._lastResults && window._lastResults.scores) ? window._lastResults.scores : {};
                const kws = Array.isArray(best.keywords) ? best.keywords : [];
                const contributions = kws.map(k => ({ k, v: Number(scores[k] || 0) })).sort((a, b) => b.v - a.v);
                let explanationHtml = '<div class="llm-explanation">';
                explanationHtml += `<h4>¿Por qué te recomendamos ${best.name}?</h4>`;
                // breve párrafo personalizado
                const topContrib = contributions.slice(0, 3).map(c => c.k).filter(Boolean);
                if (topContrib.length) {
                    explanationHtml += `<p>Basado en tus respuestas, se detectó afinidad en áreas como <strong>${topContrib.join(', ')}</strong>, las cuales son relevantes para esta carrera.</p>`;
                } else {
                    explanationHtml += `<p>Basado en tus respuestas, esta carrera es una buena opción por su combinación de materias y salidas profesionales.</p>`;
                }
                // lista de contribuciones por keyword
                if (contributions.length) {
                    explanationHtml += '<p>Contribuciones por palabra clave:</p><ul>';
                    contributions.forEach(c => {
                        explanationHtml += `<li>${c.k}: ${c.v} pts</li>`;
                    });
                    explanationHtml += '</ul>';
                }
                // Siguientes pasos sugeridos
                explanationHtml += '<p>Siguientes pasos recomendados:</p><ul>';
                explanationHtml += '<li>Revisa el plan de estudios y materias claves de la carrera.</li>';
                explanationHtml += '<li>Habla con estudiantes o profesores para conocer experiencias reales.</li>';
                explanationHtml += '<li>Realiza un curso introductorio o prueba práctica (p. ej., programación básica o dibujo técnico) según la carrera.</li>';
                explanationHtml += '</ul>';
                explanationHtml += '</div>';
                summary.innerHTML += explanationHtml;
            }
        }
        if (recs) {
            // Ordenar y marcar la mejor recomendación visualmente
            const ordered = scored.slice().sort((a, b) => b.score - a.score);
            recs.innerHTML = '<h4>Otras afinidades:</h4>' + ordered
                .map((s, idx) => {
                    const isTop = best && s.carrera && best.id === s.carrera.id;
                    return `<div class="career-card ${isTop ? 'top-recommendation' : ''}"><strong>${s.carrera.name}</strong>: ${s.score} pts</div>`;
                })
                .join('');
        }
    }

    return { init, nextQuestion, previousQuestion };
})();
