import { useState } from 'react';
import './App.css';

// Actualiza aquí tus enlaces reales una sola vez
const LINKEDIN_URL = 'https://www.linkedin.com/in/leonardo-daniel-martinez-gomez/';
const GITHUB_URL = 'https://github.com/LeoMartinez12';

const TABS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobreMi', label: 'Sobre mí' },
  { id: 'formacion', label: 'Formación' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'portafolio', label: 'Portafolio' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('inicio');

  const cambiarPestana = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-layout">
      {/* Barra de Navegación */}
      <header>
        <nav>
          <button className="nav-brand" onClick={() => cambiarPestana('inicio')}>
            Leonardo<span>.dev</span>
          </button>

          <div className="nav-links">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                className={`nav-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => cambiarPestana(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Contenido Dinámico según la pestaña activa */}
      <main>
        {activeTab === 'inicio' && (
          <section key="inicio" className="hero tab-content">
            <div className="hero-text">
              <span className="badge-role">Ingeniería en Sistemas Computacionales</span>
              <h1>Hola, soy Leonardo Daniel Martínez Gómez</h1>
              <p>
                Estudiante en el Instituto Tecnológico de Morelia enfocado en el desarrollo de
                aplicaciones web, arquitectura backend, redes y diseño de interfaces centradas en el usuario.
              </p>

              <div className="hero-actions">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-linkedin"
                >
                  <i className="fa-brands fa-linkedin"></i> Conectar en LinkedIn
                </a>
                <button
                  className="btn btn-primary"
                  onClick={() => cambiarPestana('portafolio')}
                >
                  <i className="fa-solid fa-folder-open"></i> Ver Portafolio
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() => cambiarPestana('sobreMi')}
                >
                  Conocer más
                </button>
              </div>
            </div>

            <div className="hero-image">
              <img
                src="./recursos/fotoUsuario.png"
                alt="Fotografía profesional de Leonardo Daniel Martínez Gómez"
              />
            </div>
          </section>
        )}

        {activeTab === 'sobreMi' && (
          <section key="sobreMi" className="card-container tab-content">
            <div className="page-header">
              <h1>Sobre mí</h1>
              <p>Perfil profesional, enfoque de trabajo y objetivos en ingeniería de software.</p>
            </div>

            <div className="about-grid">
              <div className="about-bio">
                <p>
                  ¡Hola! Mi nombre es <strong>Leonardo Daniel Martínez Gómez</strong>.
                </p>
                <p>
                  Soy un apasionado de la tecnología y actualmente curso la carrera de{' '}
                  <strong>Ingeniería en Sistemas Computacionales</strong> en el Instituto
                  Tecnológico de Morelia. Me destaco por mi enfoque en el desarrollo de soluciones
                  digitales funcionales y atractivas, priorizando siempre una navegación clara y una
                  excelente experiencia de usuario.
                </p>
                <p>
                  Cuento con experiencia aplicando metodologías de diseño centrado en el usuario,
                  desarrollo web full-stack y trabajo colaborativo para crear plataformas educativas
                  y aplicaciones modernas. Mi objetivo es seguir fortaleciendo mis competencias en
                  arquitectura de software, bases de datos relacionales y servicios en la nube.
                </p>

                <div style={{ marginTop: '1.5rem' }}>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-linkedin"
                  >
                    <i className="fa-brands fa-linkedin"></i> Visitar mi perfil de LinkedIn
                  </a>
                </div>
              </div>

              <aside className="info-box">
                <h3>Información General</h3>
                <ul className="info-list">
                  <li>
                    <strong>Ubicación</strong>
                    Morelia, Michoacán, México
                  </li>
                  <li>
                    <strong>Institución</strong>
                    Instituto Tecnológico de Morelia
                  </li>
                  <li>
                    <strong>Área de Enfoque</strong>
                    Desarrollo Web, Backend y Redes
                  </li>
                  <li>
                    <strong>Idiomas</strong>
                    Español (Nativo), Inglés (Técnico)
                  </li>
                </ul>
              </aside>
            </div>
          </section>
        )}

        {activeTab === 'formacion' && (
          <section key="formacion" className="card-container tab-content">
            <div className="page-header">
              <h1>Formación Académica</h1>
              <p>Trayectoria educativa y áreas de especialización técnica.</p>
            </div>

            <h2>Historial Educativo</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-header">
                  <h3>Ingeniería en Sistemas Computacionales</h3>
                  <span className="status-badge status-active">En curso</span>
                </div>
                <p>
                  <strong>Instituto Tecnológico de Morelia</strong>
                </p>
              </div>

              <div className="timeline-item">
                <div className="timeline-header">
                  <h3>Educación Media Superior (Preparatoria)</h3>
                  <span className="status-badge status-done">Finalizado</span>
                </div>
                <p>Salesiano Instituto Antonio de Mendoza</p>
              </div>

              <div className="timeline-item">
                <div className="timeline-header">
                  <h3>Educación Secundaria</h3>
                  <span className="status-badge status-done">Finalizado</span>
                </div>
                <p>Salesiano Instituto Antonio de Mendoza</p>
              </div>

              <div className="timeline-item">
                <div className="timeline-header">
                  <h3>Educación Primaria</h3>
                  <span className="status-badge status-done">Finalizado</span>
                </div>
                <p>Salesiano Instituto Antonio de Mendoza</p>
              </div>
            </div>

            <h2>Materias Destacadas</h2>
            <div className="tags-container">
              <span className="skill-tag">
                <i className="fa-solid fa-code"></i> Programación Web
              </span>
              <span className="skill-tag">
                <i className="fa-solid fa-diagram-project"></i> Gestión de Proyectos de Software
              </span>
              <span className="skill-tag">
                <i className="fa-solid fa-flask"></i> Taller de Investigación I
              </span>
              <span className="skill-tag">
                <i className="fa-solid fa-network-wired"></i> Redes de Computadoras
              </span>
              <span className="skill-tag">
                <i className="fa-solid fa-microchip"></i> Lenguajes y Autómatas II
              </span>
            </div>
          </section>
        )}

        {activeTab === 'habilidades' && (
          <section key="habilidades" className="card-container tab-content">
            <div className="page-header">
              <h1>Logros y Habilidades Técnicas</h1>
              <p>Competencias tecnológicas y roles desempeñados durante mi formación profesional.</p>
            </div>

            <h2 style={{ marginBottom: '1rem' }}>Habilidades Técnicas</h2>
            <div className="skills-grid">
              <div className="skill-card">
                <i className="fa-brands fa-git-alt"></i>
                <h3>Control de Versiones</h3>
                <p>
                  Dominio de Git, GitHub y GitLab para gestión de ramas (branching), flujos
                  colaborativos y resolución de conflictos.
                </p>
              </div>

              <div className="skill-card">
                <i className="fa-solid fa-server"></i>
                <h3>Redes y Conectividad</h3>
                <p>
                  Diseño de topologías, subneteo, enrutamiento estático y configuración de
                  routers/switches mediante Cisco IOS CLI y Packet Tracer.
                </p>
              </div>

              <div className="skill-card">
                <i className="fa-brands fa-figma"></i>
                <h3>Diseño y Modelado</h3>
                <p>
                  Creación de prototipos UI/UX en Figma y modelado de bases de datos relacionales
                  con Mermaid.js y PostgreSQL.
                </p>
              </div>

              <div className="skill-card">
                <i className="fa-solid fa-laptop-code"></i>
                <h3>Programación y Web</h3>
                <p>
                  Desarrollo de aplicaciones web con React, HTML, CSS, JavaScript, Node.js, y
                  creación de simulaciones gráficas en Python.
                </p>
              </div>
            </div>

            <h2 style={{ marginBottom: '1rem' }}>Logros Destacados</h2>
            <div className="achievement-item">
              <i className="fa-solid fa-trophy"></i>
              <div>
                <strong>Desarrollador Backend y Líder de Proyecto</strong>
                <p>
                  Coordinación técnica y desarrollo de arquitectura en proyectos universitarios de
                  ingeniería de software.
                </p>
              </div>
            </div>

            <div className="achievement-item">
              <i className="fa-solid fa-shield-halved"></i>
              <div>
                <strong>Implementación de Infraestructura de Red</strong>
                <p>
                  Configuración exitosa de topologías de red complejas en laboratorio utilizando
                  esquemas de direccionamiento IP privado (VLSM/FLSM).
                </p>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'portafolio' && (
          <section key="portafolio" className="card-container tab-content">
            <div className="page-header">
              <h1>Portafolio de Proyectos</h1>
              <p>Selección de desarrollos académicos y aplicaciones construidas.</p>
            </div>

            <div className="portfolio-grid">
              <article className="project-card">
                <div className="project-banner banner-ponycafe">
                  <i className="fa-solid fa-mug-hot"></i>
                </div>
                <div className="project-body">
                  <h3>PonyCafe</h3>
                  <p>
                    Aplicación web y móvil diseñada para el Instituto Tecnológico de Morelia que
                    permite a los estudiantes ordenar alimentos de la cafetería, ingresar a una fila
                    virtual y recibir notificaciones en tiempo real.
                  </p>
                  <div className="tech-stack">
                    <span className="tech-pill">UI/UX Figma</span>
                    <span className="tech-pill">Desarrollo Web</span>
                    <span className="tech-pill">Base de Datos</span>
                  </div>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <i className="fa-brands fa-github"></i> Ver repositorio
                  </a>
                </div>
              </article>

              <article className="project-card">
                <div className="project-banner banner-grafilearn">
                  <i className="fa-solid fa-shapes"></i>
                </div>
                <div className="project-body">
                  <h3>GrafiLearn</h3>
                  <p>
                    Plataforma web educativa interactiva desarrollada para enseñar primitivas de
                    gráficos por computadora (DDA, Bresenham), transformaciones 2D y rasterización,
                    complementada con tutoriales en Python y Pygame.
                  </p>
                  <div className="tech-stack">
                    <span className="tech-pill">HTML / CSS / JS</span>
                    <span className="tech-pill">Python</span>
                    <span className="tech-pill">Pygame</span>
                  </div>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <i className="fa-brands fa-github"></i> Ver repositorio
                  </a>
                </div>
              </article>
            </div>
          </section>
        )}
      </main>

      {/* Pie de página */}
      <footer>
        <div className="footer-links">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-linkedin"></i> LinkedIn
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-github"></i> GitHub
          </a>
        </div>
        <p>&copy; 2026 Leonardo Daniel Martínez Gómez — Currículum Digital</p>
      </footer>
    </div>
  );
}