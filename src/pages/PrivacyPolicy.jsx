import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <section className="min-h-screen py-14 sm:py-20 md:py-24 px-4 sm:px-6 bg-slate-950">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm mb-8 sm:mb-10"
        >
          <ArrowLeft size={16} />
          Volver al Inicio
        </Link>

        <p className="text-cyan-400 text-sm font-mono mb-2">// privacidad</p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">Política de Privacidad</h1>
        <p className="text-slate-500 text-sm mb-8 sm:mb-12">Última actualización: Marzo 2025</p>

        <div className="space-y-8 sm:space-y-10 text-slate-400 leading-relaxed text-sm sm:text-base">
          <div>
            <h2 className="text-white text-xl font-semibold mb-3">1. Información que recopilo</h2>
            <p>
              Cuando utilizas el formulario de contacto de este sitio, recopilo la información que
              proporcionas voluntariamente: nombre, correo electrónico, teléfono (opcional) y el
              contenido del mensaje. Esta información se utiliza exclusivamente para responder a tu
              consulta.
            </p>
          </div>

          <div>
            <h2 className="text-white text-xl font-semibold mb-3">2. Uso de la información</h2>
            <p>
              La información proporcionada a través del formulario se usa únicamente para:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400 ml-4">
              <li>Responder a tu mensaje o consulta</li>
              <li>Comunicarme contigo respecto a posibles colaboraciones</li>
            </ul>
            <p className="mt-2">
              No vendo, comparto ni transfiero tu información a terceros bajo ninguna circunstancia.
            </p>
          </div>

          <div>
            <h2 className="text-white text-xl font-semibold mb-3">3. Procesamiento del formulario</h2>
            <p>
              Los datos del formulario de contacto son procesados a través de{' '}
              <a
                href="https://web3forms.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                Web3Forms
              </a>
              , un servicio de terceros para el envío de formularios. Puedes consultar su política de
              privacidad en su sitio web oficial.
            </p>
          </div>

          <div>
            <h2 className="text-white text-xl font-semibold mb-3">4. Cookies</h2>
            <p>
              Este sitio no utiliza cookies de seguimiento ni analíticas. No hay scripts de terceros
              que rastreen tu comportamiento de navegación.
            </p>
          </div>

          <div>
            <h2 className="text-white text-xl font-semibold mb-3">5. Tus derechos</h2>
            <p>
              Tienes derecho a solicitar la eliminación de cualquier dato personal que hayas
              proporcionado. Para hacerlo, contáctame directamente a{' '}
              <a
                href="mailto:mauro@mauroagostinelli.dev"
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                mauro@mauroagostinelli.dev
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-white text-xl font-semibold mb-3">6. Contacto</h2>
            <p>
              Si tienes preguntas sobre esta política de privacidad, no dudes en{' '}
              <Link to="/contacto" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                contactarme
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
