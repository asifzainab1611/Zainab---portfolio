const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

const projects = [
  { title: "Ayna Zayna", description: "My first beautiful website made with HTML and CSS.", category: "HTML/CSS", link: "#" },
  { title: "My Portfolio", description: "My personal portfolio website.", category: "HTML/CSS", link: "#" },
  { title: "Coming Soon", description: "New JavaScript project coming soon.", category: "JavaScript", link: "#" }
];

const projectsBox = document.getElementById("projectsBox");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderProjects(filter = "All") {
  projectsBox.innerHTML = "";
  const filtered = filter === "All" ? projects : projects.filter(p => p.category === filter);
  filtered.forEach(p => {
    projectsBox.innerHTML += `
      <div class="project-card">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <a href="${p.link}">View Project →</a>
      </div>`;
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();
