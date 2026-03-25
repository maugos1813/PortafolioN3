// Contact.jsx
import React, { useState } from "react";
import Swal from "sweetalert2";
import { Mail, Github, Linkedin, Send, Loader2 } from "lucide-react";

const swalTheme = {
  background: "#0f172a",
  color: "#e2e8f0",
  confirmButtonColor: "#06b6d4",
};

function validate(fields) {
  const errors = {};
  if (!fields.name || fields.name.trim().length < 2)
    errors.name = "El nombre debe tener al menos 2 caracteres.";
  if (!fields.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errors.email = "Ingresa un correo electrónico válido.";
  if (!fields.message || fields.message.trim().length < 10)
    errors.message = "El mensaje debe tener al menos 10 caracteres.";
  return errors;
}

export default function Contact() {
  const [fields, setFields] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...fields,
        access_key: import.meta.env.VITE_WEB3FORMS_KEY,
      };
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      }).then((r) => r.json());

      if (!res.success) throw new Error();

      Swal.fire({ title: "¡Mensaje enviado!", text: "Me pondré en contacto contigo a la brevedad.", icon: "success", ...swalTheme });
      setFields({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    } catch {
      Swal.fire({ title: "Error", text: "No se pudo enviar el mensaje. Inténtalo de nuevo.", icon: "error", ...swalTheme });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "w-full p-4 bg-slate-900 border text-white placeholder-slate-500 focus:outline-none rounded-lg transition-colors";

  const inputClass = (field) =>
    `${inputBase} ${errors[field] ? "border-red-500 focus:border-red-400" : "border-slate-700 focus:border-cyan-500"}`;

  return (
    <section className="min-h-screen py-14 sm:py-20 md:py-24 px-4 sm:px-6 bg-slate-950">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <p className="text-cyan-400 text-sm font-mono mb-2">// contacto</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">Hablemos</h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-xl">
            ¿Tienes un proyecto en mente? ¿Quieres colaborar o simplemente charlar sobre tecnología?
            Escríbeme.
          </p>
        </div>

        <div className="grid items-start gap-8 sm:gap-12 md:gap-16 md:grid-cols-2">
          {/* Formulario */}
          <form onSubmit={onSubmit} noValidate className="space-y-5">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Nombre"
                value={fields.name}
                onChange={handleChange}
                className={inputClass("name")}
                required
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Correo electrónico"
                value={fields.email}
                onChange={handleChange}
                className={inputClass("email")}
                required
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <input
                type="tel"
                name="phone"
                placeholder="Teléfono (opcional)"
                value={fields.phone}
                onChange={handleChange}
                className={`${inputBase} border-slate-700 focus:border-cyan-500`}
              />
            </div>
            <div>
              <textarea
                name="message"
                placeholder="Mensaje"
                value={fields.message}
                onChange={handleChange}
                className={`${inputClass("message")} h-40 resize-none`}
                required
              />
              {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 text-lg font-semibold text-slate-950 transition bg-cyan-500 hover:bg-cyan-400 rounded-lg disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Enviar mensaje
                </>
              )}
            </button>
          </form>

          {/* Info de contacto */}
          <div className="space-y-5 sm:space-y-8">
            <div>
              <h3 className="text-white font-semibold text-base sm:text-lg mb-3 sm:mb-4">Contacto directo</h3>
              <div className="space-y-3 sm:space-y-4">
                <a
                  href="mailto:mauro@mauroagostinelli.dev"
                  className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition-colors text-sm sm:text-base break-all"
                >
                  <Mail size={16} className="text-cyan-400 flex-shrink-0" />
                  mauro@mauroagostinelli.dev
                </a>
                <a
                  href="https://github.com/maugos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition-colors text-sm sm:text-base"
                >
                  <Github size={16} className="text-cyan-400 flex-shrink-0" />
                  github.com/maugos
                </a>
                <a
                  href="https://linkedin.com/in/mauroagostinelli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition-colors text-sm sm:text-base"
                >
                  <Linkedin size={16} className="text-cyan-400 flex-shrink-0" />
                  linkedin.com/in/mauroagostinelli
                </a>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-6">
              <h3 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Disponibilidad</h3>
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-slate-400 text-sm">Proyectos freelance</span>
                  <span className="flex items-center gap-2 text-green-400 text-sm font-medium">
                    <span className="w-2 h-2 bg-green-400 rounded-full inline-block animate-pulse" />
                    Disponible
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-slate-400 text-sm">Trabajo remoto full-time</span>
                  <span className="text-cyan-400 text-sm font-medium">Abierto a propuestas</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-6">
              <h3 className="text-white font-semibold mb-2 text-sm sm:text-base">Tiempo de respuesta</h3>
              <p className="text-slate-400 text-sm">
                Respondo dentro de las <span className="text-cyan-400 font-medium">24-48 horas</span> en días hábiles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
