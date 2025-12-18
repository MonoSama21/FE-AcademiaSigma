'use client';

import { useState } from 'react';
import Image from 'next/image';
import { testimonials } from '@/data/mockData';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonios" className="py-20 bg-gray-900 text-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
            Historias de Éxito
          </h2>
          <p className="text-lg text-gray-300">
            Conoce las experiencias de nuestros estudiantes que lograron su objetivo
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-2xl p-8 md:p-12 relative">
            <FaQuoteLeft className="text-5xl text-primary-500 opacity-20 absolute top-8 left-8" />
            
            <div className="relative z-10">
              {/* Testimonial Content */}
              <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
                <div className="relative w-32 h-32 rounded-full overflow-hidden flex-shrink-0 ring-4 ring-primary-500">
                  <Image
                    src={currentTestimonial.image}
                    alt={currentTestimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <div className="flex justify-center md:justify-start gap-1 mb-3">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-accent-400" />
                    ))}
                  </div>
                  <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-6">
                    "{currentTestimonial.message}"
                  </p>
                  <div>
                    <div className="font-heading font-bold text-xl text-white mb-1">
                      {currentTestimonial.name}
                    </div>
                    <div className="text-primary-400 font-medium mb-1">
                      {currentTestimonial.career}
                    </div>
                    <div className="text-gray-400 text-sm">
                      {currentTestimonial.university} • {currentTestimonial.year}
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-center items-center gap-4">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 bg-primary-600 hover:bg-primary-700 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Anterior testimonio"
                >
                  <FaChevronLeft />
                </button>
                
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentIndex ? 'bg-primary-500 w-8' : 'bg-gray-600'
                      }`}
                      aria-label={`Ir a testimonio ${index + 1}`}
                    />
                  ))}
                </div>
                
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 bg-primary-600 hover:bg-primary-700 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Siguiente testimonio"
                >
                  <FaChevronRight />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {testimonials.slice(0, 3).map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-primary-500 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-primary-400">{testimonial.university}</div>
                </div>
              </div>
              <p className="text-gray-300 text-sm line-clamp-3">
                "{testimonial.message}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
