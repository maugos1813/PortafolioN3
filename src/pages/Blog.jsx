import React from 'react';
import { Clock, Calendar } from 'lucide-react';

const posts = [
  {
    slug: 'react-19-nuevas-features',
    title: 'React 19: Todas las nuevas funcionalidades explicadas',
    excerpt:
      'React 19 llegó con Actions, use() hook, mejoras al Server Components y optimistic updates nativos. Analizo cada feature con ejemplos de código reales.',
    date: '15 Mar 2025',
    readTime: '8 min',
    tags: ['React', 'JavaScript', 'Frontend'],
    category: 'Frontend',
  },
  {
    slug: 'node-api-buenas-practicas',
    title: 'Buenas prácticas para APIs REST con Node.js en 2025',
    excerpt:
      'Desde la estructura de carpetas hasta la gestión de errores, autenticación y documentación: una guía completa para construir APIs de producción.',
    date: '28 Feb 2025',
    readTime: '12 min',
    tags: ['Node.js', 'Backend', 'API'],
    category: 'Backend',
  },
  {
    slug: 'typescript-tips-avanzados',
    title: '10 trucos de TypeScript que cambiarán tu forma de escribir código',
    excerpt:
      'Types condicionales, template literal types, satisfies operator y utility types avanzados. Con ejemplos prácticos del mundo real.',
    date: '10 Feb 2025',
    readTime: '10 min',
    tags: ['TypeScript', 'JavaScript'],
    category: 'JavaScript',
  },
  {
    slug: 'docker-para-desarrolladores',
    title: 'Docker para desarrolladores web: de cero a producción',
    excerpt:
      'Containeriza tu stack de desarrollo con Docker Compose, gestiona variables de entorno y despliega tu app en la nube sin morir en el intento.',
    date: '22 Ene 2025',
    readTime: '15 min',
    tags: ['Docker', 'DevOps', 'Backend'],
    category: 'DevOps',
  },
  {
    slug: 'tailwind-css-v4',
    title: 'Tailwind CSS v4: Lo que debes saber antes de migrar',
    excerpt:
      'La nueva arquitectura basada en Vite plugin, las CSS variables nativas, la eliminación del archivo de configuración y cómo afecta a tus proyectos existentes.',
    date: '5 Ene 2025',
    readTime: '7 min',
    tags: ['CSS', 'Tailwind', 'Frontend'],
    category: 'Frontend',
  },
  {
    slug: 'postgresql-indexing',
    title: 'Optimización de queries en PostgreSQL: índices, EXPLAIN y más',
    excerpt:
      'Cómo identificar queries lentas, crear índices efectivos, entender el output de EXPLAIN ANALYZE y escalar tu base de datos antes de que sea un problema.',
    date: '18 Dic 2024',
    readTime: '11 min',
    tags: ['PostgreSQL', 'Bases de Datos', 'Backend'],
    category: 'Bases de Datos',
  },
];

export default function Blog() {
  return (
    <section className="min-h-screen py-14 sm:py-20 md:py-24 px-4 sm:px-6 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 sm:mb-12 md:mb-14">
          <p className="text-cyan-400 text-sm font-mono mb-2">// blog</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">Artículos Técnicos</h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl">
            Escribo sobre desarrollo web, buenas prácticas, herramientas y todo lo que aprendo en el camino.
          </p>
        </div>

        {/* Grid de posts */}
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 hover:border-cyan-500/30 rounded-xl p-5 sm:p-6 flex flex-col transition-all hover:-translate-y-0.5"
            >
              {/* Categoría + tiempo lectura */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-cyan-400 text-xs font-mono uppercase tracking-wider">
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-slate-500 text-xs">
                  <Clock size={12} />
                  {post.readTime}
                </span>
              </div>

              {/* Título */}
              <h3 className="text-white font-bold text-lg mb-3 leading-snug hover:text-cyan-400 transition-colors cursor-pointer">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">{post.excerpt}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-slate-800 text-cyan-400 text-xs px-2 py-0.5 rounded font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Footer de la card */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <span className="flex items-center gap-1 text-slate-500 text-xs">
                  <Calendar size={12} />
                  {post.date}
                </span>
                <a
                  href={`/blog/${post.slug}`}
                  className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors"
                >
                  Leer artículo →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
