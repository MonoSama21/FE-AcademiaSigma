import { Course, Teacher, Testimonial, Stats, GalleryItem, FAQ } from "@/types";

export const stats: Stats = {
  yearsOfExperience: 15,
  studentsEnrolled: 5000,
  successRate: 92,
  universities: 25,
};

export const courses: Course[] = [
  {
    id: "1",
    title: "Ciclo Regular Anual",
    description: "Preparación integral para el examen de admisión con 10 meses de duración. Incluye todas las materias del prospecto universitario con metodología comprobada.",
    shortDescription: "Preparación completa de 10 meses para tu ingreso universitario",
    duration: "10 meses",
    schedule: "Lunes a Viernes 3:00 PM - 7:00 PM",
    modality: "presencial",
    price: 350,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800",
    features: [
      "Material de estudio completo",
      "Simulacros semanales",
      "Asesoría personalizada",
      "Plataforma virtual 24/7",
      "Biblioteca física y digital"
    ],
    startDate: "2025-03-01",
    availableSlots: 45,
    level: "basico",
  },
  {
    id: "2",
    title: "Ciclo Semestral Intensivo",
    description: "Programa intensivo de 6 meses con clases diarias enfocado en los temas más importantes del examen de admisión.",
    shortDescription: "Programa intensivo de 6 meses",
    duration: "6 meses",
    schedule: "Lunes a Sábado 4:00 PM - 8:00 PM",
    modality: "hibrido",
    price: 450,
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800",
    features: [
      "Clases intensivas diarias",
      "Simulacros tipo examen",
      "Talleres de resolución",
      "Acceso a clases grabadas",
      "Grupos reducidos"
    ],
    startDate: "2025-02-15",
    availableSlots: 30,
    level: "intermedio",
  },
  {
    id: "3",
    title: "Ciclo Vacacional",
    description: "Aprovecha tus vacaciones para adelantar o reforzar conocimientos. Ideal para estudiantes de 4to y 5to de secundaria.",
    shortDescription: "Curso de verano - Enero y Febrero",
    duration: "2 meses",
    schedule: "Lunes a Viernes 9:00 AM - 1:00 PM",
    modality: "presencial",
    price: 280,
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800",
    features: [
      "Horario matutino",
      "Cursos básicos y avanzados",
      "Orientación vocacional",
      "Certificado de participación"
    ],
    startDate: "2025-01-15",
    availableSlots: 60,
    level: "basico",
  },
  {
    id: "4",
    title: "Ciclo Pre-Admisión",
    description: "Últimas 8 semanas antes del examen. Repaso intensivo y estrategias de resolución de exámenes.",
    shortDescription: "Preparación final de 8 semanas",
    duration: "8 semanas",
    schedule: "Lunes a Domingo 2:00 PM - 9:00 PM",
    modality: "presencial",
    price: 550,
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800",
    features: [
      "Simulacros diarios",
      "Resolución de exámenes anteriores",
      "Técnicas anti-estrés",
      "Seguimiento personalizado",
      "Clases magistrales"
    ],
    startDate: "2025-01-20",
    availableSlots: 25,
    level: "intensivo",
  },
];

export const teachers: Teacher[] = [
  {
    id: "1",
    name: "Dr. Carlos Mendoza",
    title: "Docente de Matemáticas",
    specialty: "Álgebra y Geometría",
    bio: "Doctor en Matemáticas con 12 años de experiencia en preparación preuniversitaria. Especialista en metodologías innovadoras para la enseñanza.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    experience: "12 años",
    achievements: [
      "95% de ingresantes en UNMSM",
      "Autor de 3 libros de matemáticas",
      "Ex docente de la Universidad Nacional"
    ],
  },
  {
    id: "2",
    name: "Mg. Ana Flores",
    title: "Docente de Comunicación",
    specialty: "Razonamiento Verbal y Lengua",
    bio: "Magíster en Lingüística con pasión por la enseñanza. Desarrolla métodos efectivos para comprensión lectora y redacción.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
    experience: "10 años",
    achievements: [
      "Metodología propia de comprensión lectora",
      "90% de aprobación en exámenes",
      "Capacitadora nacional de docentes"
    ],
  },
  {
    id: "3",
    name: "Lic. Roberto Vega",
    title: "Docente de Ciencias",
    specialty: "Física y Química",
    bio: "Licenciado en Física con amplia experiencia en olimpiadas científicas y preparación universitaria.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    experience: "8 años",
    achievements: [
      "Entrenador de olimpiadas científicas",
      "88% de ingresantes en universidades top",
      "Investigador en física aplicada"
    ],
  },
  {
    id: "4",
    name: "Lic. María González",
    title: "Docente de Historia",
    specialty: "Historia del Perú y Universal",
    bio: "Historiadora apasionada con don para hacer la historia entretenida y memorable para los estudiantes.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    experience: "9 años",
    achievements: [
      "Métodos mnemotécnicos innovadores",
      "Material didáctico premiado",
      "Conferenciasta nacional"
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Juan Pérez Rodríguez",
    university: "Universidad Nacional Mayor de San Marcos",
    career: "Ingeniería de Sistemas",
    year: 2024,
    message: "Gracias a Academia Sigma logré ingresar a San Marcos en mi primer intento. Los profesores son excelentes y la metodología realmente funciona.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    rating: 5,
  },
  {
    id: "2",
    name: "María Gonzales Torres",
    university: "Pontificia Universidad Católica del Perú",
    career: "Medicina Humana",
    year: 2024,
    message: "La preparación fue integral y me sentí segura el día del examen. Los simulacros fueron clave para mi ingreso. ¡Totalmente recomendado!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    rating: 5,
  },
  {
    id: "3",
    name: "Carlos Ramirez Silva",
    university: "Universidad Nacional de Ingeniería",
    career: "Ingeniería Civil",
    year: 2023,
    message: "El nivel de enseñanza es muy alto. Los profesores te preparan no solo para el examen sino para la vida universitaria.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400",
    rating: 5,
  },
  {
    id: "4",
    name: "Ana Mendoza Flores",
    university: "Universidad Nacional Agraria La Molina",
    career: "Ingeniería Ambiental",
    year: 2023,
    message: "La atención personalizada y el seguimiento constante fueron determinantes en mi preparación. Ingresé entre los primeros puestos.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400",
    rating: 5,
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    type: "image",
    url: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200",
    title: "Aulas Modernas",
    description: "Salones equipados con tecnología de punta",
    category: "instalaciones",
  },
  {
    id: "2",
    type: "image",
    url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200",
    title: "Biblioteca",
    description: "Amplia biblioteca con material actualizado",
    category: "instalaciones",
  },
  {
    id: "3",
    type: "image",
    url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200",
    title: "Clases Interactivas",
    description: "Metodología participativa y dinámica",
    category: "clases",
  },
  {
    id: "4",
    type: "image",
    url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200",
    title: "Trabajo en Equipo",
    description: "Fomentamos el aprendizaje colaborativo",
    category: "clases",
  },
  {
    id: "5",
    type: "image",
    url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200",
    title: "Ceremonia de Ingresantes",
    description: "Celebrando los logros de nuestros estudiantes",
    category: "eventos",
  },
  {
    id: "6",
    type: "image",
    url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200",
    title: "Charlas Motivacionales",
    description: "Eventos con profesionales exitosos",
    category: "eventos",
  },
];

export const faqs: FAQ[] = [
  {
    id: "1",
    question: "¿Cuál es el horario de clases?",
    answer: "Tenemos diferentes horarios según el ciclo. El ciclo regular es de lunes a viernes de 3:00 PM a 7:00 PM. También ofrecemos horarios matutinos en vacaciones y fines de semana.",
    category: "general",
  },
  {
    id: "2",
    question: "¿Ofrecen clases virtuales?",
    answer: "Sí, contamos con modalidad presencial, virtual e híbrida. Todas las clases presenciales se graban y están disponibles en nuestra plataforma 24/7.",
    category: "general",
  },
  {
    id: "3",
    question: "¿Cuál es el costo de los cursos?",
    answer: "Los precios varían según el ciclo: Regular Anual S/350, Semestral S/450, Vacacional S/280, y Pre-Admisión S/550 mensual. Ofrecemos descuentos por pago adelantado y hermanos.",
    category: "pagos",
  },
  {
    id: "4",
    question: "¿Qué incluye la matrícula?",
    answer: "La matrícula incluye: material de estudio completo, acceso a plataforma virtual, simulacros semanales, biblioteca física y digital, y asesoría personalizada.",
    category: "general",
  },
  {
    id: "5",
    question: "¿Realizan simulacros de examen?",
    answer: "Sí, realizamos simulacros semanales con el mismo formato del examen de admisión de las principales universidades. Los resultados se entregan con retroalimentación personalizada.",
    category: "academico",
  },
  {
    id: "6",
    question: "¿Cuál es su tasa de ingreso?",
    answer: "Nuestra tasa de ingreso es del 92% en las principales universidades del país. Esto incluye UNMSM, PUCP, UNI, UNALM, entre otras.",
    category: "resultados",
  },
];
