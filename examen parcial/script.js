const courses = [
  {
    id: 1,
    nombre: "JavaScript Básico",
    categoria: "Programación",
    nivel: "Básico",
    profesor: "Carlos Mendoza",
    duracion: "4 semanas",
    precio: 120,
    disponible: true,
    imagen: "assets/java-basico.webp",
    descripcion: "Fundamentos de JavaScript y manipulación del DOM.",
    temario: ["Sintaxis", "Funciones", "DOM", "Eventos"],
  },
  {
    id: 2,
    nombre: "Diseño UX/UI con Figma",
    categoria: "Diseño",
    nivel: "Intermedio",
    profesor: "María López",
    duracion: "6 semanas",
    precio: 180,
    disponible: true,
    imagen: "assets/diseño.webp",
    descripcion: "Interfaces modernas y experiencia de usuario.",
    temario: ["UX Research", "Figma Pro", "Prototipos"],
  },
  {
    id: 3,
    nombre: "Excel para Análisis de Datos",
    categoria: "Data",
    nivel: "Básico",
    profesor: "Fernando Silva",
    duracion: "5 semanas",
    precio: 95,
    disponible: false,
    imagen: "assets/excel.jpg",
    descripcion: "Funciones y tablas dinámicas para datos.",
    temario: ["Fórmulas", "Pivot Tables", "Dashboards"],
  },
  {
    id: 4,
    nombre: "Marketing Digital Fundamentals",
    categoria: "Marketing",
    nivel: "Básico",
    profesor: "Andrea Torres",
    duracion: "4 semanas",
    precio: 140,
    disponible: true,
    imagen: "assets/marketing.jpg",
    descripcion: "Campañas digitales y gestión de redes sociales.",
    temario: [
      "SEO/SEM",
      "Estrategia de Contenidos",
      "Google Ads",
      "Analítica Web",
    ],
  },
  {
    id: 5,
    nombre: "Word y PowerPoint Empresarial",
    categoria: "Ofimática",
    nivel: "Básico",
    profesor: "Jorge Ramírez",
    duracion: "3 semanas",
    precio: 80,
    disponible: true,
    imagen: "assets/word.png",
    descripcion: "Documentos y presentaciones de alto impacto profesional.",
    temario: [
      "Estilos en Word",
      "Tablas y Referencias",
      "Diseño de Slides",
      "Animaciones Pro",
    ],
  },
];

const grid = document.getElementById("grid");
const searchInput = document.getElementById("searchInput");
const courseSelect = document.getElementById("courseSelect");
const contactForm = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

// 1. Renderizar cursos
function render(data) {
  grid.innerHTML = "";
  document.getElementById("course-count").innerText = data.length;
  data.forEach((c) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
            <img src="${
              c.imagen
            }" class="card-img" onerror="this.src='https://via.placeholder.com/400x200'">
            <div class="card-body">
                <span class="category-tag" style="color: #a855f7; font-size: 0.7rem; font-weight: 800;">${
                  c.categoria
                }</span>
                <h2 style="margin: 10px 0; font-size: 1.4rem;">${c.nombre}</h2>
                <p style="color: #94a3b8; font-size: 0.9rem; margin-bottom: 15px;">${
                  c.descripcion
                }</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto;">
                    <span style="font-size: 1.3rem; font-weight: 800;">$${
                      c.precio
                    }</span>
                    <span style="color: ${
                      c.disponible ? "#22c55e" : "#ef4444"
                    }; font-size: 0.8rem;">● ${
      c.disponible ? "Disponible" : "Agotado"
    }</span>
                </div>
                <button class="btn-saber-mas" onclick="verDetalle(${
                  c.id
                })">Saber más</button>
            </div>
        `;
    grid.appendChild(card);
  });
}

// 2. Buscador en tiempo real
searchInput.addEventListener("input", (e) => {
  const text = e.target.value.toLowerCase();
  const filtered = courses.filter(
    (c) =>
      c.nombre.toLowerCase().includes(text) ||
      c.categoria.toLowerCase().includes(text)
  );
  render(filtered);
});

// 3. Modal Detalle
window.verDetalle = (id) => {
  const curso = courses.find((c) => c.id === id);
  if (curso) {
    document.getElementById("modalBody").innerHTML = `
            <span style="color:#22c55e; font-weight:bold;">${
              curso.disponible ? "Disponible" : "Agotado"
            }</span>
            <h2 style="color:black; margin: 10px 0;">${curso.nombre}</h2>
            <p style="color:#555;">${curso.descripcion}</p>
            <hr style="margin: 15px 0; opacity: 0.2;">
            <p><strong>Profesor:</strong> ${curso.profesor}</p>
            <p><strong>Duración:</strong> ${curso.duracion}</p>
            <p><strong>Precio:</strong> $${curso.precio}</p>
            <h4 style="margin-top: 15px;">Temario:</h4>
            <ul style="margin-left: 20px;">${curso.temario
              .map((t) => `<li>${t}</li>`)
              .join("")}</ul>
        `;
    document.getElementById("courseModal").classList.remove("hidden");
  }
};

window.cerrarModal = () =>
  document.getElementById("courseModal").classList.add("hidden");

// 4. Formulario de Consultas
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("formNombre").value.trim();
  const email = document.getElementById("formEmail").value.trim();
  const curso = document.getElementById("courseSelect").value;
  const mensaje = document.getElementById("formMensaje").value.trim();

  if (!nombre || !email || !curso || !mensaje) {
    feedback.textContent = "⚠️ Por favor, completa todos los campos.";
    feedback.className = "feedback-container error";
    feedback.style.display = "block";
  } else {
    feedback.textContent = "✅ Consulta enviada correctamente. ¡Gracias!";
    feedback.className = "feedback-container success";
    feedback.style.display = "block";
    contactForm.reset();
    setTimeout(() => (feedback.style.display = "none"), 4000);
  }
});

// Inicialización
courses.forEach((c) => {
  const opt = document.createElement("option");
  opt.value = c.nombre;
  opt.textContent = c.nombre;
  courseSelect.appendChild(opt);
});

render(courses);

// Filtros
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    const cat = btn.dataset.category;
    render(
      cat === "Todos" ? courses : courses.filter((c) => c.categoria === cat)
    );
  });
});
