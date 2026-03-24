# ApiAngular - Consumo de API REST

Proyecto Angular completamente funcional que consume la API pública JSONPlaceholder, con estructura adecuada, manejo de errores y paginación.

## 📋 Descripción del Proyecto

Esta aplicación demuestra buenas prácticas en Angular:
- **Consumo de API REST** mediante servicios
- **Separación de responsabilidades** (servicios, componentes y templates)
- **Manejo robusto de errores**
- **Indicadores de estado** (carga, error)
- **Paginación funcional** (5 registros por página)
- **Interfaz moderna** y responsiva
- **Código limpio y documentado**

## 🏗️ Estructura del Proyecto

```
src/app/
├── app.ts                          # Componente principal
├── app.html                        # Template del componente
├── app.css                         # Estilos del componente
├── app-module.ts                   # Módulo raíz
├── app-routing-module.ts           # Rutas de la aplicación
├── services/
│   └── api.ts                      # Servicio para consumo de API
└── models/
    └── post.ts                     # Interfaces (opcional)
```

## 🎯 Requisitos Implementados

✅ **Proyecto correctamente estructurado**
- Módulo raíz configurado con HttpClientModule
- Servicio separado para lógica de datos
- Componente limpio y ordenado

✅ **HttpClient configurado**
- Importado en `app-module.ts`
- Inyectado en el servicio `ApiService`

✅ **Servicio de API**
- Archivo: `src/app/services/api.ts`
- Gestiona consumo desde JSONPlaceholder
- Interfaz `Post` tipada
- Métodos documentados

✅ **Peticiones GET**
- `getPosts()`: Obtiene todos los posts
- `getPostById(id)`: Obtiene un post específico

✅ **Integración en componente**
- El servicio se inyecta en `App` component
- `ngOnInit` carga los datos automáticamente

✅ **Visualización de 5+ registros**
- Paginación de 5 registros por página
- Total de 100 posts disponibles

✅ **Formato estructurado**
- Tarjetas con diseño responsive
- Información clara: ID, Usuario, Título, Contenido

✅ **Manejo de errores**
- Mensajes amigables en caso de fallo
- Botón "Reintentar" visible
- Logs en consola para debugging

## 📊 Características Principales

### 1. Carga de Datos
```typescript
cargarPosts(): void {
  this.cargando = true;
  this.error = '';
  
  this.apiService.getPosts()
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (data) => { /* ... */ },
      error: (error) => { /* Manejo de error */ }
    });
}
```

### 2. Paginación
- Muestra 5 registros por página
- Botones Anterior/Siguiente
- Indicador de página actual
- Deshabilitación de botones en límites

### 3. Indicadores de Estado
- **Cargando**: Spinner animado
- **Error**: Mensaje rojo con opción de reintentar
- **Éxito**: Tarjetas con datos

### 4. Responsividad
- Desktop: Grid de 3+ columnas
- Tablet: Grid de 2 columnas
- Mobile: Una sola columna

## 🚀 Cómo Ejecutar

1. **Instalar dependencias**
   ```bash
   npm install
   ```

2. **Ejecutar servidor de desarrollo**
   ```bash
   ng serve
   ```
   
   O en la carpeta del proyecto:
   ```bash
   npm start
   ```

3. **Abrir en navegador**
   ```
   http://localhost:4200
   ```

## 🧪 Funcionalidades a Probar

1. **Carga inicial**: Los posts se cargan automáticamente
2. **Paginación**: Navega entre páginas con los botones
3. **Error**: Intenta desactivar internet y haz clic en Reintentar
4. **Responsividad**: Redimensiona la ventana para ver adaptabilidad

## 📁 Archivos Clave

### `app-module.ts`
Módulo raíz con configuración de HttpClientModule:
```typescript
imports: [
  BrowserModule,
  HttpClientModule,
  AppRoutingModule
]
```

### `services/api.ts`
Servicio tipado con interfaz Post:
```typescript
@Injectable({ providedIn: 'root' })
export class ApiService {
  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.apiUrl);
  }
}
```

### `app.ts`
Componente implementando OnInit y OnDestroy:
```typescript
export class App implements OnInit, OnDestroy {
  posts: Post[] = [];
  cargando: boolean = false;
  error: string = '';
  
  ngOnInit(): void { this.cargarPosts(); }
  ngOnDestroy(): void { this.destroy$.complete(); }
}
```

### `app.html`
Template con condicionales y directivas:
- `*ngIf`: Para mostrar componentes según estado
- `*ngFor`: Para iterar posts
- `[disabled]`: Para desactivar botones
- `(click)`: Para eventos de paginación

## 💡 Buenas Prácticas Implementadas

✅ **Interfaces TypeScript**: Tipado de datos con `Post`
✅ **Inyección de dependencias**: Servicio inyectado en componente
✅ **RxJS operators**: `takeUntil` para unsubscribe automático
✅ **OnDestroy**: Limpieza de suscripciones
✅ **Manejo de errores**: Try-catch conceptual en subscribe
✅ **Separación de responsabilidades**: Lógica vs Presentación
✅ **Código documentado**: Comentarios JSDoc en métodos
✅ **Flexibilidad**: Configurable (items por página, API URL)

## 🎨 Tema Visual

- **Gradiente morado**: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- **Colores**: Azul (#667eea), Naranja (#f9a825), Gris (#f5f5f5)
- **Animaciones**: Spinner de carga, hover en tarjetas
- **Tipografía**: Segoe UI, sans-serif

## 📱 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge (últimas versiones)
- ✅ Responsive en móviles
- ✅ Touch-friendly buttons
- ✅ Sin dependencias externas (solo Angular)

## 🔧 Debugging

**Consola del navegador (F12)**:
- Errores de la API se loguean
- Estado de carga visible en variables
- Mensajes de error descriptivos

**Network (F12)**:
- Petición GET a `https://jsonplaceholder.typicode.com/posts`
- Status 200 en carga exitosa

## 📝 Next Steps (Mejoras Futuras)

- Agregar búsqueda/filtrado de posts
- Agregar comentarios por post
- Implementar caché local
- Agregar animaciones al entrar/salir de tarjetas
- Test unitarios
- Internacionalización (i18n)

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
