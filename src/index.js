let lastProject;
const TECH_ICON_BASE_PATH = "../public/icon/tech/";

function getLocalizedValue(value, lang) {
  if (typeof value === "string") {
    return value;
  }
  if (value && typeof value === "object") {
    return value[lang] || value.es || value.en || "";
  }
  return "";
}

function renderLastProject() {
  if (!lastProject) {
    return;
  }

  const lang = document.documentElement.lang === "es" ? "es" : "en";
  const title = getLocalizedValue(lastProject.name, lang);
  const description = getLocalizedValue(lastProject.description, lang);
  const image = document.querySelector(".lastproject-image");
  const repositoryLink = document.querySelector(".repository-btn");

  document.querySelector(".lastproject-title").textContent = title;
  document.querySelector(".lastproject-description").textContent = description;
  image.src = new URL(lastProject.img, lastProject.configUrl);
  image.alt = title;
  repositoryLink.href = lastProject.LinkRepo;
  repositoryLink.hidden = !lastProject.LinkRepo;
}

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("./config/lastProject.json");
    if (!response.ok) {
      throw new Error(`Error loading last project: ${response.status}`);
    }

    const data = await response.json();
    if (!data.name || !data.img || !data.description || typeof data.LinkRepo !== "string") {
      throw new Error("The last project configuration is missing required fields.");
    }

    lastProject = { ...data, configUrl: response.url };
    renderLastProject();
  } catch (error) {
    console.error(error);
    const lang = document.documentElement.lang === "es" ? "es" : "en";
    document.querySelector(".lastproject-description").textContent =
      window.langTexts[lang].lastProjectLoadError;
  }
});

window.addEventListener("languageChanged", renderLastProject);

function createTechnologyItem(technology) {
  const item = document.createElement("li");
  item.className = "tech-carousel-item";

  const icon = document.createElement("img");
  icon.src = `${TECH_ICON_BASE_PATH}${technology.icon}`;
  icon.alt = "";
  icon.width = 44;
  icon.height = 44;
  icon.onerror = () => {
    console.warn(`Technology icon not found: ${icon.src}`);
    icon.remove();
  };

  const name = document.createElement("span");
  name.textContent = technology.name;
  item.append(icon, name);
  return item;
}

async function loadTechnologyCarousel() {
  const response = await fetch("./config/technologies.json");
  if (!response.ok) {
    throw new Error(`Error loading technologies: ${response.status}`);
  }

  const technologies = await response.json();
  if (
    !Array.isArray(technologies) ||
    technologies.some(
      (technology) =>
        !technology ||
        typeof technology !== "object" ||
        typeof technology.name !== "string" ||
        typeof technology.icon !== "string"
    )
  ) {
    throw new Error("The technologies configuration must contain name and icon values.");
  }

  const carousel = document.querySelector(".tech-carousel");
  const viewport = carousel.querySelector(".tech-carousel-viewport");
  const track = carousel.querySelector(".tech-carousel-track");
  const message = carousel.querySelector(".tech-carousel-message");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const items = technologies.map(createTechnologyItem);
  const duplicates = technologies.map(createTechnologyItem);
  duplicates.forEach((item) => item.setAttribute("aria-hidden", "true"));
  track.replaceChildren(...items, ...duplicates);
  track.classList.toggle("tech-carousel-track-static", reducedMotion.matches);
  reducedMotion.addEventListener("change", (event) => {
    track.classList.toggle("tech-carousel-track-static", event.matches);
  });
  message.hidden = true;
}

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await loadTechnologyCarousel();
  } catch (error) {
    console.error(error);
    const lang = document.documentElement.lang === "es" ? "es" : "en";
    const message = document.querySelector(".tech-carousel-message");
    message.textContent = window.langTexts[lang].technologiesLoadError;
    message.hidden = false;
  }
});