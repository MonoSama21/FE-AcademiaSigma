import Link from 'next/link';
import { FaGraduationCap, FaChartLine, FaUsers, FaAward } from 'react-icons/fa';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white pt-32 pb-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <FaAward className="text-accent-400" />
              <span className="text-sm font-medium">15 años de experiencia</span>
            </div>
            
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
              Tu Futuro Universitario 
              <span className="block text-accent-400">Empieza Aquí</span>
            </h1>
            
            <p className="text-lg md:text-xl text-primary-100 mb-8 max-w-xl">
              Preparación preuniversitaria de excelencia con metodología comprobada y los mejores docentes del país.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/inscripcion"
                className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-lg font-semibold text-center transition-all transform hover:scale-105 shadow-lg"
              >
                Inscríbete Ahora
              </Link>
              <Link
                href="/cursos"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-lg font-semibold text-center transition-all"
              >
                Ver Cursos
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-accent-400 mb-1">92%</div>
                <div className="text-sm text-primary-200">Tasa de Ingreso</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent-400 mb-1">5000+</div>
                <div className="text-sm text-primary-200">Estudiantes</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent-400 mb-1">25+</div>
                <div className="text-sm text-primary-200">Universidades</div>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="grid grid-cols-2 gap-4 animate-slide-up">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all">
              <FaGraduationCap className="text-4xl text-accent-400 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Docentes Expertos</h3>
              <p className="text-sm text-primary-100">Profesionales con amplia experiencia universitaria</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all mt-8">
              <FaChartLine className="text-4xl text-accent-400 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Metodología Efectiva</h3>
              <p className="text-sm text-primary-100">Sistema probado con resultados garantizados</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all -mt-8">
              <FaUsers className="text-4xl text-accent-400 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Grupos Reducidos</h3>
              <p className="text-sm text-primary-100">Atención personalizada para cada estudiante</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all">
              <FaAward className="text-4xl text-accent-400 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Resultados Comprobados</h3>
              <p className="text-sm text-primary-100">Miles de ingresantes año tras año</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
