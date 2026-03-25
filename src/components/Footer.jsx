import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10">
          {/* Columna 1: Logo + tagline */}
          <div className="sm:col-span-2 md:col-span-1">
            <Link to="/">
              <img src="/LogoMaudevTech.svg" alt="Mauro Dev Tech" className="h-8 w-auto mb-4" />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Desarrollador Full-Stack apasionado por crear soluciones digitales elegantes y código limpio.
            </p>
          </div>

          {/* Columna 2: Nav links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-xs sm:text-sm uppercase tracking-wider">Navegación</h3>
            <ul className="space-y-2">
              {[
                { label: 'Inicio', to: '/' },
                { label: 'Sobre mí', to: '/sobre-mi' },
                { label: 'Proyectos', to: '/proyectos' },
                { label: 'Blog', to: '/blog' },
                { label: 'Contacto', to: '/contacto' },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Social links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-xs sm:text-sm uppercase tracking-wider">Contacto</h3>
            <div className="space-y-3">
              <a
                href="https://github.com/maugos"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 sm:gap-3 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
              >
                <Github size={15} className="flex-shrink-0" />
                github.com/maugos
              </a>
              <a
                href="https://linkedin.com/in/mauroagostinelli"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 sm:gap-3 text-slate-400 hover:text-cyan-400 transition-colors text-sm break-all"
              >
                <Linkedin size={15} className="flex-shrink-0" />
                linkedin.com/in/mauroagostinelli
              </a>
              <a
                href="mailto:mauro@mauroagostinelli.dev"
                className="flex items-center gap-2 sm:gap-3 text-slate-400 hover:text-cyan-400 transition-colors text-sm break-all"
              >
                <Mail size={15} className="flex-shrink-0" />
                mauro@mauroagostinelli.dev
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 sm:mt-10 pt-5 sm:pt-6 flex flex-col gap-3 items-center text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-slate-500 text-xs sm:text-sm">
            © {year} Mauro Agostinelli. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-slate-500 text-xs">
            <span>Diseñado con ♥ · React + Tailwind</span>
            <Link to="/privacidad" className="hover:text-cyan-400 transition-colors">
              Privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
