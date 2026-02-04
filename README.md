# 🐉 Dragon Dojo — Landing Page

> **Academia de Artes Marciales** — Landing page dinámica conectada a un panel administrativo externo mediante una API REST. Construida con **Angular 19** usando la arquitectura de componentes standalone.

---

## Tabla de contenidos

- [Descripción del proyecto](#descripción-del-proyecto)
- [Arquitectura y patrones de diseño](#arquitectura-y-patrones-de-diseño)
- [Conexión con el panel administrativo y el backend](#conexión-con-el-panel-administrativo-y-el-backend)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Modelos de datos](#modelos-de-datos)
- [Esquema de la base de datos](#esquema-de-la-base-de-datos)
- [Rutas de la aplicación](#rutas-de-la-aplicación)
- [Sistema de temas (Dark / Light)](#sistema-de-temas-dark--light)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Scripts disponibles](#scripts-disponibles)
- [Configuración de entornos](#configuración-de-entornos)
- [Despliegue a producción](#despliegue-a-producción)

---

## Descripción del proyecto

Dragon Dojo es la landing page pública de una academia de artes marciales. Su objetivo es mostrar las disciplinas disponibles, los instructores, los planes de membresía y los eventos próximos, atrayendo a potenciales alumnos y permitiéndoles suscribirse al newsletter.

El contenido de los **instructores** se carga dinámicamente desde un backend compartido con el panel administrativo. El resto de las secciones (disciplinas, precios, eventos) opera todavía con datos estáticos y está preparada para conectarse al mismo backend en etapas siguientes.

---

## Arquitectura y patrones de diseño

### Componentes Standalone (Angular 19)

Todos los componentes utilizan `standalone: true`. No existe un `NgModule` centralizado; cada componente declara sus propias importaciones. Esto reduce acoplamiento y permite que Angular haga tree-shaking por componente.

```
AppComponent (root)
 └── HomeComponent (página principal)
      ├── HeaderComponent
      ├── HeroComponent
      ├── AboutComponent
      ├── FeaturesComponent
      ├── DisciplinesComponent
      ├── TrainersComponent          ← conectado a la API
      ├── PricingComponent
      ├── EventsComponent
      └── FooterComponent

 └── DisciplineDetailComponent (página de detalle)
```

### Service Layer (Singleton via `providedIn: 'root'`)

Los servicios se registran automáticamente en el inyector raíz sin necesidad de declararlos en un módulo:

| Servicio | Responsabilidad |
|---|---|
| `ApiService` | Peticiones HTTP al backend y datos estáticos (disciplinas, precios) |
| `ThemeService` | Gestión del tema dark/light con persistencia en `localStorage` |

### Polling con RxJS (`interval` + `switchMap`)

El componente `TrainersComponent` mantiene los instructores actualizados sin recargar la página. Cada 5 segundos se emite un nuevo valor desde `interval(5000)`. El operador `switchMap` cancela automáticamente la petición anterior antes de lanzar una nueva, evitando respuestas desordenadas.

```
interval(5000)
  └── switchMap → GET /api/instructors
        └── filtrar activos & publicados
              └── mapear al modelo del frontend
```

### Observación de intersección (Intersection Observer)

Las tarjetas de entrenadores se animan cuando entran al viewport. Se instancia un `IntersectionObserver` nativo (sin dependencias externas) que añade la clase `visible` al elemento cuando el umbral de 0.1 se alcanza.

### Alias de rutas (Path Mapping)

`tsconfig.json` define alias para evitar rutas relativas profundas:

| Alias | Resuelve a |
|---|---|
| `@components/*` | `src/app/components/*` |
| `@services/*` | `src/app/services/*` |
| `@models/*` | `src/app/models/*` |
| `@environments/*` | `src/environments/*` |

---

## Conexión con el panel administrativo y el backend

### Diagrama de flujo

```
┌─────────────────┐        GET /api/instructors         ┌──────────────┐
│  Landing Page   │ ──────────────────────────────────> │   Backend    │
│  (Angular 19)   │ <────────────────────────────────── │  (port 8080) │
│  port 4200      │        JSON: Instructor[]           │              │
└─────────────────┘                                     └──────┬───────┘
                                                                │
                                                     MySQL: db-ecosistema
                                                                │
┌─────────────────┐                                     ┌──────┴───────┐
│  Panel Admin    │ ──── CRUD /api/instructors ────────> │   Backend    │
│  (port 4200     │                                      │  (port 8080) │
│   /instructors) │                                      └──────────────┘
└─────────────────┘
```

### Cómo se conectan los datos

1. **Panel administrativo** — el administrador crea o edita un instructor y marca su estado como **Activo** y lo publica. Los datos se persistiéntese en la tabla `instructors` de la base de datos `db-ecosistema` (MySQL).
2. **Backend** — expone el endpoint `GET /api/instructors` que devuelve todos los registros de la tabla.
3. **Landing page** — `ApiService.getTrainers()` realiza la petición HTTP. El resultado pasa por `mapTrainers()` que:
   - Filtra solo registros con `status === 'active'` **y** `is_published === true`.
   - Combina `name` + `last_name` en un solo campo en mayúsculas.
   - Construye la URL absoluta de la imagen desde el campo `photo` (servido por el backend en `/uploads/`).
   - Mapea los campos de redes sociales al objeto `socialLinks`.
4. **Polling** — cada 5 segundos se repite la petición. Si el resultado cambia respecto al anterior (comparación por `JSON.stringify`), la vista se actualiza automáticamente y sin recargar.

### Entornos

| Entorno | `apiUrl` | Nota |
|---|---|---|
| Desarrollo | `http://localhost:8080/api` | Backend corriendo localmente |
| Producción | `/api` | Se resuelve mediante proxy reverso (Nginx / Apache) |

### Datos estáticos (pendientes de conectar)

Los siguientes datos se devuelven desde `ApiService` como arrays literales en memoria. La estructura de la base de datos ya existe para ellos; solo falta exponer los endpoints correspondientes en el backend:

- **Disciplinas** — 8 artes marciales hardcoded (`getDisciplines`)
- **Planes de precios** — 3 tiers (Basic $49, Pro $99, Elite $149) (`getPricingPlans`)
- **Newsletter** — `subscribeNewsletter` solo registra en consola; sin petición real al servidor

---

## Estructura del proyecto

```
dragon-dojo-landing/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── about/
│   │   │   ├── disciplines/
│   │   │   ├── events/
│   │   │   ├── features/
│   │   │   ├── footer/
│   │   │   ├── header/
│   │   │   ├── hero/
│   │   │   ├── page-loader/
│   │   │   ├── pricing/
│   │   │   ├── scroll-to-top/
│   │   │   ├── theme-toggle/
│   │   │   ├── trainers/              # Polling + mapeo de instructores
│   │   │   └── contact-form/
│   │   ├── pages/
│   │   │   ├── home/                  # Compone todos los componentes
│   │   │   └── discipline-detail/     # Vista de detalle por disciplina
│   │   ├── models/
│   │   │   ├── trainer.model.ts
│   │   │   ├── discipline.model.ts
│   │   │   ├── pricing-plan.model.ts
│   │   │   ├── contact.model.ts
│   │   │   └── index.ts               # barrel export
│   │   ├── services/
│   │   │   ├── api.service.ts         # HTTP + datos estáticos
│   │   │   └── theme.service.ts       # Dark/Light + localStorage
│   │   ├── app.component.ts           # Componente raíz
│   │   └── app.routes.ts              # Definición de rutas
│   ├── environments/
│   │   ├── environment.ts             # Desarrollo
│   │   └── environment.prod.ts        # Producción
│   ├── assets/
│   │   └── images/
│   ├── styles.scss                    # Variables CSS globales + temas
│   ├── index.html                     # Shell HTML (lang="es")
│   └── main.ts                        # Bootstrap de la aplicación
├── database-schema.sql                # Esquema MySQL completo
├── INTEGRATION_GUIDE.md               # Guía de integración con el backend
├── angular.json                       # Configuración de Angular CLI
├── tsconfig.json                      # Configuración de TypeScript
├── package.json
└── README.md                          # Este archivo
```

---

## Modelos de datos

### Trainer

```typescript
interface Trainer {
  id: number;
  name: string;
  last_name?: string;
  role?: string;
  specialty: string;
  belt_level?: string;
  imageUrl?: string;
  photo?: string;
  bio?: string;
  email?: string;
  phone?: string;
  experience_years?: number;
  certifications?: string;
  social_media_facebook?: string;
  social_media_instagram?: string;
  social_media_twitter?: string;
  status?: string;
  is_published?: boolean;
  socialLinks?: { facebook?: string; instagram?: string; twitter?: string };
}
```

### Discipline

```typescript
interface Discipline {
  id: number;
  name: string;
  description: string;
  icon: string;
  imageUrl?: string;
}
```

### PricingPlan

```typescript
interface PricingPlan {
  id: number;
  name: string;
  price: number;
  period: string;
  features: string[];
  isPopular?: boolean;
  buttonText: string;
}
```

---

## Esquema de la base de datos

La base de datos `db-ecosistema` (MySQL) contiene las siguientes tablas. El archivo completo con índices y datos de ejemplo está en `database-schema.sql`.

| Tabla | Propósito |
|---|---|
| `instructors` | Datos de los entrenadores (conectada al frontend) |
| `disciplines` | Artes marciales disponibles |
| `events` | Eventos y torneos |
| `pricing_plans` | Planes de membresía |
| `schedules` | Horarios de clases (FK → disciplines, instructors) |
| `enrollments` | Inscripciones de estudiantes (FK → clients, disciplines, pricing_plans) |
| `attendances` | Registro de asistencia (FK → clients, schedules) |
| `event_registrations` | Inscripciones a eventos (FK → events, clients) |
| `gallery_images` | Galería de imágenes del dojo |
| `site_settings` | Configuración dinámica del sitio |
| `testimonials` | Testimonios de alumnos |
| `newsletter_subscriptions` | Suscriptores al boletín |
| `contact_messages` | Mensajes del formulario de contacto |

---

## Rutas de la aplicación

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | `HomeComponent` | Página principal con todas las secciones |
| `/discipline/:id` | `DisciplineDetailComponent` | Detalle de una disciplina específica |
| `**` (catch-all) | Redirige a `/` | Cualquier ruta no definida vuelve al inicio |

---

## Sistema de temas (Dark / Light)

`ThemeService` gestiona el tema global:

- **Detección inicial** — lee la preferencia del sistema (`prefers-color-scheme`). Si el usuario ya eligió un tema, se recupera de `localStorage` (clave: `dragon-dojo-theme`).
- **Aplicación** — se setea el atributo `data-theme` en el elemento `<html>`. Las variables CSS en `styles.scss` cambian según ese valor.
- **Reactividad** — el tema se expone como un Angular Signal, por lo que los componentes que lo consumen se re-renderan automáticamente sin suscripciones manuales.

| Variable CSS | Dark | Light |
|---|---|---|
| `--bg-primary` | `#0A0A0A` | `#FFFFFF` |
| `--color-card` | `#1A1A1A` | `#FFFFFF` |
| `--text-primary` | `#FFFFFF` | `#1A1A1A` |
| `--color-accent` | `#FF3B30` | `#FF3B30` |
| `--border-color` | `#2d2d2d` | `#E5E5E5` |

---

## Instalación y ejecución

### Prerequisitos

- Node.js 18+
- npm 9+
- Backend corriendo en `http://localhost:8080` (para ver los instructores en tiempo real)

### Pasos

```bash
# Clonar el repositorio
git clone <url-del-repo>
cd dragon-dojo-landing

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
# → http://localhost:4200
```

---

## Scripts disponibles

| Script | Comando equivalente | Uso |
|---|---|---|
| `npm start` | `ng serve` | Servidor de desarrollo con hot-reload |
| `npm run build` | `ng build` | Build de producción en `dist/` |
| `npm run watch` | `ng build --watch --configuration development` | Build continuo en modo desarrollo |

---

## Configuración de entornos

### Desarrollo (`src/environments/environment.ts`)

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

### Producción (`src/environments/environment.prod.ts`)

```typescript
export const environment = {
  production: true,
  apiUrl: '/api'   // resuelto por proxy reverso
};
```

---

## Despliegue a producción

1. Ejecutar el build:
```bash
npm run build
```
Los archivos estáticos se generan en `dist/dragon-dojo-landing/browser/`.

2. Configurar el servidor web (Nginx o Apache) para:
   - Servir los archivos estáticos desde ese directorio.
   - Redirigir `/api/*` al backend (puerto 8080).
   - Redirigir `/uploads/*` al backend (donde viven las imágenes).
   - Manejar las rutas SPA con un rewrite hacia `index.html`.

Configuraciones de ejemplo completas (Nginx y Apache) están en `INTEGRATION_GUIDE.md`.
