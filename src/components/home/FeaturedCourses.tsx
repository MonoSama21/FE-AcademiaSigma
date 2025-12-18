import Link from 'next/link';
import Image from 'next/image';
import { courses } from '@/data/mockData';
import { FaClock, FaCalendar, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import { formatCurrency } from '@/lib/utils';

export default function FeaturedCourses() {
  const featuredCourses = courses.slice(0, 3);

  return (
    <section className="py-20">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-4">
            Nuestros Cursos de Preparación
          </h2>
          <p className="text-lg text-gray-600">
            Elige el ciclo que mejor se adapte a tus necesidades y objetivos académicos
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Course Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {formatCurrency(course.price)}/mes
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {course.shortDescription}
                </p>

                {/* Course Info */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FaClock className="text-primary-600" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FaCalendar className="text-primary-600" />
                    <span>{course.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FaMapMarkerAlt className="text-primary-600" />
                    <span className="capitalize">{course.modality}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  href={`/cursos/${course.id}`}
                  className="flex items-center justify-center gap-2 w-full bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg font-semibold transition-colors group"
                >
                  Ver Detalles
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            href="/cursos"
            className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
          >
            Ver Todos los Cursos
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
