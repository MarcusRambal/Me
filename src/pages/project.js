
const ICON_BASE_PATH = "../public/icons/";

async function loadProjects() {
    try {
        const response = await fetch('../config/projects.json');
        if (!response.ok) {
            throw new Error('Error al cargar los proyectos');
        }
        const projects = await response.json();
        return projects;
    } catch (error) {
        console.error(error);
        return [];
    }
}


document.addEventListener("DOMContentLoaded", async () => {
  const projectsContainer = document.getElementById("projects-container");
  const projects = await loadProjects();

  projectsContainer.innerHTML = "";


  projects.forEach((project) => {

    const card = document.createElement("details");
    card.classList.add("project-card");

    card.innerHTML = `
      <summary class="project-header">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc" data-i18n = "projectDescription">${project.description}</p>
        <span class="chevron" aria-hidden="true">⌄</span>
      </summary>

      <div class="project-body">
        <div class="project-row">
          <span class="label" data-i18n="projectRole"></span>
          <span class="value" data-i18n="projectRoleValue">${project.role}</span>
          <a href="${project.linkRepository}" target="_blank" rel="noopener noreferrer" class="repo-link">
            <img src="${ICON_BASE_PATH}github.svg" alt="Icono de Github" width="30" height="30">
            <span data-i18n="VerProyecto"></span> 
          </a>
        </div>

        <div class="project-row">
          <span class="label" data-i18n="projectTechnologies">Tecnologías</span>
          <div class="tech-list">${techHTML}</div>
        </div>

        <div class="project-row">
            Ver Repositorio
          </a>
        </div>

        <div class="project-row">
          <span class="label">Tecnologías</span>
          <div class="tech-list">${techHTML}</div>
        </div>

        <div class="project-row">
          <span class="label">Características<br>Principales</span>
          <p class="value">${project.features}</p>
        </div>

        <p class="project-extra">${project.extra}</p>
      </div>
    `;

    projectsContainer.appendChild(card);
  });
});