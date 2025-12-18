# 📋 REQUERIMIENTOS FUNCIONALES E HISTORIAS DE USUARIO
## Academia Sigma - Página Web Informativa

---

## 📊 REQUERIMIENTOS FUNCIONALES

### RF-001: Página de Inicio
**Descripción**: Mostrar página principal con información destacada de la academia

**Funcionalidades**:
- Banner principal (Hero) con call-to-action para inscripción
- Estadísticas clave (años de experiencia, estudiantes, tasa de éxito)
- Sección de cursos destacados (mínimo 3 cursos)
- Testimonios de estudiantes exitosos
- Sección "Por qué elegirnos" con beneficios

**Prioridad**: Alta  
**Estado**: ✅ Implementado

---

### RF-002: Información Institucional
**Descripción**: Página "Nosotros" con información de la academia

**Funcionalidades**:
- Misión, visión y valores
- Historia y trayectoria
- Logros y certificaciones
- Galería de reconocimientos

**Prioridad**: Media  
**Estado**: 🚧 Pendiente

---

### RF-003: Cursos y Programas
**Descripción**: Catálogo completo de cursos disponibles

**Funcionalidades**:
- Listado de todos los cursos/ciclos
- Filtros por modalidad (presencial, virtual, híbrido)
- Filtros por nivel (básico, intermedio, avanzado, intensivo)
- Detalle de cada curso:
  - Descripción completa
  - Duración y horarios
  - Precio mensual
  - Características incluidas
  - Vacantes disponibles
  - Fecha de inicio
- Botón de inscripción por curso

**Prioridad**: Alta  
**Estado**: ✅ Implementado

---

### RF-004: Sección de Docentes
**Descripción**: Mostrar perfiles del equipo docente

**Funcionalidades**:
- Listado de docentes con foto
- Información de cada docente:
  - Nombre completo y título
  - Especialidad
  - Biografía profesional
  - Años de experiencia
  - Logros destacados
- Grid responsive

**Prioridad**: Alta  
**Estado**: ✅ Implementado

---

### RF-005: Galería Multimedia
**Descripción**: Galería de fotos y videos institucionales

**Funcionalidades**:
- Galería de imágenes organizadas por categorías:
  - Instalaciones
  - Clases
  - Eventos
  - Logros
- Videos institucionales
- Lightbox para vista ampliada
- Sistema de filtros por categoría

**Prioridad**: Media  
**Estado**: 🚧 Pendiente

---

### RF-006: Testimonios
**Descripción**: Casos de éxito de ex-alumnos

**Funcionalidades**:
- Carrusel de testimonios
- Información por testimonio:
  - Foto del estudiante
  - Nombre completo
  - Universidad donde ingresó
  - Carrera
  - Año de ingreso
  - Mensaje/experiencia
  - Calificación (estrellas)
- Navegación entre testimonios

**Prioridad**: Alta  
**Estado**: ✅ Implementado

---

### RF-007: Contacto
**Descripción**: Página de contacto con formulario y información

**Funcionalidades**:
- Formulario de contacto con campos:
  - Nombre completo (requerido)
  - Email (requerido, validado)
  - Teléfono (requerido, validado)
  - Asunto (requerido)
  - Mensaje (requerido)
- Validación en tiempo real
- Mensaje de confirmación al enviar
- Información de contacto:
  - Dirección física
  - Teléfono
  - Email
  - Horarios de atención
- Enlaces a redes sociales
- Mapa de ubicación (Google Maps)

**Prioridad**: Alta  
**Estado**: ✅ Implementado (falta integración de mapa)

---

### RF-008: Formulario de Inscripción/Pre-inscripción
**Descripción**: Formulario para captura de datos de interesados

**Funcionalidades**:
- Campos del formulario:
  - Datos personales (nombre, apellidos, DNI)
  - Datos de contacto (email, teléfono, dirección)
  - Curso de interés (selector)
  - Horario preferido
  - ¿Ha estudiado antes? (checkbox)
  - Nivel educativo actual
  - Medio por el que se enteró
- Validaciones completas
- Términos y condiciones (checkbox)
- Envío a sistema backend
- Email de confirmación automático

**Prioridad**: Alta  
**Estado**: 🚧 Pendiente

---

### RF-009: Responsive Design
**Descripción**: Adaptación a todos los dispositivos

**Funcionalidades**:
- Diseño mobile-first
- Breakpoints para tablet y desktop
- Menú hamburguesa en móviles
- Imágenes optimizadas por dispositivo
- Touch-friendly en móviles
- Navegación intuitiva en todos los tamaños

**Prioridad**: Alta  
**Estado**: ✅ Implementado

---

### RF-010: SEO y Performance
**Descripción**: Optimización para motores de búsqueda y rendimiento

**Funcionalidades**:
- Meta tags apropiados por página
- URLs amigables
- Sitemap.xml
- Robots.txt
- Schema markup (JSON-LD)
- Open Graph tags
- Twitter Cards
- Lazy loading de imágenes
- Code splitting
- Performance score >90

**Prioridad**: Alta  
**Estado**: ✅ Parcialmente implementado (falta sitemap)

---

### RF-011: Preguntas Frecuentes (FAQ)
**Descripción**: Sección de preguntas y respuestas comunes

**Funcionalidades**:
- Listado de FAQs organizadas por categoría
- Acordeón expandible/colapsable
- Buscador de preguntas
- Categorías: General, Pagos, Académico, Resultados

**Prioridad**: Media  
**Estado**: 🚧 Pendiente

---

## 👤 HISTORIAS DE USUARIO

### HU-001: Ver Información Principal
**Como**: Visitante  
**Quiero**: Ver información destacada de la academia en la página de inicio  
**Para**: Conocer rápidamente qué ofrece y decidir si me interesa

**Criterios de Aceptación**:
- ✅ Se muestra un banner atractivo con imagen y título principal
- ✅ Son visibles las estadísticas clave (años, estudiantes, tasa de éxito)
- ✅ Hay botones de acción clara (Inscríbete, Ver Cursos)
- ✅ Se muestran al menos 3 cursos destacados
- ✅ Hay una sección de testimonios visible
- ✅ El diseño es responsive

**Prioridad**: Alta  
**Sprint**: 1  
**Estado**: ✅ Completado

---

### HU-002: Conocer Cursos Disponibles
**Como**: Visitante interesado  
**Quiero**: Ver los cursos y programas disponibles  
**Para**: Elegir el que mejor se adapte a mis necesidades

**Criterios de Aceptación**:
- ✅ Lista de cursos con nombre, descripción e imagen
- ✅ Puedo ver el precio de cada curso
- ✅ Puedo filtrar por modalidad (presencial, virtual, híbrido)
- ✅ Al hacer clic en un curso veo el detalle completo
- ✅ Puedo ver horarios y duración
- ✅ Hay indicador de vacantes disponibles
- ✅ Botón de inscripción visible por curso

**Prioridad**: Alta  
**Sprint**: 1  
**Estado**: ✅ Completado

---

### HU-003: Ver Testimonios
**Como**: Visitante  
**Quiero**: Leer testimonios de ex-alumnos  
**Para**: Validar la calidad de la academia

**Criterios de Aceptación**:
- ✅ Se muestran al menos 3 testimonios destacados
- ✅ Cada testimonio incluye foto, nombre y universidad
- ✅ Puedo navegar entre testimonios (anterior/siguiente)
- ✅ Diseño visual atractivo (carrusel o cards)
- ✅ Se muestra la carrera donde ingresaron
- ✅ Calificación visible (estrellas)

**Prioridad**: Alta  
**Sprint**: 1  
**Estado**: ✅ Completado

---

### HU-004: Contactar a la Academia
**Como**: Visitante interesado  
**Quiero**: Enviar un mensaje de consulta  
**Para**: Obtener más información personalizada

**Criterios de Aceptación**:
- ✅ Formulario visible con campos: nombre, email, teléfono, asunto, mensaje
- ✅ Validación de campos obligatorios en tiempo real
- ✅ Validación de formato de email
- ✅ Mensaje de error si hay campos inválidos
- ✅ Mensaje de confirmación al enviar exitosamente
- ✅ Información de contacto visible (dirección, teléfono, email)
- ✅ Enlaces a redes sociales funcionales
- ⏳ Mapa de ubicación (pendiente)

**Prioridad**: Alta  
**Sprint**: 1  
**Estado**: ✅ Completado (excepto mapa)

---

### HU-005: Solicitar Inscripción
**Como**: Interesado  
**Quiero**: Llenar un formulario de pre-inscripción  
**Para**: Iniciar el proceso de registro

**Criterios de Aceptación**:
- ⏳ Formulario con datos personales completos
- ⏳ Selector de curso de interés
- ⏳ Selector de horario preferido
- ⏳ Validaciones apropiadas (email, teléfono, DNI)
- ⏳ Checkbox de términos y condiciones
- ⏳ Confirmación de envío con número de referencia
- ⏳ Email de confirmación automático

**Prioridad**: Alta  
**Sprint**: 2  
**Estado**: 🚧 Pendiente

---

### HU-006: Ver Instalaciones
**Como**: Visitante  
**Quiero**: Ver fotos y videos de las instalaciones  
**Para**: Conocer el ambiente de estudio

**Criterios de Aceptación**:
- ⏳ Galería de imágenes organizada por categorías
- ⏳ Categorías: Instalaciones, Clases, Eventos, Logros
- ⏳ Videos institucionales reproducibles
- ⏳ Navegación intuitiva (grid + lightbox)
- ⏳ Filtros por categoría funcionales
- ⏳ Responsive en todos los dispositivos

**Prioridad**: Media  
**Sprint**: 2  
**Estado**: 🚧 Pendiente

---

### HU-007: Conocer al Equipo Docente
**Como**: Padre de familia o estudiante  
**Quiero**: Conocer el perfil de los profesores  
**Para**: Confiar en la calidad educativa

**Criterios de Aceptación**:
- ✅ Grid de docentes con foto profesional
- ✅ Información visible: nombre, título, especialidad
- ✅ Biografía profesional de cada docente
- ✅ Años de experiencia destacados
- ✅ Logros y reconocimientos listados
- ✅ Diseño profesional y limpio
- ✅ Responsive

**Prioridad**: Alta  
**Sprint**: 1  
**Estado**: ✅ Completado

---

### HU-008: Navegar desde Móvil
**Como**: Visitante desde smartphone  
**Quiero**: Que la página se vea bien en mi dispositivo  
**Para**: Navegar cómodamente

**Criterios de Aceptación**:
- ✅ Diseño 100% responsive
- ✅ Menú hamburguesa funcional en móviles
- ✅ Imágenes optimizadas para móvil
- ✅ Botones de fácil acceso (mínimo 44x44px)
- ✅ Texto legible sin zoom
- ✅ Formularios utilizables en móvil
- ✅ Velocidad de carga < 3 segundos

**Prioridad**: Alta  
**Sprint**: 1  
**Estado**: ✅ Completado

---

### HU-009: Conocer la Historia de la Academia
**Como**: Visitante  
**Quiero**: Conocer la historia, misión y visión de la academia  
**Para**: Entender sus valores y trayectoria

**Criterios de Aceptación**:
- ⏳ Página "Nosotros" accesible desde menú
- ⏳ Sección de historia con timeline
- ⏳ Misión y visión claramente definidas
- ⏳ Valores institucionales
- ⏳ Logros y reconocimientos
- ⏳ Diseño atractivo y profesional

**Prioridad**: Media  
**Sprint**: 2  
**Estado**: 🚧 Pendiente

---

### HU-010: Resolver Dudas Frecuentes
**Como**: Visitante con dudas  
**Quiero**: Encontrar respuestas a preguntas frecuentes  
**Para**: Resolver mis dudas rápidamente sin contactar

**Criterios de Aceptación**:
- ⏳ Página FAQ accesible
- ⏳ Preguntas organizadas por categoría
- ⏳ Acordeón expandible/colapsable
- ⏳ Buscador de preguntas funcional
- ⏳ Al menos 10 preguntas frecuentes
- ⏳ Opción de contactar si no encuentro respuesta

**Prioridad**: Media  
**Sprint**: 2  
**Estado**: 🚧 Pendiente

---

## 📈 MÉTRICAS DE ÉXITO

### Técnicas
- ✅ Performance Score (Lighthouse): >90
- ✅ Accesibilidad Score: >90
- ✅ SEO Score: >90
- ✅ Best Practices Score: >90
- ✅ Tiempo de carga: <3 segundos
- ✅ Mobile Friendly: 100%

### Negocio
- Tasa de conversión de visitantes a pre-inscritos: >5%
- Tiempo promedio en el sitio: >3 minutos
- Páginas por sesión: >4
- Tasa de rebote: <40%
- Formularios completados: >10 por semana

---

## 🎯 ROADMAP

### Sprint 1 (Completado) ✅
- Página de inicio
- Catálogo de cursos
- Perfiles de docentes
- Página de contacto
- Responsive design
- SEO básico

### Sprint 2 (Próximo) 🚧
- Página "Nosotros"
- Galería multimedia
- Formulario de inscripción
- FAQ
- Integración de mapa
- Analytics

### Sprint 3 (Futuro) 📅
- Blog/Noticias
- Sistema de notificaciones
- Chat en vivo
- Integración con backend
- Optimizaciones avanzadas
- A/B Testing

---

**Fecha de creación**: 18 de diciembre de 2025  
**Última actualización**: 18 de diciembre de 2025  
**Versión**: 1.0