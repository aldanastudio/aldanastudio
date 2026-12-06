const grid = document.getElementById("project-grid");
const filtersBox = document.getElementById("filters");

const statusLabels = {
  done: "Terminado",
  progress: "En progreso"
};

const filters = [
  { key: "all", label: "Todos" },
  { key: "done", label: "Terminados" },
  { key: "progress", label: "En progreso" }
];

let activeFilter = "all";

function createCard(project) {
  const cover = project.image
    ? `<img src="${project.image}" alt="Captura de ${project.title}">`
    : project.title.charAt(0);

  const link = project.url
    ? `<a class="card-link" href="${project.url}" target="_blank" rel="noopener">Ver sitio →</a>`
    : `<span class="card-link disabled">Próximamente</span>`;

  const techTags = project.tech.map(t => `<span>${t}</span>`).join("");

  return `
    <article class="card">
      <div class="card-cover" style="background:${project.color}">${cover}</div>
      <div class="card-body">
        <div class="card-meta">
          <span>${project.type} · ${project.year}</span>
          <span class="badge ${project.status}">${statusLabels[project.status]}</span>
        </div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tech">${techTags}</div>
        ${link}
      </div>
    </article>
  `;
}

function renderProjects() {
  const visible = activeFilter === "all"
    ? projects
    : projects.filter(p => p.status === activeFilter);

  grid.innerHTML = visible.map(createCard).join("");
}

function renderFilters() {
  filtersBox.innerHTML = filters.map(f => `
    <button class="filter-btn ${f.key === activeFilter ? "active" : ""}" data-filter="${f.key}">
      ${f.label}
    </button>
  `).join("");
}

filtersBox.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;

  activeFilter = button.dataset.filter;
  renderFilters();
  renderProjects();
});

renderFilters();
renderProjects();