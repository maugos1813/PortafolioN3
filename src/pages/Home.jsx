import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  Code2,
  Server,
  Database,
  Rocket,
  ExternalLink,
  Github,
  Quote,
  Clock,
  Calendar,
} from 'lucide-react';

const testimonials = [
  {
    name: 'Sebastián Torres',
    role: 'CEO',
    company: 'StartupBA',
    text: 'Mauro entregó el proyecto en tiempo y forma. La calidad del código es excelente y la comunicación durante todo el proceso fue impecable. Lo recomiendo sin dudas.',
  },
  {
    name: 'Laura Méndez',
    role: 'Product Manager',
    company: 'TechCorp Argentina',
    text: 'Trabajar con Mauro fue una experiencia muy positiva. Tiene una gran capacidad para entender los requerimientos del negocio y traducirlos en soluciones técnicas elegantes.',
  },
  {
    name: 'Diego Ramírez',
    role: 'CTO',
    company: 'DigitalAgency',
    text: 'Contratamos a Mauro para refactorizar nuestra plataforma legacy. El resultado superó todas nuestras expectativas: mejor performance, código limpio y documentación clara.',
  },
];

const latestPosts = [
  {
    slug: 'react-19-nuevas-features',
    title: 'React 19: Todas las nuevas funcionalidades explicadas',
    date: '15 Mar 2025',
    readTime: '8 min',
    tags: ['React', 'Frontend'],
  },
  {
    slug: 'node-api-buenas-practicas',
    title: 'Buenas prácticas para APIs REST con Node.js en 2025',
    date: '28 Feb 2025',
    readTime: '12 min',
    tags: ['Node.js', 'Backend'],
  },
  {
    slug: 'typescript-tips-avanzados',
    title: '10 trucos de TypeScript que cambiarán tu forma de escribir código',
    date: '10 Feb 2025',
    readTime: '10 min',
    tags: ['TypeScript'],
  },
];

const techStack = [
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite',
  'Node.js', 'Express.js', 'Python', 'REST APIs', 'GraphQL',
  'PostgreSQL', 'MongoDB', 'MySQL', 'Redis',
  'Git', 'Docker', 'Linux', 'Figma', 'Vercel',
];

const featuredProjects = [
  {
    category: 'Aplicación Web',
    title: 'TaskFlow',
    description:
      'Gestor de tareas colaborativo en tiempo real con autenticación JWT, tableros Kanban y notificaciones push.',
    stack: ['React', 'Node.js', 'Socket.io', 'PostgreSQL'],
    github: '#',
    demo: '#',
  },
  {
    category: 'Dashboard',
    title: 'CryptoTracker AR',
    description:
      'Panel de análisis de criptomonedas con gráficos interactivos, alertas de precio y soporte para múltiples wallets.',
    stack: ['Next.js', 'TypeScript', 'Chart.js'],
    github: '#',
    demo: '#',
  },
  {
    category: 'Full Stack',
    title: 'DevBlog CMS',
    description:
      'CMS headless para blogs técnicos con editor Markdown, sistema de tags y panel de administración.',
    stack: ['React', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    github: '#',
    demo: '#',
  },
];

const services = [
  {
    icon: <Code2 size={28} />,
    title: 'Desarrollo Frontend',
    desc: 'Interfaces modernas, accesibles y performantes con React, Next.js y TypeScript. Mobile-first.',
  },
  {
    icon: <Server size={28} />,
    title: 'Desarrollo Backend',
    desc: 'APIs REST y GraphQL robustas con Node.js y Python. Arquitecturas escalables y bien documentadas.',
  },
  {
    icon: <Database size={28} />,
    title: 'Base de Datos',
    desc: 'Diseño de esquemas, optimización de queries y gestión de bases de datos SQL y NoSQL.',
  },
  {
    icon: <Rocket size={28} />,
    title: 'Consultoría Técnica',
    desc: 'Revisión de código, arquitectura de proyectos, mentoría y code reviews para equipos.',
  },
];

const stats = [
  { value: '3+', label: 'Años de experiencia' },
  { value: '15+', label: 'Proyectos completados' },
  { value: '8+', label: 'Tecnologías dominadas' },
  { value: '100%', label: 'Compromiso con el código' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 bg-slate-950 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#164e63_0%,_transparent_60%)] pointer-events-none" />
        <div className="relative z-10 max-w-3xl w-full">
          <span className="inline-block border border-cyan-500/50 text-cyan-400 text-xs sm:text-sm px-3 py-1 rounded-full mb-5 font-mono">
            Disponible para proyectos freelance
          </span>
          <p className="text-slate-400 text-lg sm:text-2xl mb-2">Hola, soy</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-3 leading-tight">
            Mauro Agostinelli
          </h1>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent mb-5">
            Desarrollador Full-Stack
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Creo aplicaciones web modernas, rápidas y escalables con React, Node.js y las últimas
            tecnologías del ecosistema JavaScript. Me enfoco en código limpio y experiencias de
            usuario excepcionales.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/proyectos"
              className="inline-block px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-lg transition-colors text-sm sm:text-base"
            >
              Ver Proyectos
            </Link>
            <Link
              to="/contacto"
              className="inline-block px-6 py-3 border border-slate-600 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 rounded-lg transition-colors text-sm sm:text-base"
            >
              Contactar
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 text-slate-600 animate-bounce">
          <ChevronDown size={28} />
        </div>
      </section>

      {/* Tech Stack */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 md:py-20 bg-slate-950">
        <div className="max-w-5xl mx-auto">
          <p className="text-cyan-400 text-sm font-mono mb-2">// stack</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Tecnologías que uso</h2>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-400 px-3 py-1.5 rounded-md text-xs sm:text-sm font-mono transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Proyectos Destacados */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 md:py-20 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <p className="text-cyan-400 text-sm font-mono mb-2">// projects</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-10">Proyectos Destacados</h2>
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-3">
            {featuredProjects.map((project, idx) => (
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
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-slate-800 text-cyan-400 text-xs px-2 py-1 rounded font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 pt-4 border-t border-slate-800">
                  <a
                    href={project.github}
                    className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    <Github size={15} /> Código
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    <ExternalLink size={15} /> Demo
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/proyectos" className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium text-sm sm:text-base">
              Ver todos los proyectos →
            </Link>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 md:py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto">
          <p className="text-cyan-400 text-sm font-mono mb-2">// servicios</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-10">¿Qué puedo hacer por ti?</h2>
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
            {services.map((s, idx) => (
              <div key={idx} className="bg-slate-800 border border-slate-700 rounded-xl p-5 sm:p-6">
                <div className="text-cyan-400 mb-3">{s.icon}</div>
                <h3 className="text-white text-lg sm:text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 bg-slate-900 border-y border-slate-800">
        <div className="grid grid-cols-2 md:grid-cols-4 max-w-4xl gap-6 sm:gap-8 mx-auto text-center">
          {stats.map((s, idx) => (
            <div key={idx}>
              <h3 className="text-3xl sm:text-4xl font-bold text-cyan-400">{s.value}</h3>
              <p className="mt-2 text-slate-400 text-xs sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonios */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 md:py-20 bg-slate-950">
        <div className="max-w-5xl mx-auto">
          <p className="text-cyan-400 text-sm font-mono mb-2">// testimonios</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-10">Lo que dicen mis clientes</h2>
          <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 flex flex-col">
                <Quote size={22} className="text-cyan-400/40 mb-3 flex-shrink-0" />
                <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4 italic">"{t.text}"</p>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.role} — {t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Últimos artículos */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 md:py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto">
          <p className="text-cyan-400 text-sm font-mono mb-2">// blog</p>
          <div className="flex items-center justify-between mb-6 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Últimos artículos</h2>
            <Link to="/blog" className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors hidden md:block">
              Ver todos →
            </Link>
          </div>
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-3">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="bg-slate-800 border border-slate-700 hover:border-cyan-500/30 rounded-xl p-4 sm:p-5 flex flex-col transition-all hover:-translate-y-0.5 group"
              >
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {post.tags.map((tag) => (
                    <span key={tag} className="bg-slate-900 text-cyan-400 text-xs px-2 py-0.5 rounded font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-white text-sm font-semibold leading-snug mb-4 group-hover:text-cyan-400 transition-colors flex-1">
                  {post.title}
                </h3>
                <div className="flex items-center gap-3 text-slate-500 text-xs">
                  <span className="flex items-center gap-1"><Calendar size={11} />{post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={11} />{post.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6 md:hidden">
            <Link to="/blog" className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors">
              Ver todos los artículos →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Personal */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 md:py-20 bg-slate-950">
        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-2 items-center">
          <div>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-6">
              Desarrollador apasionado por los detalles, el rendimiento y el diseño limpio. Siempre
              aprendiendo, siempre construyendo.
            </p>
            <Link to="/sobre-mi" className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium text-sm sm:text-base">
              Conocer más sobre mí →
            </Link>
          </div>
          <div className="overflow-hidden">
            <pre className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-6 font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto">
              <span className="text-purple-400">const</span>{' '}
              <span className="text-cyan-400">mauro</span>{' '}
              <span className="text-white">= {'{'}</span>
              {'\n'}
              {'  '}
              <span className="text-cyan-400">rol</span>
              <span className="text-white">:</span>{' '}
              <span className="text-green-400">"Full-Stack Developer"</span>
              <span className="text-white">,</span>
              {'\n'}
              {'  '}
              <span className="text-cyan-400">ubicacion</span>
              <span className="text-white">:</span>{' '}
              <span className="text-green-400">"Argentina"</span>
              <span className="text-white">,</span>
              {'\n'}
              {'  '}
              <span className="text-cyan-400">disponible</span>
              <span className="text-white">:</span>{' '}
              <span className="text-orange-400">true</span>
              <span className="text-white">,</span>
              {'\n'}
              {'  '}
              <span className="text-cyan-400">contacto</span>
              <span className="text-white">:</span>{' '}
              <span className="text-green-400">"hola@mauroagostinelli.dev"</span>
              {'\n'}
              <span className="text-white">{'}'}</span>
              <span className="text-white">;</span>
            </pre>
          </div>
        </div>
      </section>
    </>
  );
}
