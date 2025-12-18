# 🎓 Academia Sigma - Página Web Informativa

Página web informativa para Academia Preuniversitaria Sigma. Construida con Next.js 14, TypeScript y Tailwind CSS.

## 📋 Descripción del Proyecto

Este es el frontend informativo de Academia Sigma, diseñado para proporcionar información sobre cursos, docentes, testimonios y permitir el contacto con potenciales estudiantes.

## ✨ Características Principales

- 🏠 **Página de Inicio**: Hero section, estadísticas, cursos destacados y testimonios
- 📚 **Catálogo de Cursos**: Información detallada de todos los programas disponibles
- 👨‍🏫 **Equipo Docente**: Perfiles completos de los profesores
- 📞 **Contacto**: Formulario de contacto con validación
- 📱 **Diseño Responsive**: Optimizado para móviles, tablets y desktop
- ⚡ **Performance Optimizada**: Carga rápida y SEO friendly
- 🎨 **UI Moderna**: Diseño atractivo con animaciones suaves

## 🛠️ Tecnologías Utilizadas

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Formularios**: React Hook Form + Zod
- **Iconos**: React Icons
- **Animaciones**: Framer Motion
- **Linting**: ESLint

## 📁 Estructura del Proyecto

```
FE-AcademiaSigma/
├── src/
│   ├── app/                    # Páginas (App Router)
│   │   ├── layout.tsx         # Layout principal
│   │   ├── page.tsx           # Página de inicio
│   │   ├── cursos/            # Página de cursos
│   │   ├── docentes/          # Página de docentes
│   │   └── contacto/          # Página de contacto
│   ├── components/            # Componentes reutilizables
│   │   ├── layout/            # Header, Footer
│   │   ├── home/              # Componentes del home
│   │   └── forms/             # Formularios
│   ├── data/                  # Datos mock
│   ├── lib/                   # Utilidades
│   ├── types/                 # Definiciones TypeScript
│   └── styles/                # Estilos globales
├── public/                    # Archivos estáticos
└── package.json
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js 18+ 
- npm 9+ o yarn

### Pasos de Instalación

1. **Instalar dependencias**:
```bash
npm install
```

2. **Configurar variables de entorno**:
```bash
cp .env.example .env.local
```

Edita `.env.local` con tus valores:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_CONTACT_EMAIL=contacto@academiasigma.edu.pe
```

3. **Ejecutar en modo desarrollo**:
```bash
npm run dev
```

4. **Abrir en el navegador**:
```
http://localhost:3000
```

## 📜 Scripts Disponibles

```bash
# Modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Iniciar servidor de producción
npm start

# Ejecutar linter
npm run lint

# Verificar tipos TypeScript
npm run type-check
```

## 🎨 Páginas Implementadas

### ✅ Completadas

- [x] **Inicio** (`/`) - Hero, estadísticas, cursos destacados, testimonios
- [x] **Cursos** (`/cursos`) - Listado completo de cursos con detalles
- [x] **Docentes** (`/docentes`) - Perfiles del equipo docente
- [x] **Contacto** (`/contacto`) - Formulario de contacto e información

### 🚧 Por Implementar

- [ ] **Nosotros** (`/nosotros`) - Historia, misión, visión
- [ ] **Galería** (`/galeria`) - Fotos y videos institucionales
- [ ] **Inscripción** (`/inscripcion`) - Formulario de pre-inscripción
- [ ] **FAQ** (`/faq`) - Preguntas frecuentes

## 📊 Requerimientos Funcionales Implementados

### RF-001: Página de Inicio ✅
- Banner principal con call-to-action
- Estadísticas clave
- Cursos destacados
- Testimonios de estudiantes

### RF-003: Cursos y Programas ✅
- Listado de cursos con filtros
- Detalles completos de cada curso
- Información de horarios y precios

### RF-004: Sección de Docentes ✅
- Perfiles de profesores
- Experiencia y logros

### RF-007: Contacto ✅
- Formulario con validación
- Información de ubicación
- Horarios de atención

### RF-009: Responsive Design ✅
- Adaptación a todos los dispositivos
- Menú hamburguesa en móviles

## 🔧 Personalización

### Colores del Tema

Edita `tailwind.config.ts` para cambiar los colores:

```typescript
colors: {
  primary: { ... },    // Azul - Color principal
  secondary: { ... },  // Púrpura - Color secundario
  accent: { ... },     // Naranja - Color de acento
}
```

### Datos Mock

Los datos de ejemplo están en `src/data/mockData.ts`. Cuando tengas el backend listo, reemplaza estos datos con llamadas a la API.

## 🌐 Integración con Backend

Para conectar con el backend de microservicios:

1. Configura la URL del API en `.env.local`
2. Crea servicios API en `src/lib/api.ts`
3. Reemplaza los datos mock con llamadas reales

Ejemplo:
```typescript
// src/lib/api.ts
export async function getCourses() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/courses`);
  return res.json();
}
```

## 🚀 Deployment

### Vercel (Recomendado)

1. Conecta tu repositorio en [Vercel](https://vercel.com)
2. Configura las variables de entorno
3. Deploy automático con cada push

### Otros Servicios

- **Netlify**: Soporta Next.js
- **AWS Amplify**: Full stack hosting
- **Docker**: Usa el Dockerfile incluido

## 📝 Próximos Pasos

1. **Integración con Backend**: Conectar con API de microservicios
2. **Sistema de Autenticación**: Para futura integración con backoffice
3. **Optimización de Imágenes**: Implementar CDN
4. **Analytics**: Integrar Google Analytics
5. **SEO Avanzado**: Sitemap, schema markup

## 🤝 Contribución

Este proyecto es parte del sistema completo de Academia Sigma que incluye:
- **FE-Web**: Esta página informativa
- **FE-Backoffice**: Panel de administración (próximamente)
- **Backend**: Microservicios (próximamente)

## 📧 Contacto

- **Email**: contacto@academiasigma.edu.pe
- **Teléfono**: +51 987 654 321

---

Desarrollado con ❤️ para Academia Sigma
