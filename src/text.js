const langTexts = {
  es: { 
    navInicio: "Inicio", 
    navAcercade: "Acerca de",
    navProyectos: "Proyectos",
    navContacto: "Contacto",
    projectsPageTitle: "Proyectos",
    Proyectos: "Proyectos",
    CV: "Ver CV",
    projectDetails: "Ver detalles",
    projectDescription: "Descripción",
    projectRole: "Rol",
    projectTechnologies: "Tecnologías",
    projectFeatures: "Características principales",
    projectExtra: "Información adicional",
    projectDemo: "Ver demo",
    projectScreenshots: "Capturas de pantalla",
    projectsLoadError: "No se pudieron cargar los proyectos. Inténtalo de nuevo más tarde.",
    lastProjectLoadError: "No se pudo cargar el último proyecto.",
    technologiesLoadError: "No se pudieron cargar las tecnologías.",
    technologies: "Tecnologías",
    titulo: "Hola, soy", 
    descripcion: "Marcus Rambal Preston", 
    biografia: "Estudiante de 10mo semestre de Ingeniería de Sistemas con énfasis en el Desarrollo de software fullstack. Me especializo en el desarrollo de aplicaciones de escritorio y aplicaciones web.",
    UltimoProyecto: "Último proyecto",
    VerProyecto: "Ver Repositorio",
    AcercaDeMi: "Acerca de mí",
    QueHago: "Qué hago",
    FrontendTitulo: "Desarrollo Web & Desktop",
    BackendTitulo: "Backend & IA",
    descripcionFrontend: "Creación de interfaces accesibles y aplicaciones de escritorio ligeras optimizadas.",
    descripcionBackend: "Diseño de APIs, arquitecturas basadas en eventos/contenedores e integración de modelos de lenguaje y agentes.",
    Conocimiento: "Amor por el Conocimiento",
    Respeto: "Apertura y respeto en lo social",
    Ingenieria: "Software con Propósito y Rigor",
    descripcionConocimiento: "Me apasiona aprender y explorar constantemente nuevas tecnologías. Mi mayor motivación es transformar ese aprendizaje en soluciones útiles, cercanas y valiosas que mejoren la vida de las personas.",
    descripcionRespeto: "Valoro la diversidad de ideas y perspectivas. En el trabajo en equipo priorizo la escucha activa, la comunicación honesta y el debate constructivo centrado en las ideas, cuidando siempre el respeto hacia los demás.",
    descripcionIngenieria: "Me enfoco en diseñar soluciones limpias, eficientes y centradas en las personas. Disfruto tanto liderar la arquitectura de un proyecto como aterrizar los detalles técnicos para que el producto final sea sólido y fácil de usar",
    Contacto: "Contacto",
    contactDescription: "¿Buscas un desarrollador para tu equipo o tienes un proyecto en mente? Escríbeme"
  },
  en: { 
    navInicio: "Home",
    navAcercade: "About",
    navProyectos: "Projects",
    navContacto: "Contact",
    projectsPageTitle: "Projects",
    Proyectos: "Projects",
    CV: "View CV",
    projectDetails: "View details",
    projectDescription: "Description",
    projectRole: "Role",
    projectTechnologies: "Technologies",
    projectFeatures: "Key features",
    projectExtra: "Additional information",
    projectDemo: "View demo",
    projectScreenshots: "Screenshots",
    projectsLoadError: "Projects could not be loaded. Please try again later.",
    lastProjectLoadError: "The latest project could not be loaded.",
    technologiesLoadError: "Technologies could not be loaded.",
    technologies: "Technologies",
    titulo: "Hi there, I'm", 
    descripcion: "Marcus Rambal Preston", 
    biografia: "10th-semester Systems Engineering student with a focus on fullstack software development. I specialize in developing desktop and web applications.",
    UltimoProyecto: "Latest project",
    VerProyecto: "View Repository",
    QueHago: "What I Do",
    descripcionFrontend: "Creating accessible interfaces and lightweight desktop applications.",
    descripcionBackend: "Designing APIs, event/container-based architectures, and integrating language models and agents.",
    FrontendTitulo: "Web & Desktop Development",
    BackendTitulo: "Backend & AI",
    AcercaDeMi: "About me",
    Conocimiento: "Love for Knowledge",
    Respeto: "Openness and respect in social interactions",
    Ingenieria: "Software with Purpose and Rigor",
    descripcionConocimiento: "I am passionate about learning and exploring new technologies constantly. My greatest motivation is to transform that learning into useful, approachable, and valuable solutions that improve people's lives.",
    descripcionRespeto: "I value the diversity of ideas and perspectives. In team settings, I prioritize active listening, honest communication, and constructive debate centered on ideas, always striving to show respect for others.",
    descripcionIngenieria: "I focus on designing clean, efficient, and user-centered solutions. I enjoy both leading the architecture of a project and implementing the technical details to ensure the final product is solid and easy to use.",
    Contacto: "Contact",
    contactDescription: "Looking for a developer for your team or have a project in mind? Reach out to me"

  }
};

window.langTexts = langTexts;

function switchLang(lang) {
  localStorage.setItem('selectedLang', lang);
  document.documentElement.lang = lang; 
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (langTexts[lang][key]) {
       el.textContent = langTexts[lang][key];
    }
  });
  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

let currentLang = localStorage.getItem('selectedLang') || 'es'; 

const btnLang = document.getElementById('lang-toggle');

btnLang.addEventListener('click', () => {
  currentLang = currentLang === 'es' ? 'en' : 'es'; 
  switchLang(currentLang);
  btnLang.textContent = currentLang === 'es' ? 'EN' : 'ES'; 
});

// Al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('selectedLang') || navigator.language.slice(0, 2);
  const initialLang = langTexts[savedLang] ? savedLang : 'en';
  
  currentLang = initialLang;
  switchLang(initialLang);
  btnLang.textContent = initialLang === 'es' ? 'EN' : 'ES';
});