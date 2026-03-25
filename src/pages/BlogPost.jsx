import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Tag } from 'lucide-react';

const postsData = {
  'react-19-nuevas-features': {
    title: 'React 19: Todas las nuevas funcionalidades explicadas',
    date: '15 Mar 2025',
    readTime: '8 min',
    tags: ['React', 'JavaScript', 'Frontend'],
  },
  'node-api-buenas-practicas': {
    title: 'Buenas prácticas para APIs REST con Node.js en 2025',
    date: '28 Feb 2025',
    readTime: '12 min',
    tags: ['Node.js', 'Backend', 'API'],
  },
  'typescript-tips-avanzados': {
    title: '10 trucos de TypeScript que cambiarán tu forma de escribir código',
    date: '10 Feb 2025',
    readTime: '10 min',
    tags: ['TypeScript', 'JavaScript'],
  },
  'docker-para-desarrolladores': {
    title: 'Docker para desarrolladores web: de cero a producción',
    date: '22 Ene 2025',
    readTime: '15 min',
    tags: ['Docker', 'DevOps', 'Backend'],
  },
  'tailwind-css-v4': {
    title: 'Tailwind CSS v4: Lo que debes saber antes de migrar',
    date: '5 Ene 2025',
    readTime: '7 min',
    tags: ['CSS', 'Tailwind', 'Frontend'],
  },
  'postgresql-indexing': {
    title: 'Optimización de queries en PostgreSQL: índices, EXPLAIN y más',
    date: '18 Dic 2024',
    readTime: '11 min',
    tags: ['PostgreSQL', 'Bases de Datos', 'Backend'],
  },
};

export default function BlogPost() {
  const { slug } = useParams();
  const post = postsData[slug];

  if (!post) {
    return (
      <section className="min-h-screen py-14 sm:py-24 px-4 sm:px-6 bg-slate-950 flex flex-col items-center justify-center text-center">
        <p className="text-slate-500 font-mono text-sm mb-4">Error: post not found</p>
        <h1 className="text-4xl font-bold text-white mb-6">Artículo no encontrado</h1>
        <Link to="/blog" className="text-cyan-400 hover:text-cyan-300 transition-colors">
          ← Volver al Blog
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-screen py-14 sm:py-20 md:py-24 px-4 sm:px-6 bg-slate-950">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm mb-8 sm:mb-10"
        >
          <ArrowLeft size={16} />
          Volver al Blog
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span key={tag} className="bg-slate-800 text-cyan-400 text-xs px-2 py-0.5 rounded font-mono">
              {tag}
            </span>
          ))}
        </div>

        {/* Título */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">{post.title}</h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-slate-500 text-xs sm:text-sm mb-8 sm:mb-12 pb-6 sm:pb-8 border-b border-slate-800">
          <span className="flex items-center gap-1.5"><Calendar size={13} />{post.date}</span>
          <span className="flex items-center gap-1.5"><Clock size={13} />{post.readTime} de lectura</span>
        </div>

        {/* Contenido placeholder */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-8 text-center">
          <p className="text-cyan-400 font-mono text-sm mb-3">// en construcción</p>
          <p className="text-slate-400 text-base sm:text-lg mb-2">Este artículo está siendo redactado.</p>
          <p className="text-slate-500 text-sm">
            Vuelve pronto o{' '}
            <Link to="/contacto" className="text-cyan-400 hover:text-cyan-300 transition-colors">
              suscríbete por email
            </Link>{' '}
            para que te avise cuando esté publicado.
          </p>
        </div>

        {/* Back link */}
        <div className="mt-12 text-center">
          <Link to="/blog" className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm">
            ← Ver todos los artículos
          </Link>
        </div>
      </div>
    </section>
  );
}
