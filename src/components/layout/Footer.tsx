import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const footerLinks = {
  cursos: [
    { name: 'Ciclo Regular', href: '/cursos/ciclo-regular' },
    { name: 'Ciclo Intensivo', href: '/cursos/ciclo-intensivo' },
    { name: 'Ciclo Vacacional', href: '/cursos/ciclo-vacacional' },
    { name: 'Pre-Admisión', href: '/cursos/pre-admision' },
  ],
  institucional: [
    { name: 'Nosotros', href: '/nosotros' },
    { name: 'Nuestros Docentes', href: '/docentes' },
    { name: 'Testimonios', href: '/#testimonios' },
    { name: 'Galería', href: '/galeria' },
  ],
  ayuda: [
    { name: 'Preguntas Frecuentes', href: '/faq' },
    { name: 'Proceso de Inscripción', href: '/inscripcion' },
    { name: 'Términos y Condiciones', href: '/terminos' },
    { name: 'Política de Privacidad', href: '/privacidad' },
  ],
};

const socialLinks = [
  { icon: FaFacebookF, href: 'https://facebook.com', label: 'Facebook' },
  { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: FaYoutube, href: 'https://youtube.com', label: 'YouTube' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                Σ
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-white">Academia SIGMA</span>
                <span className="text-xs text-gray-400">Excelencia Académica</span>
              </div>
            </div>
            <p className="text-sm mb-4">
              Líderes en preparación preuniversitaria con 15 años de experiencia formando a los mejores estudiantes del país.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
                >
                  <social.icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Cursos Column */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Nuestros Cursos</h3>
            <ul className="space-y-2">
              {footerLinks.cursos.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institucional Column */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Institucional</h3>
            <ul className="space-y-2">
              {footerLinks.institucional.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Contáctanos</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary-500 mt-1 flex-shrink-0" />
                <span className="text-sm">
                  Av. Universitaria 1234<br />
                  Lima, Perú
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-primary-500 flex-shrink-0" />
                <a href="tel:+51987654321" className="text-sm hover:text-primary-400">
                  +51 987 654 321
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-primary-500 flex-shrink-0" />
                <a href="mailto:contacto@academiasigma.edu.pe" className="text-sm hover:text-primary-400">
                  contacto@academiasigma.edu.pe
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© {currentYear} Academia Sigma. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              {footerLinks.ayuda.slice(2).map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-primary-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
