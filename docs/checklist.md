# Checklist

## Hecho

* Estructura del proyecto separada en **web** y **mobile**.
* Organización por capas (api, core, features/pages, states, mocks, observability).
* Implementación de Fake API con datos JSON y simulación de latencia.
* Listado de restaurantes con búsqueda, filtros, sorting y paginación.
* Pantalla de detalle de restaurante.
* Manejo de **server state con TanStack Query**.
* Manejo de **estado de UI con Jotai**.
* Hook centralizado para fetching en `web/src/pages/hooks/useRestaurants.ts`.
* Estados de filtros en `web/src/states/restaurantAtoms.ts`.
* Sistema básico de tracking (`track`, `screen`, `identify`).
* Base de observabilidad con managers y providers.
* Interceptor HTTP para métricas y manejo de errores.
* Estructura preparada para i18n y escalabilidad por feature.
* Router organizado para evitar crecimiento desordenado en mobile.

## Pendiente por tiempo

* Mejorar virtualización de listas para datasets grandes.
* Métricas reales conectadas a un proveedor en producción.
* Dashboards y alertas.
* Tests automatizados (unit, integration y e2e).
* Refinamiento de UX en filtros y listado.
* Optimización avanzada de imágenes.

## Próximos pasos si esto fuera producción

* Integrar Crashlytics en mobile y herramienta de monitoreo en web.
* Implementar feature flags reales para experimentos.
* Agregar virtualización en el feed si el catálogo crece.
* Añadir analytics de producto para medir comportamiento de usuarios.
* Mejorar UI/UX basado en métricas reales de uso.
* Implementar CI/CD con checks de calidad y tests.
