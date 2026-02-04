# Guía de Integración - Dragon Dojo Landing Page

## Cambios Realizados

Se ha integrado exitosamente el frontend de la landing page con el backend del panel administrativo para mostrar los instructores registrados dinámicamente.

### 1. Modelo de Datos Actualizado

**Archivo**: `src/app/models/trainer.model.ts`

Se actualizó la interfaz `Trainer` para incluir todos los campos que devuelve la API del backend:

```typescript
export interface Trainer {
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
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
}
```

### 2. Servicio API Actualizado

**Archivo**: `src/app/services/api.service.ts`

Se actualizó el servicio para:
- Importar `HttpClient` de Angular
- Importar la configuración de `environment`
- Cambiar el método `getTrainers()` para hacer peticiones HTTP reales al backend:

```typescript
getTrainers(): Observable<Trainer[]> {
  return this.http.get<Trainer[]>(`${this.apiUrl}/instructors`);
}
```

### 3. Configuración de HttpClient

**Archivo**: `src/main.ts`

Se agregó `provideHttpClient()` a los providers de la aplicación para habilitar las peticiones HTTP:

```typescript
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient()  // ← Nuevo
  ]
})
```

### 4. Componente Trainers Actualizado

**Archivo**: `src/app/components/trainers/trainers.component.ts`

Se actualizó el método `loadTrainers()` para:
- Filtrar solo instructores activos (`status === 'active'`)
- Mapear los datos del backend al formato del frontend
- Construir la URL completa de las imágenes
- Completar con instructores por defecto si hay menos de 4

```typescript
loadTrainers() {
  this.apiService.getTrainers().subscribe({
    next: (data) => {
      if (data && data.length > 0) {
        this.trainers = data
          .filter(instructor => instructor.status === 'active')
          .map(instructor => ({
            id: instructor.id,
            name: `${instructor.name} ${instructor.last_name || ''}`.trim().toUpperCase(),
            role: instructor.belt_level || instructor.specialty,
            specialty: instructor.specialty,
            imageUrl: instructor.photo
              ? `http://localhost:8080/uploads/${instructor.photo}`
              : 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=500&fit=crop',
            bio: instructor.bio,
            socialLinks: {
              facebook: instructor.social_media_facebook,
              instagram: instructor.social_media_instagram,
              twitter: instructor.social_media_twitter
            }
          }));

        if (this.trainers.length < 4) {
          const remaining = 4 - this.trainers.length;
          this.trainers = [...this.trainers, ...this.defaultTrainers.slice(0, remaining)];
        }
      } else {
        this.trainers = this.defaultTrainers;
      }
      this.loading = false;
    },
    error: (error) => {
      console.error('Error loading trainers:', error);
      this.trainers = this.defaultTrainers;
      this.loading = false;
    }
  });
}
```

## Configuración de Entornos

### Desarrollo

**Archivo**: `src/environments/environment.ts`

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

### Producción

**Archivo**: `src/environments/environment.prod.ts`

```typescript
export const environment = {
  production: true,
  apiUrl: '/api'
};
```

**IMPORTANTE**: En producción, deberás configurar un proxy reverso (nginx, Apache, etc.) para redirigir las peticiones `/api/*` al servidor backend.

## Cómo Usar

### 1. Iniciar el Backend

Asegúrate de que el backend esté corriendo en `http://localhost:8080`:

```bash
# En el directorio del backend
npm start
# o el comando que uses para iniciar tu backend
```

### 2. Iniciar el Frontend

```bash
cd C:\Users\ELIOT\Documents\template-page\dragon-dojo-landing
npm start
```

El servidor de desarrollo se iniciará en `http://localhost:49189/`

### 3. Verificar la Integración

1. Abre el navegador y navega a `http://localhost:49189/`
2. Haz clic en "TRAINERS" en el menú de navegación
3. Deberías ver los instructores registrados desde el panel administrativo
4. Si hay menos de 4 instructores, se completará con los instructores por defecto

## Registro de Instructores

Para agregar nuevos instructores:

1. Accede al panel administrativo: `http://localhost:4200/instructors`
2. Haz clic en "+ Nuevo"
3. Completa el formulario con los datos del instructor
4. **Importante**: Sube una foto del instructor
5. Asegúrate de que el estado sea "Activo"
6. Guarda los cambios
7. Los instructores aparecerán automáticamente en la landing page

## Formato de Imágenes

- Las imágenes se almacenan en: `backend/uploads/instructors/`
- El frontend las carga desde: `http://localhost:8080/uploads/instructors/[nombre-archivo].jpg`
- Si no hay imagen, se usa una imagen por defecto de Unsplash

## Despliegue a Producción

### 1. Build del Frontend

```bash
npm run build
```

Esto generará los archivos estáticos en `dist/dragon-dojo-landing/browser/`

### 2. Configurar el Servidor

Opción A - Nginx:

```nginx
server {
    listen 80;
    server_name tu-dominio.com;

    # Frontend
    location / {
        root /ruta/a/dist/dragon-dojo-landing/browser;
        try_files $uri $uri/ /index.html;
    }

    # API Backend
    location /api/ {
        proxy_pass http://localhost:8080/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Uploads (imágenes)
    location /uploads/ {
        proxy_pass http://localhost:8080/uploads/;
    }
}
```

Opción B - Apache:

```apache
<VirtualHost *:80>
    ServerName tu-dominio.com
    DocumentRoot /ruta/a/dist/dragon-dojo-landing/browser

    <Directory /ruta/a/dist/dragon-dojo-landing/browser>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>

    # Proxy para API
    ProxyPass /api/ http://localhost:8080/api/
    ProxyPassReverse /api/ http://localhost:8080/api/

    # Proxy para uploads
    ProxyPass /uploads/ http://localhost:8080/uploads/
    ProxyPassReverse /uploads/ http://localhost:8080/uploads/

    # Rewrite para SPA
    RewriteEngine On
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule ^ index.html [L]
</VirtualHost>
```

### 3. Actualizar environment.prod.ts

Antes de hacer el build, asegúrate de que `environment.prod.ts` tenga la configuración correcta:

```typescript
export const environment = {
  production: true,
  apiUrl: '/api'  // Usa URLs relativas en producción
};
```

## Troubleshooting

### Las imágenes no se cargan

1. Verifica que el backend esté sirviendo las imágenes desde `/uploads/`
2. Verifica que las imágenes existan en `backend/uploads/instructors/`
3. Verifica los permisos de lectura de los archivos

### Los instructores no aparecen

1. Verifica que el backend esté corriendo en `http://localhost:8080`
2. Verifica la respuesta de la API: `http://localhost:8080/api/instructors`
3. Verifica que los instructores tengan `status: "active"`
4. Revisa la consola del navegador para ver errores de red

### Error de CORS

Si ves errores de CORS en desarrollo, asegúrate de que el backend esté configurado para permitir peticiones desde `http://localhost:49189`:

```javascript
// En tu backend (Express.js ejemplo)
app.use(cors({
  origin: ['http://localhost:49189', 'http://localhost:4200']
}));
```

## Próximos Pasos

- [ ] Configurar el dominio y hosting
- [ ] Configurar SSL/TLS (HTTPS)
- [ ] Optimizar las imágenes (compresión, lazy loading)
- [ ] Agregar caché para las peticiones a la API
- [ ] Configurar CDN para las imágenes

## Soporte

Si tienes problemas con la integración, verifica:
1. Que ambos servidores (backend y frontend) estén corriendo
2. Las URLs en `environment.ts`
3. Los logs de la consola del navegador (F12)
4. Los logs del backend
