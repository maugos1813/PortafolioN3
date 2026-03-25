import React, { useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'TaskFlow — Gestor de Tareas',
    category: 'Full Stack',
    description:
      'Aplicación colaborativa de gestión de tareas en tiempo real. Tableros Kanban drag-and-drop, autenticación JWT, notificaciones push y soporte multi-equipo.',
    stack: ['React', 'Node.js', 'Socket.io', 'PostgreSQL', 'Redis'],
    tags: ['Full Stack', 'Frontend'],
    github: '#',
    demo: '#',
  },
  {
    title: 'CryptoTracker AR',
    category: 'Frontend',
    description:
      'Dashboard de análisis de criptomonedas con datos en tiempo real. Gráficos interactivos, alertas de precio configurables y portafolio personal.',
    stack: ['Next.js', 'TypeScript', 'Chart.js', 'CoinGecko API', 'Tailwind CSS'],
    tags: ['Frontend'],
    github: '#',
    demo: '#',
  },
  {
    title: 'DevBlog CMS',
    category: 'Full Stack',
    description:
      'Sistema de gestión de contenido headless para blogs técnicos. Editor Markdown con vista previa, sistema de tags, comentarios y panel de administración.',
    stack: ['React', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    tags: ['Full Stack'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Node REST API Boilerplate',
    category: 'Backend',
    description:
      'Template de producción para APIs REST con Node.js. Incluye autenticación JWT, rate limiting, logging estructurado, testing con Jest y documentación Swagger.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'Jest', 'Swagger'],
    tags: ['Backend', 'API'],
    github: '#',
    demo: '#',
  },
  {
    title: 'EcommerceKit',
    category: 'Full Stack',
    description:
      'Tienda online completa con carrito de compras, pagos con Stripe, gestión de inventario y panel de administración para el vendedor.',
    stack: ['Next.js', 'TypeScript', 'Stripe', 'Prisma', 'PostgreSQL'],
    tags: ['Full Stack', 'Frontend'],
    github: '#',
    demo: '#',
  },
  {
    title: 'WeatherPy — API Climática',
    category: 'Backend',
    description:
      'Microservicio en Python que agrega datos de múltiples fuentes climáticas, cachea resultados en Redis y expone una API REST documentada.',
    stack: ['Python', 'FastAPI', 'Redis', 'OpenWeather API', 'Docker'],
    tags: ['Backend', 'API'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Portfolio UI Kit',
    category: 'Frontend',
    description:
      'Librería de componentes React reutilizables construidos con Tailwind CSS. Más de 30 componentes documentados con Storybook.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Storybook'],
    tags: ['Frontend'],
    github: '#',
    demo: '#',
  },
  {
    title: 'ChatApp en Tiempo Real',
    category: 'Full Stack',
    description:
      'Aplicación de chat grupal con rooms, mensajes directos, historial persistente y presencia de usuarios online.',
    stack: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    tags: ['Full Stack'],
    github: '#',
    demo: '#',
  },
  {
    title: 'DevTools CLI',
    category: 'Backend',
    description:
      'Suite de herramientas de línea de comandos para automatización de tareas de desarrollo: scaffolding de proyectos, deploy automatizado y gestión de entornos.',
    stack: ['Node.js', 'Commander.js', 'Inquirer.js', 'Shell scripting'],
    tags: ['Backend'],
    github: '#',
    demo: '#',
  },
];

const filters = ['Todos', 'Frontend', 'Full Stack', 'Backend', 'API'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filtered =
    activeFilter === 'Todos'
      ? projects
      : projects.filter((p) => p.tags.includes(activeFilter));

  return (
    <section className="min-h-screen py-14 sm:py-20 md:py-24 px-4 sm:px-6 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <p className="text-cyan-400 text-sm font-mono mb-2">// proyectos</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">Mis Proyectos</h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl">
            Una selección de aplicaciones y herramientas que he construido. Código disponible en GitHub.
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap gap-2 mb-6 sm:mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors border ${
                activeFilter === f
                  ? 'bg-cyan-500 text-slate-950 border-cyan-500 font-semibold'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white hover:border-slate-600'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid de proyectos */}
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 hover:border-cyan-500/30 rounded-xl p-5 sm:p-6 flex flex-col transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/5"
            >
              <p className="text-cyan-400 text-xs font-mono uppercase tracking-wider mb-2">
                {project.category}
              </p>
              <h3 className="text-white text-lg sm:text-xl font-bold mb-3">{project.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-slate-800 text-cyan-400 text-xs px-2 py-1 rounded font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                <a
                  href={project.github}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  <Github size={15} />
                  Código
                </a>
                <a
                  href={project.demo}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  <ExternalLink size={15} />
                  Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
