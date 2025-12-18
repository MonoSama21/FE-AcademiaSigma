import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { courses } from '@/data/mockData';
import { FaClock, FaCalendar, FaMapMarkerAlt, FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { formatCurrency } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Cursos de Preparación | Academia Sigma',
  description: 'Explora nuestros ciclos de preparación preuniversitaria. Encuentra el curso perfecto para tu ingreso universitario.',
};

export default function CursosPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white pt-32 pb-16">
        <div className="container-custom text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Nuestros Cursos de Preparación
          </h1>
          <p className="text-lg text-primary-100 max-w-2xl mx-auto">
            Programas diseñados para garantizar tu ingreso a la universidad de tus sueños
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                {/* Course Image */}
                <div className="relative h-64">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-primary-600 text-white px-4 py-2 rounded-full text-lg font-bold">
                    {formatCurrency(course.price)}/mes
                  </div>
                  <div className="absolute top-4 left-4 bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-semibold capitalize">
                    {course.modality}
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      course.level === 'basico' ? 'bg-green-100 text-green-700' :
                      course.level === 'intermedio' ? 'bg-blue-100 text-blue-700' :
                      course.level === 'avanzado' ? 'bg-purple-100 text-purple-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {course.level.toUpperCase()}
                    </span>
                    <span className="text-sm text-gray-600">
                      {course.availableSlots} vacantes disponibles
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-2xl text-gray-900 mb-3">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {course.description}
                  </p>

                  {/* Course Info */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-gray-700">
                      <FaClock className="text-primary-600" />
                      <span><strong>Duración:</strong> {course.duration}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <FaCalendar className="text-primary-600" />
                      <span><strong>Horario:</strong> {course.schedule}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <FaMapMarkerAlt className="text-primary-600" />
                      <span className="capitalize"><strong>Modalidad:</strong> {course.modality}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Incluye:</h4>
                    <ul className="space-y-2">
                      {course.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                          <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-3">
                    <Link
                      href="/inscripcion"
                      className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg font-semibold text-center transition-colors"
                    >
                      Inscribirme
                    </Link>
                    <Link
                      href="/contacto"
                      className="flex items-center justify-center gap-2 px-6 border-2 border-primary-600 text-primary-600 hover:bg-primary-50 py-3 rounded-lg font-semibold transition-colors"
                    >
                      Más Info
                      <FaArrowRight />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-4">
            ¿No estás seguro qué curso elegir?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Contáctanos y te ayudaremos a encontrar el programa perfecto para tus necesidades
          </p>
          <Link
            href="/contacto"
            className="inline-block bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
          >
            Contactar un Asesor
          </Link>
        </div>
      </section>
    </>
  );
}
