const ICON_BASE_PATH = "../../public/icon/";
const TECH_ICON_BASE_PATH = "../../public/icon/tech/";

let projects = [];
let loadError = false;

async function loadProjects() {
  const response = await fetch("../config/projects.json");
  if (!response.ok) {
    throw new Error(`Error loading projects: ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("The projects configuration must be an array.");
  }
  return data;
}

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function addProjectDetail(container, label, value) {
  const row = document.createElement("div");
  row.className = "project-detail";
  row.append(
    createTextElement("h4", "project-detail-label", label),
    createTextElement("p", "project-detail-value", value)
  );
  container.append(row);
}

function getTechnologyIconPath(technology) {
  const filename = technology.toLowerCase().replace(/[^a-z0-9]/g, "");
  const iconFilename = filename === "nestjs" ? "nest-js" : filename;
  return `${TECH_ICON_BASE_PATH}${iconFilename}.svg`;
}

function renderProjects() {
  const container = document.getElementById("projects-container");
  const lang = document.documentElement.lang === "es" ? "es" : "en";
  const text = window.langTexts[lang];
  const expandedProjects = new Set(
    [...container.querySelectorAll(".project-card details[open]")].map((details) =>
      details.closest(".project-card").dataset.projectId
    )
  );

  container.replaceChildren();

  if (loadError) {
    container.append(createTextElement("p", "projects-message", text.projectsLoadError));
    return;
  }

  projects.forEach((project) => {
    const localized = project[lang];
    const card = document.createElement("article");
    card.className = "project-card";
    card.dataset.projectId = project.id;

    const preview = document.createElement("div");
    preview.className = "project-preview";
    preview.append(
      createTextElement("h3", "project-title", project.title),
      createTextElement("p", "project-desc", localized.description)
    );

    const repositoryLink = document.createElement("a");
    repositoryLink.className = "repo-link";
    repositoryLink.href = project.linkRepository;
    repositoryLink.target = "_blank";
    repositoryLink.rel = "noopener noreferrer";

    const githubIcon = document.createElement("img");
    githubIcon.src = `${ICON_BASE_PATH}github.svg`;
    githubIcon.alt = "";
    githubIcon.width = 20;
    githubIcon.height = 20;
    repositoryLink.append(githubIcon, document.createTextNode(text.VerProyecto));
    const actions = document.createElement("div");
    actions.className = "project-actions";
    actions.append(repositoryLink);

    if (typeof project.demo === "string" && project.demo.trim()) {
      const demoLink = document.createElement("a");
      demoLink.className = "demo-link";
      demoLink.href = project.demo;
      demoLink.target = "_blank";
      demoLink.rel = "noopener noreferrer";
      demoLink.textContent = text.projectDemo;
      actions.append(demoLink);
    }
    preview.append(actions);

    const details = document.createElement("details");
    details.className = "project-details";
    details.open = expandedProjects.has(String(project.id));
    details.append(createTextElement("summary", "project-details-toggle", text.projectDetails));

    const content = document.createElement("div");
    content.className = "project-details-content";
    addProjectDetail(content, text.projectDescription, localized.description);
    addProjectDetail(content, text.projectRole, localized.role);

    const technologies = document.createElement("section");
    technologies.className = "project-detail";
    technologies.append(createTextElement("h4", "project-detail-label", text.projectTechnologies));
    const technologyList = document.createElement("ul");
    technologyList.className = "tech-list";
    localized.technologies.forEach((technology) => {
      const item = createTextElement("li", "tech-tag", "");
      const icon = document.createElement("img");
      icon.src = getTechnologyIconPath(technology);
      icon.alt = "";
      icon.width = 20;
      icon.height = 20;
      icon.onerror = () => {
        console.warn(`Technology icon not found: ${icon.src}`);
        icon.remove();
      };
      item.append(icon, document.createTextNode(technology));
      technologyList.append(item);
    });
    technologies.append(technologyList);
    content.append(technologies);

    addProjectDetail(content, text.projectFeatures, localized.features);
    addProjectDetail(content, text.projectExtra, localized.extra);

    const screenshots = Array.isArray(project.screenshots)
      ? project.screenshots.filter((screenshot) => typeof screenshot === "string" && screenshot.trim())
      : [];
    if (screenshots.length > 0) {
      const gallery = document.createElement("details");
      gallery.className = "project-screenshots";
      gallery.append(
        createTextElement("summary", "project-screenshots-toggle", `${text.projectScreenshots} (${screenshots.length})`)
      );

      const galleryList = document.createElement("div");
      galleryList.className = "project-screenshots-list";
      screenshots.forEach((screenshot, index) => {
        const imageLink = document.createElement("a");
        imageLink.href = screenshot;
        imageLink.target = "_blank";
        imageLink.rel = "noopener noreferrer";
        imageLink.setAttribute("aria-label", `${project.title} - ${text.projectScreenshots} ${index + 1}`);

        const image = document.createElement("img");
        image.src = screenshot;
        image.alt = `${project.title} - ${text.projectScreenshots} ${index + 1}`;
        image.loading = "lazy";
        imageLink.append(image);
        galleryList.append(imageLink);
      });

      gallery.append(galleryList);
      content.append(gallery);
    }

    details.append(content);
    card.append(preview, details);
    container.append(card);
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  try {
    projects = await loadProjects();
  } catch (error) {
    console.error(error);
    loadError = true;
  }
  renderProjects();
});

window.addEventListener("languageChanged", renderProjects);
