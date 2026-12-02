const langTexts = {
  es: { 
    navInicio: "Inicio", 
    navAcercade: "Acerca de",
    navProyectos: "Proyectos",
    navContacto: "Contacto",
    projectsPageTitle: "Proyectos",
    Proyectos: "Proyectos",
    projectDetails: "Ver detalles",
    projectDescription: "Descripción",
    projectRole: "Rol",
    projectTechnologies: "Tecnologías",
    projectFeatures: "Características principales",
    projectExtra: "Información adicional",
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
    Conocimiento: "Amor por el Conocimiento",
    Respeto: "Apertura y respeto en lo social",
    descripcionConocimiento: "Soy una persona a la que le apasiona aprender. Por eso me interesa tanto la tecnología: siempre hay algo nuevo que descubrir y explorar. Mi mayor motivación es tener la oportunidad de crear soluciones que contribuyan al bienestar humano. En ese sentido, mi enfoque del desarrollo de software está orientado a servir a las personas: busco que la tecnología sea una herramienta útil, cercana y valiosa para mejorar su vida.",
    descripcionRespeto: "Me gusta explorar nuevas ideas y mantener una mente abierta, dispuesta a conversar sobre cualquier tema. Procuro respetar a las demás personas y sus perspectivas, y valoro la diversidad de culturas, pensamientos y formas de ser. Cuando hablo de temas polémicos, priorizo la búsqueda de la verdad y el cuidado del sentir de las personas: busco discutir las ideas sin atacar a quien las sostiene.",
    Contacto: "Contacto"
  },
  en: { 
    navInicio: "Home",
    navAcercade: "About",
    navProyectos: "Projects",
    navContacto: "Contact",
    projectsPageTitle: "Projects",
    Proyectos: "Projects",
    projectDetails: "View details",
    projectDescription: "Description",
    projectRole: "Role",
    projectTechnologies: "Technologies",
    projectFeatures: "Key features",
    projectExtra: "Additional information",
    projectsLoadError: "Projects could not be loaded. Please try again later.",
    lastProjectLoadError: "The latest project could not be loaded.",
    technologiesLoadError: "Technologies could not be loaded.",
    technologies: "Technologies",
    titulo: "Hi there, I'm", 
    descripcion: "Marcus Rambal Preston", 
    biografia: "10th-semester Systems Engineering student with a focus on fullstack software development. I specialize in developing desktop and web applications.",
    UltimoProyecto: "Latest project",
    VerProyecto: "View Repository",
    AcercaDeMi: "About me",
    Conocimiento: "Love for Knowledge",
    Respeto: "Openness and respect in social interactions",
    descripcionConocimiento: "I am a person who is passionate about learning. That's why I am so interested in technology: there is always something new to discover and explore. My greatest motivation is to have the opportunity to create solutions that contribute to human well-being. In that sense, my approach to software development is oriented towards serving people: I seek for technology to be a useful, approachable, and valuable tool to improve their lives.",
    descripcionRespeto: "I like to explore new ideas and keep an open mind, willing to discuss any topic. I try to respect others and their perspectives, and I value the diversity of cultures, thoughts, and ways of being. When I talk about controversial topics, I prioritize the search for the truth and the care of people's feelings: I seek to discuss ideas without attacking those who hold them.",
    Contacto: "Contact"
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