import type { Metadata } from 'next';
import Image from 'next/image';
import { teachers } from '@/data/mockData';
import { FaGraduationCap, FaTrophy } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Nuestros Docentes | Academia Sigma',
  description: 'Conoce a nuestro equipo de docentes altamente calificados con amplia experiencia en preparación preuniversitaria.',
};

export default function DocentesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white pt-32 pb-16">
        <div className="container-custom text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Nuestro Equipo Docente
          </h1>
          <p className="text-lg text-primary-100 max-w-2xl mx-auto">
            Profesionales altamente calificados comprometidos con tu éxito académico
          </p>
        </div>
      </section>

      {/* Teachers Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teachers.map((teacher) => (
              <div
                key={teacher.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
              >
                {/* Teacher Image */}
                <div className="relative h-80 overflow-hidden bg-gray-200">
                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Teacher Info */}
                <div className="p-6">
                  <h3 className="font-heading font-bold text-2xl text-gray-900 mb-2">
                    {teacher.name}
                  </h3>
                  <div className="flex items-center gap-2 text-primary-600 font-semibold mb-1">
                    <FaGraduationCap />
                    <span>{teacher.title}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{teacher.specialty}</p>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {teacher.bio}
                  </p>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                      <FaTrophy className="text-accent-500" />
                      <span className="font-semibold">{teacher.experience} de experiencia</span>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 text-sm">Logros Destacados:</h4>
                      <ul className="space-y-1">
                        {teacher.achievements.map((achievement, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                            <span className="text-primary-600 mt-1">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="container-custom text-center">
          <h2 className="font-heading font-bold text-3xl mb-4">
            ¿Quieres ser parte de nuestro equipo?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Si eres un profesional apasionado por la enseñanza y quieres formar parte de la mejor academia, envíanos tu CV
          </p>
          <a
            href="mailto:rrhh@academiasigma.edu.pe"
            className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
          >
            Enviar Postulación
          </a>
        </div>
      </section>
    </>
  );
}
