let lastProject;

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