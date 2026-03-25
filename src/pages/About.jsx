import React from 'react';
import { Link } from 'react-router-dom';
import { User, Download, Briefcase, GraduationCap, Award, BookOpen } from 'lucide-react';

const learningNow = [
  { tech: 'Rust', reason: 'Sistemas de alto rendimiento y WebAssembly' },
  { tech: 'Playwright', reason: 'Testing E2E moderno para aplicaciones web' },
  { tech: 'Astro', reason: 'Framework para sitios de contenido ultrarrápidos' },
  { tech: 'tRPC', reason: 'APIs type-safe end-to-end sin generación de código' },
];

const skillCategories = [
  {
    label: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript ES2024', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'Redux Toolkit'],
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'GraphQL', 'JWT Auth', 'Socket.io'],
  },
  {
    label: 'Bases de Datos',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Prisma ORM', 'Mongoose'],
  },
  {
    label: 'Herramientas & DevOps',
    skills: ['Git', 'GitHub Actions', 'Docker', 'Linux', 'VS Code', 'Figma', 'Postman', 'Vercel', 'Netlify'],
  },
];

const experience = [
  {
    period: '2023 – Presente',
    role: 'Desarrollador Full-Stack Freelance',
    company: 'Independiente',
    description:
      'Desarrollo de aplicaciones web completas para clientes de Argentina y Latinoamérica. Stack principal: React, Node.js, PostgreSQL. Gestión de proyectos desde el diseño hasta el despliegue.',
  },
  {
    period: '2022 – 2023',
    role: 'Desarrollador Frontend Junior',
    company: 'Startup TechBA',
    description:
      'Construcción de interfaces React para SaaS B2B. Implementación de design system con Storybook y migración a TypeScript.',
  },
  {
    period: '2021 – 2022',
    role: 'Desarrollador Web',
    company: 'Agencia Digital',
    description:
      'Desarrollo de landing pages y sitios corporativos. Integración con WordPress y optimización SEO.',
  },
];

const education = [
  { period: '2020 – 2022', title: 'Tecnicatura en Desarrollo de Software', institution: 'Instituto Tecnológico' },
  { period: '2019', title: 'Curso Full-Stack JavaScript', institution: 'Platzi / Udemy' },
];

const certifications = [
  { title: 'Meta Frontend Developer Certificate', year: '2023' },
  { title: 'AWS Cloud Practitioner', year: '2024' },
  { title: 'Node.js Application Development', year: '2023', org: 'OpenJS Foundation' },
];

export default function About() {
  return (
    <>
      {/* Bio Personal */}
      <section className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 bg-slate-950">
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 md:gap-12 md:grid-cols-2 items-center">
            {/* Foto placeholder */}
            <div className="flex flex-col items-center md:items-start">
              <div className="w-40 h-40 sm:w-52 sm:h-52 md:w-56 md:h-56 bg-slate-800 border-2 border-cyan-500/30 rounded-2xl flex items-center justify-center mb-3">
                <User size={64} className="text-slate-600 sm:hidden" />
                <User size={80} className="text-slate-600 hidden sm:block" />
              </div>
              <p className="text-slate-400 text-sm font-mono">Mauro Agostinelli</p>
            </div>
            {/* Texto */}
            <div>
              <p className="text-cyan-400 text-sm font-mono mb-2">// sobre mí</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">Mauro Agostinelli</h1>
              <p className="text-cyan-400 text-lg sm:text-xl font-semibold mb-4">Desarrollador Full-Stack</p>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-5">
                Soy un desarrollador full-stack con más de 3 años de experiencia construyendo aplicaciones web.
                Me especializo en el ecosistema JavaScript moderno, desde interfaces React hasta backends con
                Node.js. Soy autodidacta, meticuloso con la calidad del código y apasionado por las buenas
                prácticas de ingeniería de software. Cuando no estoy codificando, contribuyo a proyectos open
                source y escribo artículos técnicos en mi blog.
              </p>
              <div className="flex flex-wrap gap-2 sm:gap-3 mb-5 text-sm text-slate-400">
                <span>📍 Argentina</span>
                <span>🎓 Autodidacta</span>
                <span>🌍 Disponible remotamente</span>
              </div>
              <a
                href="/cv-mauro-agostinelli.pdf"
                download
                className="inline-flex items-center gap-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-slate-950 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                <Download size={16} />
                Descargar CV
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-5xl mx-auto">
          <p className="text-cyan-400 text-sm font-mono mb-2">// skills</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-10">Tecnologías & Herramientas</h2>
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
            {skillCategories.map((cat) => (
              <div key={cat.label}>
                <p className="text-cyan-400 text-xs font-mono uppercase tracking-widest mb-3">
                  {cat.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-slate-300 text-xs sm:text-sm px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md font-mono transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experiencia */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-slate-950">
        <div className="max-w-3xl mx-auto">
          <p className="text-cyan-400 text-sm font-mono mb-2">// experience</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-10 flex items-center gap-3">
            <Briefcase size={24} className="text-cyan-400 flex-shrink-0" />
            Experiencia
          </h2>
          <div className="relative border-l-2 border-slate-700 pl-6 sm:pl-8 space-y-8 sm:space-y-10">
            {experience.map((exp, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-[33px] sm:-left-[41px] top-1.5 w-3 h-3 bg-cyan-400 rounded-full border-2 border-slate-950" />
                <p className="text-cyan-400 text-sm font-mono mb-1">{exp.period}</p>
                <h3 className="text-white text-base sm:text-lg font-bold">{exp.role}</h3>
                <p className="text-slate-400 text-sm mb-2">{exp.company}</p>
                <p className="text-slate-400 text-sm leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Educación + Certificaciones */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-5xl mx-auto grid gap-8 sm:gap-10 md:grid-cols-2">
          {/* Educación */}
          <div>
            <p className="text-cyan-400 text-sm font-mono mb-2">// education</p>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-5 flex items-center gap-3">
              <GraduationCap size={22} className="text-cyan-400 flex-shrink-0" />
              Educación
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {education.map((e, idx) => (
                <div key={idx} className="bg-slate-800 border border-slate-700 rounded-lg p-4">
                  <p className="text-cyan-400 text-xs font-mono mb-1">{e.period}</p>
                  <h4 className="text-white font-semibold text-sm sm:text-base">{e.title}</h4>
                  <p className="text-slate-400 text-sm">{e.institution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certificaciones */}
          <div>
            <p className="text-cyan-400 text-sm font-mono mb-2">// certifications</p>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-5 flex items-center gap-3">
              <Award size={22} className="text-cyan-400 flex-shrink-0" />
              Certificaciones
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {certifications.map((c, idx) => (
                <div key={idx} className="bg-slate-800 border border-slate-700 rounded-lg p-4">
                  <p className="text-cyan-400 text-xs font-mono mb-1">{c.year}</p>
                  <h4 className="text-white font-semibold text-sm sm:text-base">{c.title}</h4>
                  {c.org && <p className="text-slate-400 text-sm">{c.org}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Actualmente aprendiendo */}
      <section className="py-12 sm:py-14 md:py-16 px-4 sm:px-6 bg-slate-950">
        <div className="max-w-5xl mx-auto">
          <p className="text-cyan-400 text-sm font-mono mb-2">// learning</p>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-5 flex items-center gap-3">
            <BookOpen size={22} className="text-cyan-400 flex-shrink-0" />
            Actualmente aprendiendo
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {learningNow.map((item, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 hover:border-cyan-500/30 rounded-xl p-4 transition-colors">
                <p className="text-cyan-400 font-mono font-semibold text-sm mb-1">{item.tech}</p>
                <p className="text-slate-500 text-xs leading-relaxed">{item.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
