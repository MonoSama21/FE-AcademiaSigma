# 🚀 Guía de Inicio Rápido - Academia Sigma

## Primeros Pasos

### 1. Instalar Node.js
Asegúrate de tener Node.js 18 o superior instalado:
```bash
node --version
```

### 2. Instalar Dependencias
```bash
npm install
```

Este proceso instalará:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- React Hook Form
- Zod
- React Icons
- Framer Motion
- Y todas las dependencias necesarias

### 3. Ejecutar en Desarrollo
```bash
npm run dev
```

Abre tu navegador en: http://localhost:3000

## 🎨 Estructura Visual

### Página de Inicio (/)
- **Hero Section**: Banner principal con call-to-action
- **Stats**: Estadísticas clave (15 años, 5000+ estudiantes, 92% éxito)
- **Featured Courses**: 3 cursos destacados
- **Why Choose Us**: 6 beneficios principales
- **Testimonials**: Carrusel de testimonios
- **Call to Action**: CTA final con WhatsApp

### Página de Cursos (/cursos)
- Grid de 4 cursos disponibles:
  1. Ciclo Regular Anual (S/350)
  2. Ciclo Semestral Intensivo (S/450)
  3. Ciclo Vacacional (S/280)
  4. Ciclo Pre-Admisión (S/550)

### Página de Docentes (/docentes)
- 4 perfiles de docentes:
  - Dr. Carlos Mendoza (Matemáticas)
  - Mg. Ana Flores (Comunicación)
  - Lic. Roberto Vega (Ciencias)
  - Lic. María González (Historia)

### Página de Contacto (/contacto)
- Formulario de contacto con validación
- Información de contacto
- Redes sociales
- Sección de mapa

## 🎨 Personalización Rápida

### Cambiar Colores
Edita `tailwind.config.ts`:
```typescript
colors: {
  primary: { 600: '#TU_COLOR' },
  accent: { 500: '#TU_COLOR' },
}
```

### Cambiar Datos
Edita `src/data/mockData.ts`:
- `courses`: Información de cursos
- `teachers`: Perfiles de docentes
- `testimonials`: Testimonios de estudiantes
- `stats`: Estadísticas

### Cambiar Textos del Header/Footer
- Header: `src/components/layout/Header.tsx`
- Footer: `src/components/layout/Footer.tsx`

## 📦 Comandos Útiles

```bash
# Desarrollo
npm run dev

# Compilar
npm run build

# Producción
npm start

# Lint
npm run lint

# Type Check
npm run type-check
```

## ✅ Checklist de Despliegue

Antes de publicar en producción:

- [ ] Actualizar datos en `mockData.ts`
- [ ] Configurar variables de entorno (`.env.local`)
- [ ] Reemplazar imágenes placeholder
- [ ] Configurar Google Maps API
- [ ] Configurar Google Analytics
- [ ] Actualizar información de contacto
- [ ] Probar formularios
- [ ] Verificar responsive en móviles
- [ ] Ejecutar `npm run build` sin errores
- [ ] Verificar SEO (meta tags)

## 🔗 URLs Principales

- `/` - Inicio
- `/cursos` - Catálogo de cursos
- `/docentes` - Equipo docente
- `/contacto` - Contacto
- `/nosotros` - Sobre nosotros (pendiente)
- `/galeria` - Galería (pendiente)
- `/inscripcion` - Inscripción (pendiente)

## 🐛 Solución de Problemas

### Error al instalar dependencias
```bash
# Limpiar caché y reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Puerto 3000 ocupado
```bash
# Usar otro puerto
npm run dev -- -p 3001
```

### Errores de TypeScript
```bash
# Verificar tipos
npm run type-check
```

## 📞 Soporte

Si tienes problemas:
1. Revisa la documentación en `README.md`
2. Revisa los requerimientos en `REQUERIMIENTOS.md`
3. Contacta al equipo de desarrollo

## 🎯 Próximos Pasos

1. Familiarízate con la estructura del proyecto
2. Personaliza los datos mock
3. Cambia los colores del tema
4. Reemplaza las imágenes
5. Configura el backend cuando esté listo
6. ¡Deploy!

---

¡Listo para empezar! 🚀