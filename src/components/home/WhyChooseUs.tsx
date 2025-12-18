import { FaChalkboardTeacher, FaBook, FaLaptop, FaCertificate, FaUsers, FaChartLine } from 'react-icons/fa';

const features = [
  {
    icon: FaChalkboardTeacher,
    title: 'Docentes Calificados',
    description: 'Profesores con amplia experiencia universitaria y pedagogía especializada en preparación preuniversitaria.',
  },
  {
    icon: FaBook,
    title: 'Material Actualizado',
    description: 'Libros, separatas y recursos didácticos constantemente actualizados según los últimos prospectos.',
  },
  {
    icon: FaLaptop,
    title: 'Plataforma Virtual',
    description: 'Acceso 24/7 a clases grabadas, material digital y simulacros en línea desde cualquier dispositivo.',
  },
  {
    icon: FaCertificate,
    title: 'Simulacros Constantes',
    description: 'Exámenes tipo admisión cada semana con retroalimentación personalizada y análisis de resultados.',
  },
  {
    icon: FaUsers,
    title: 'Grupos Reducidos',
    description: 'Máximo 30 alumnos por aula para garantizar atención personalizada y seguimiento individual.',
  },
  {
    icon: FaChartLine,
    title: 'Seguimiento Académico',
    description: 'Informes periódicos de avance, identificación de áreas débiles y plan de mejora personalizado.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-4">
            ¿Por Qué Elegir Academia Sigma?
          </h2>
          <p className="text-lg text-gray-600">
            Contamos con las mejores herramientas y metodologías para garantizar tu éxito
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-100 rounded-xl mb-4 group-hover:bg-primary-600 transition-colors">
                <feature.icon className="text-2xl text-primary-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="font-heading font-bold text-2xl md:text-3xl mb-4">
            ¿Listo para Comenzar tu Preparación?
          </h3>
          <p className="text-lg text-primary-100 mb-6 max-w-2xl mx-auto">
            No dejes tu futuro al azar. Únete a miles de estudiantes que han logrado su objetivo con nosotros.
          </p>
          <a
            href="/contacto"
            className="inline-block bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105"
          >
            Contáctanos Ahora
          </a>
        </div>
      </div>
    </section>
  );
}
