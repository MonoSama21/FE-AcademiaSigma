import Link from 'next/link';
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa';

export default function CallToAction() {
  return (
    <section className="py-20">
      <div className="container-custom">
        <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 rounded-3xl overflow-hidden relative">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }} />
          </div>

          <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center text-white">
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
              ¡Inicia Tu Camino al Éxito Hoy!
            </h2>
            <p className="text-lg md:text-xl text-primary-100 mb-10 max-w-3xl mx-auto">
              Más de 5,000 estudiantes han confiado en nosotros para alcanzar sus metas. 
              No esperes más y comienza tu preparación con los mejores.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/inscripcion"
                className="inline-flex items-center gap-3 bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-xl"
              >
                Inscríbete Ahora
                <FaArrowRight />
              </Link>
              
              <a
                href="https://wa.me/51987654321"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-xl"
              >
                <FaWhatsapp className="text-2xl" />
                Escríbenos por WhatsApp
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-3xl font-bold text-accent-400 mb-2">100%</div>
                <div className="text-sm">Garantía de Calidad</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-3xl font-bold text-accent-400 mb-2">24/7</div>
                <div className="text-sm">Acceso a Plataforma</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-3xl font-bold text-accent-400 mb-2">15+</div>
                <div className="text-sm">Años de Experiencia</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
