// Sistema de Recomendación Vocacional ITT - JavaScript

// Base URL para llamadas al backend (configurable desde index.html mediante window.API_BASE)
const API_BASE = (typeof window !== 'undefined' && window.API_BASE !== undefined)
  ? window.API_BASE
  : (location && location.hostname === 'localhost' ? 'http://localhost:3000' : '');

document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeTest();
    loadCareers();
});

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
