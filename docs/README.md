# AquaComunidad — Landing Page funcional

Prototipo funcional (HTML, CSS y JavaScript puro, sin frameworks ni build step) que implementa las
30 Historias de Usuario "core" de AquaComunidad, aplicación para la gestión equitativa del agua en
comunidades rurales. Curso: HCI for UX Design (1ASI0784), UPC, 2026-20.

## Cómo ejecutarlo

No requiere instalación ni servidor. Basta con abrir `index.html` (en la raíz) en el navegador, o
servirlo con cualquier servidor estático (por ejemplo `python3 -m http.server`, desde la raíz del
repositorio). `pages/index.html` es una copia idéntica (referenciando `../css` y `../js`), incluida
para seguir la estructura de carpetas sugerida por el handbook del curso.

GitHub Pages sirve por defecto el `index.html` de la raíz del repositorio, por lo que el despliegue
funciona sin configuración adicional: la URL pública (`https://<usuario>.github.io/<repo>/`) carga
directamente la Landing Page.

## Estructura del repositorio

```
landing-page-solucion/
├── assets/
│   ├── images/     (reservado para imágenes futuras; los íconos actuales son SVG inline)
│   ├── icons/
│   ├── fonts/
│   └── videos/
├── css/
│   └── styles.css  (estilos de toda la solución, incluye breakpoints responsive)
├── js/
│   └── main.js      (lógica de la aplicación: estado, render, interacciones, persistencia)
├── pages/
│   └── index.html   (página principal)
├── docs/
│   └── README.md
├── favicon.ico
└── .gitignore
```

## Roles del prototipo

Al ingresar se elige uno de 3 perfiles, cada uno con su propia navegación:

- **Líder comunitario (admin):** dashboard, familias, abastecimiento, distribución equitativa (con
  copiloto de IA transparente), historial, reserva de servicios esenciales, incidencias y fugas,
  proyección y alertas, sincronización, configuración.
- **Jefe de familia:** inicio, disponibilidad comunal, mi cuota, consumo familiar, historial, avisos
  comunitarios, reporte de fugas.
- **Responsable de servicio esencial:** panel del puesto de salud, mi reserva, registrar consumo,
  solicitar abastecimiento, historial.

## Historias de Usuario (HU) cubiertas

Este prototipo implementa las 30 HU "core" seleccionadas del Product Backlog (todas las priorizadas
como **Must have**, más HU-11 y HU-20 por su mayor Story Points dentro de **Should have**). El
detalle de trazabilidad HU → pantalla está documentado en el Capítulo V del informe (sección 5.1).

Las 30 HU fueron verificadas contra sus Criterios de Aceptación reales mediante pruebas automatizadas
con Playwright (70 casos de prueba, Capítulo VI del informe — 6.1): **70/70 Cumple**.

## Persistencia (offline-first)

El estado de la aplicación (familias, movimientos, incidencias, avisos, niveles de agua, reservas)
se guarda en `localStorage` del navegador en cada actualización, y se recupera automáticamente al
recargar la página — incluso sin conexión. El interruptor "Con conexión / Sin conexión" en la barra
superior simula el escenario de conectividad intermitente: los registros creados sin conexión quedan
marcados como "Pendiente" y se reconcilian como "Sincronizado" al reconectar o presionar
"Sincronizar ahora".

## Accesibilidad

Verificado con `axe-core` sobre las 22 pantallas (3 perfiles): **0 violaciones**. Incluye enlace
"Saltar al contenido principal", foco visible por teclado, `aria-label` en botones de solo ícono,
`aria-current` en la navegación activa, landmarks únicos (`header`, `nav`, `main`), y una paleta de
colores ajustada para cumplir contraste mínimo 4.5:1 (WCAG 2.1 AA) en texto normal.

## Despliegue en GitHub Pages

1. Subir este contenido a un repositorio de GitHub.
2. En Settings → Pages, seleccionar la rama (por ejemplo `main`) y la carpeta raíz (`/`).
3. Verificar que la URL pública cargue correctamente el flujo completo en Desktop y en un dispositivo
   móvil real (o con las herramientas de desarrollador en modo responsive).
