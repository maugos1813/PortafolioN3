import React from 'react';
import { Link } from 'react-router-dom';
import { Home, FolderOpen, Mail } from 'lucide-react';

const suggestions = [
  { label: 'Inicio', to: '/', icon: <Home size={16} /> },
  { label: 'Proyectos', to: '/proyectos', icon: <FolderOpen size={16} /> },
  { label: 'Contacto', to: '/contacto', icon: <Mail size={16} /> },
];

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 bg-slate-950">
      <pre className="text-slate-600 text-xs sm:text-sm font-mono mb-6 max-w-xs sm:max-w-none overflow-x-auto">
        TypeError: Cannot read path at requested route
      </pre>
      <h1 className="mb-3 text-6xl sm:text-7xl md:text-8xl font-bold text-cyan-400">404</h1>
      <p className="mb-2 text-lg sm:text-xl font-semibold text-white">Página no encontrada</p>
      <p className="mb-8 text-slate-400 text-sm max-w-xs sm:max-w-sm">
        La ruta que buscas no existe en este dominio. Quizás fue movida o el URL tiene un typo.
      </p>

      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {suggestions.map(({ label, to, icon }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-700 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 rounded-lg transition-colors text-sm"
          >
            {icon}
            {label}
          </Link>
        ))}
      </div>

      <Link
        to="/"
        className="inline-block px-6 sm:px-8 py-3 font-semibold text-slate-950 transition bg-cyan-500 hover:bg-cyan-400 rounded-lg text-sm sm:text-base"
      >
        Volver al Inicio
      </Link>
    </section>
  );
}
