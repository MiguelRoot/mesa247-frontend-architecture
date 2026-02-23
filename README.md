## Cómo iniciar el proyecto

### Web (React + Vite)
```bash
cd web
npm install
npm run dev
```

### Mobile (Expo)
```bash
cd mobile
npm install
npx expo start
```

## Estructura del proyecto

```txt
mesa247/
├── docs/                         # Documentación técnica y decisiones (ADR, diagramas, checklist, bitácora de IA)
├── mobile/                       # Aplicación móvil (React Native + Expo + TypeScript)
│   ├── assets/                   # Recursos estáticos de la app (iconos, splash, imágenes)
│   ├── scripts/                  # Scripts de soporte para tareas de desarrollo
│   ├── src/                      # Código fuente principal de la app
│   │   ├── api/                  # Clientes y tipos para consumo de APIs
│   │   ├── app/                  # Rutas/pantallas con Expo Router
│   │   ├── constants/            # Constantes globales (tema, configuración)
│   │   ├── core/                 # Infraestructura base (HTTP, analytics)
│   │   ├── features/             # Módulos funcionales por dominio (restaurant, etc.)
│   │   ├── hooks/                # Hooks reutilizables de la app
│   │   ├── i18n/                 # Internacionalización y textos globales
│   │   ├── mocks/                # Datos simulados y servidor mock para desarrollo
│   │   └── observability/        # Manejo de errores, performance e instrumentación
│   ├── app.json                  # Configuración de Expo
│   ├── package.json              # Dependencias y scripts de la app móvil
│   └── tsconfig.json             # Configuración TypeScript para mobile
├── web/                          # Aplicación web (React + Vite + TypeScript)
│   ├── public/                   # Archivos públicos estáticos
│   ├── src/                      # Código fuente principal de la web
│   │   ├── api/                  # Clientes y tipos para consumo de APIs
│   │   ├── assets/               # Recursos estáticos importables
│   │   ├── components/           # Componentes reutilizables (incluye UI)
│   │   ├── core/                 # Infraestructura base (HTTP client, utilidades core)
│   │   ├── lib/                  # Helpers y utilidades compartidas
│   │   ├── mocks/                # Datos simulados y servidor mock para desarrollo
│   │   ├── pages/                # Páginas/vistas de la aplicación
│   │   └── states/               # Manejo de estado por dominio
│   ├── index.html                # Entrada HTML de la app web
│   ├── package.json              # Dependencias y scripts de la web
│   ├── tsconfig.json             # Configuración TypeScript principal
│   └── vite.config.ts            # Configuración del bundler Vite
└── README.md                     # Resumen general del monorepo
```

## Resumen
- **web/**: interfaz web para navegación y consumo de servicios.
- **mobile/**: app móvil con estructura modular por features.
- **docs/**: soporte documental y decisiones de arquitectura.



> Nota: desde Expo puedes abrir en Android, iOS (si aplica) o Web con las opciones del menú interactivo.

## Manejo de estado

* **Server state:** datos que vienen de la API (listado, búsqueda, paginación y detalle de restaurantes). Lo manejo con **TanStack Query** en el hook `web/src/pages/hooks/useRestaurants.ts`, donde centralizo el fetching y el caching.
* **UI state:** estado de la interfaz (filtros seleccionados, búsqueda, estado del listado, etc.). En el proyecto web lo manejo con **Jotai**, definido en `web/src/states/restaurantAtoms.ts`.
* **Global state:** estado compartido entre varias partes de la app (por ejemplo flags, usuario o config si se agregan luego). También se manejaría con **Jotai** para mantener consistencia.

**Performance: hoy vs después**

**Hoy:**
En este proyecto prioricé decisiones que ayuden a que el código escale sin volverse difícil de mantener. En mobile, uno de los problemas que ya había visto antes es que cuando todo vive dentro de **Expo Router**, la estructura crece y se vuelve difícil de entender. Por eso investigué y apliqué un enfoque que vi en un artículo de **Sachin Rupani**, donde se mantiene el router lo más limpio posible y se separa por features. Esto facilita escalar y mantener el proyecto.

También pensé en i18n desde el inicio. Algo que suele complicarse con el tiempo, así que estructuré los idiomas en un índice central y manejo las traducciones por feature. De esta forma, si un feature se elimina, también se eliminan fácilmente sus traducciones.

**Después:**
Además de optimizar más el rendimiento si el producto crece (listas grandes, caching más fino, etc.), algo que me gustaría mejorar es la UI/UX. Al revisar el producto veo oportunidades de mejorar la experiencia del usuario, y por la experiencia que he tenido trabajando cerca de diseño creo que podría aportar bastante en esa parte también.


**Observabilidad (enfoque + Crashlytics)**

Planteé la observabilidad como una capa desacoplada del resto de la app. Creé managers que permiten conectar fácilmente distintos proveedores: uno enfocado en detección y reporte de errores (pensando en integrar **Firebase Crashlytics** en mobile) y otro provider orientado a métricas de rendimiento.

La idea es que para el desarrollo sea casi transparente. Estos módulos se inicializan desde la app y también se conectan al interceptor HTTP (en este caso con **Axios**) para poder medir latencias, errores de requests y eventos relevantes.

De esta forma, si en el futuro cambiamos de proveedor de observabilidad, solo habría que modificar esta capa sin afectar el resto del código.

