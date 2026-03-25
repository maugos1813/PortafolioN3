import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Github } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(!open);

  const navLinkClass = ({ isActive }) =>
    `block px-4 py-2 md:inline-block md:px-0 md:py-0 transition-colors relative ${
      isActive
        ? 'text-cyan-400 font-semibold md:after:content-[""] md:after:absolute md:after:bottom-[-4px] md:after:left-0 md:after:w-full md:after:h-[2px] md:after:bg-cyan-400 md:after:rounded-full'
        : 'text-slate-300 hover:text-cyan-400'
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur border-b border-slate-800">
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 mx-auto max-w-7xl">
        <Link to="/" className="flex items-center">
          <img src="/LogoMaudevTech.svg" alt="Mauro Dev Tech" className="h-8 w-auto" />
        </Link>
        <button
          className="md:hidden text-slate-400 hover:text-cyan-400 transition-colors"
          onClick={toggle}
          aria-label="menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div
          className={`${
            open ? 'block' : 'hidden'
          } absolute md:static top-full left-0 w-full md:w-auto bg-slate-900 md:bg-transparent border-t border-slate-800 md:border-0 md:flex md:items-center md:space-x-8 shadow md:shadow-none`}
        >
          <NavLink to="/" end className={navLinkClass} onClick={() => setOpen(false)}>
            Inicio
          </NavLink>
          <NavLink to="/sobre-mi" className={navLinkClass} onClick={() => setOpen(false)}>
            Sobre mí
          </NavLink>
          <NavLink to="/proyectos" className={navLinkClass} onClick={() => setOpen(false)}>
            Proyectos
          </NavLink>
          <NavLink to="/blog" className={navLinkClass} onClick={() => setOpen(false)}>
            Blog
          </NavLink>
          <NavLink to="/contacto" className={navLinkClass} onClick={() => setOpen(false)}>
            Contacto
          </NavLink>
          <a
            href="https://github.com/maugos"
            target="_blank"
            rel="noopener noreferrer"
            className="block px-4 py-2 md:inline-block md:px-0 md:py-0 text-slate-400 hover:text-cyan-400 transition-colors"
            onClick={() => setOpen(false)}
          >
            <Github size={20} />
          </a>
        </div>
      </div>
    </nav>
  );
}
