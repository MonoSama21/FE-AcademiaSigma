# 🏗️ Arquitectura del Proyecto - Academia Sigma

## 📊 Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js 14)                    │
│                  FE-AcademiaSigma (Puerto 3000)             │
└─────────────────────────────────────────────────────────────┘
                              │
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│  Página Web   │    │  Backoffice   │    │   Backend     │
│  Informativa  │    │  (Próximo)    │    │ Microservicios│
│  (Este repo)  │    │               │    │  (Próximo)    │
└───────────────┘    └───────────────┘    └───────────────┘
```

## 🎯 Arquitectura de la Aplicación Actual

### Capa de Presentación (UI)
```
┌──────────────────────────────────────┐
│         Components Layer             │
│  ┌────────────┐  ┌────────────┐     │
│  │   Layout   │  │    Home    │     │
│  │  - Header  │  │   - Hero   │     │
│  │  - Footer  │  │   - Stats  │     │
│  └────────────┘  │   - Cursos │     │
│                  │   - etc.   │     │
│  ┌────────────┐  └────────────┘     │
│  │   Forms    │                      │
│  │ - Contact  │                      │
│  └────────────┘                      │
└──────────────────────────────────────┘
```

### Capa de Routing (Next.js App Router)
```
┌──────────────────────────────────────┐
│          App Router (src/app)        │
│                                      │
│  /              → page.tsx (Home)   │
│  /cursos        → cursos/page.tsx   │
│  /docentes      → docentes/page.tsx │
│  /contacto      → contacto/page.tsx │
│  /nosotros      → (Pendiente)       │
│  /galeria       → (Pendiente)       │
│  /inscripcion   → (Pendiente)       │
└──────────────────────────────────────┘
```

### Capa de Datos (Actual: Mock Data)
```
┌──────────────────────────────────────┐
│         Data Layer (Mock)            │
│  src/data/mockData.ts                │
│                                      │
│  - courses[]                         │
│  - teachers[]                        │
│  - testimonials[]                    │
│  - stats{}                           │
│  - galleryItems[]                    │
│  - faqs[]                            │
└──────────────────────────────────────┘
```

### Capa de Utilidades
```
┌──────────────────────────────────────┐
│        Utilities Layer               │
│  src/lib/utils.ts                    │
│                                      │
│  - cn() - Class names merge          │
│  - formatCurrency()                  │
│  - formatDate()                      │
│  - slugify()                         │
└──────────────────────────────────────┘
```

## 🔄 Flujo de Datos Actual (Mock)

```
┌─────────┐     ┌──────────┐     ┌────────────┐     ┌──────┐
│ Usuario │ --> │  Página  │ --> │ Componente │ --> │ Mock │
│         │     │  (Route) │     │            │     │ Data │
└─────────┘     └──────────┘     └────────────┘     └──────┘
                                         │
                                         │
                                         ▼
                                  ┌────────────┐
                                  │ Renderiza  │
                                  │    UI      │
                                  └────────────┘
```

## 🔮 Flujo de Datos Futuro (Con Backend)

```
┌─────────┐     ┌──────────┐     ┌──────────┐     ┌─────────┐
│ Usuario │ --> │  Página  │ --> │   API    │ --> │ Backend │
│         │     │  (Route) │     │ Service  │     │   API   │
└─────────┘     └──────────┘     └──────────┘     └─────────┘
                                         │
                                         │
                                         ▼
                                  ┌────────────┐
                                  │ Componente │
                                  │ + Datos    │
                                  └────────────┘
```

## 📦 Estructura de Carpetas Detallada

```
FE-AcademiaSigma/
│
├── src/
│   ├── app/                          # Rutas de la aplicación
│   │   ├── layout.tsx               # Layout principal con Header/Footer
│   │   ├── page.tsx                 # Página de inicio
│   │   ├── globals.css              # Estilos globales
│   │   │
│   │   ├── cursos/                  # Ruta /cursos
│   │   │   └── page.tsx            # Página de cursos
│   │   │
│   │   ├── docentes/                # Ruta /docentes
│   │   │   └── page.tsx            # Página de docentes
│   │   │
│   │   └── contacto/                # Ruta /contacto
│   │       └── page.tsx            # Página de contacto
│   │
│   ├── components/                  # Componentes reutilizables
│   │   ├── layout/                 # Componentes de layout
│   │   │   ├── Header.tsx         # Navegación principal
│   │   │   └── Footer.tsx         # Pie de página
│   │   │
│   │   ├── home/                   # Componentes del home
│   │   │   ├── Hero.tsx           # Banner principal
│   │   │   ├── Stats.tsx          # Estadísticas
│   │   │   ├── FeaturedCourses.tsx # Cursos destacados
│   │   │   ├── WhyChooseUs.tsx    # Beneficios
│   │   │   ├── Testimonials.tsx   # Testimonios
│   │   │   └── CallToAction.tsx   # CTA final
│   │   │
│   │   └── forms/                  # Formularios
│   │       └── ContactForm.tsx    # Formulario de contacto
│   │
│   ├── data/                        # Datos de la aplicación
│   │   └── mockData.ts             # Datos de ejemplo
│   │
│   ├── lib/                         # Utilidades
│   │   └── utils.ts                # Funciones auxiliares
│   │
│   └── types/                       # Definiciones TypeScript
│       └── index.ts                # Interfaces y tipos
│
├── public/                          # Archivos estáticos
│   └── (imágenes, favicons, etc.)
│
├── .env.example                     # Variables de entorno ejemplo
├── .eslintrc.json                   # Configuración ESLint
├── .gitignore                       # Archivos ignorados por Git
├── next.config.js                   # Configuración Next.js
├── package.json                     # Dependencias del proyecto
├── postcss.config.js                # Configuración PostCSS
├── tailwind.config.ts               # Configuración Tailwind
├── tsconfig.json                    # Configuración TypeScript
│
├── README.md                        # Documentación principal
├── REQUERIMIENTOS.md                # Requerimientos e HU
└── INICIO-RAPIDO.md                 # Guía rápida
```

## 🔌 Integración Futura con Backend

### API Services (Próximo)
```typescript
// src/lib/api.ts

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Cursos
export const getCourses = async () => {
  const res = await fetch(`${API_URL}/courses`);
  return res.json();
};

// Docentes
export const getTeachers = async () => {
  const res = await fetch(`${API_URL}/teachers`);
  return res.json();
};

// Contacto
export const sendContact = async (data: ContactForm) => {
  const res = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
};
```

## 🎯 Microservicios Backend (Planificado)

```
Backend Microservices Architecture
│
├── API Gateway (Puerto 3001)
│   └── Nginx/Kong
│
├── Auth Service
│   └── JWT + Roles (Admin, Profesor, Alumno, Auxiliar)
│
├── Courses Service
│   └── CRUD de cursos
│
├── Users Service
│   └── Gestión de usuarios
│
├── Content Service
│   └── Contenido de la web
│
├── Enrollment Service
│   └── Inscripciones
│
├── Attendance Service
│   └── Asistencia
│
└── Materials Service
    └── Material de clase
```

## 🔐 Roles y Permisos (Backoffice Futuro)

```
┌─────────────────┬──────────┬──────────┬─────────┬──────────┐
│     Acción      │  Admin   │ Profesor │ Alumno  │ Auxiliar │
├─────────────────┼──────────┼──────────┼─────────┼──────────┤
│ Editar web      │    ✅    │    ❌    │   ❌    │    ❌    │
│ Subir material  │    ✅    │    ✅    │   ❌    │    ❌    │
│ Ver material    │    ✅    │    ✅    │   ✅    │    ✅    │
│ Tomar asistencia│    ✅    │    ❌    │   ❌    │    ✅    │
│ Ver reportes    │    ✅    │    ✅    │   ❌    │    ✅    │
└─────────────────┴──────────┴──────────┴─────────┴──────────┘
```

## 🚀 Stack Tecnológico Completo

### Frontend Web (Actual)
- Next.js 14
- TypeScript
- Tailwind CSS
- React Hook Form + Zod

### Frontend Backoffice (Próximo)
- Next.js 14
- TypeScript
- Tailwind CSS / Shadcn UI
- TanStack Query
- Zustand (State Management)

### Backend (Próximo)
- Node.js + NestJS
- PostgreSQL / MongoDB
- Redis (Cache)
- JWT Authentication
- Docker + Docker Compose

### DevOps (Futuro)
- GitHub Actions (CI/CD)
- Docker
- Nginx
- PM2
- Monitoring (Prometheus + Grafana)

## 📊 Métricas y Analytics

```
┌────────────────────────────────────────┐
│         Analytics Pipeline             │
│                                        │
│  Usuario → Frontend → Google Analytics │
│                 │                      │
│                 └──→ Custom Events     │
│                       - Page Views     │
│                       - Form Submits   │
│                       - CTA Clicks     │
└────────────────────────────────────────┘
```

---

**Última actualización**: 18 de diciembre de 2025  
**Versión**: 1.0