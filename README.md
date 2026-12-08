# Guachinche El Diamante · carta y sitio informativo

Portada para descubrir un guachinche, consultar su oferta y ver cómo llegar o llamar. El objetivo principal es que la carta se pueda leer en texto en un móvil y que el material fotografiado permanezca disponible para quien prefiera consultarlo visualmente. El frontend no permite contratar, pagar ni hacer una reserva confirmada.

## Estado de desarrollo · 8 de diciembre de 2026

**Frontend implementado y guardado en GitHub.** Existe configuración de build estático para Vercel, pero la revisión no confirmó un despliegue público vigente del proyecto ni exactitud comercial de precios, reseñas, teléfono y horario. La presencia de una plantilla de API y contratos generados no significa que la carta dependa de una API o tenga editor.

| Módulo | Qué funciona según el código | Límite |
|---|---|---|
| Portada | Navegación con anclas y menú móvil, hero visual, relato del local, carta, testimonios, ubicación y pie. | Hay que verificar todos los datos de negocio antes de compartir como web oficial. |
| Carta de texto | Catálogo en `Menu.tsx` agrupado en pestañas. Hay formatos como tapa/ración y medio/entero. | Los precios y variantes son locales; no se sincronizan con caja o cocina. |
| Carta de imagen | Siete recortes en `public/carta/` y una versión HD; visor ampliable junto con fotos de platos. | La imagen no sustituye al texto para accesibilidad ni garantiza que ambos precios coincidan. |
| Ubicación | Dirección, horario y contacto en `LocationInfo.tsx`. | No hay un calendario de reservas ni confirmaciones automáticas. |
| API | Del lado servidor, el router incorpora la ruta de salud. | No hay endpoints de carta, pagos ni reservas conectados al frontend. |

## Guía del repositorio

- `artifacts/el-diamante/src/pages/Home.tsx` determina el orden de secciones. `src/App.tsx` usa Wouter, con portada y pantalla de no encontrado.
- `artifacts/el-diamante/src/components/Menu.tsx` guarda la carta de texto, pestañas, rutas de imágenes y lógica de ampliación. `Navbar.tsx` y `Hero.tsx` orientan a carta y contacto. `Testimonials.tsx` contiene testimonios preparados para la página.
- `artifacts/el-diamante/public/carta/` contiene siete recortes y `carta-hd.png`. `public/platos/` añade nueve fotos referenciadas; el hero, fotografías grandes de ambiente y recursos de redes tienen sus propios archivos.
- `artifacts/api-server/`, `lib/api-spec/`, `lib/api-client-react/`, `lib/api-zod/` y `lib/db/` son piezas del workspace. No hay que iniciar PostgreSQL para imprimir o verificar las secciones estáticas del frontend.
- `artifacts/mockup-sandbox/` es autónomo respecto a la portada final. `pnpm-workspace.yaml` y `pnpm-lock.yaml` mantienen el conjunto de dependencias.

Frontend React, TypeScript, Vite, Tailwind CSS, Framer Motion y elementos de Radix. El `package.json` usa paquetes de catálogo/workspace. No compilar desde una copia aislada de la carpeta de la app con npm: conservar el monorepo.

## Desarrollo local y Vercel

Usar Node 24 como la configuración documental de Replit, pnpm y ejecutar desde la raíz. Vite exige `PORT` positivo y `BASE_PATH` incluso en carga de configuración para build. En Windows, ajustar la forma de fijar variables según el shell.

```bash
pnpm install --frozen-lockfile
PORT=3000 BASE_PATH=/ pnpm --filter @workspace/el-diamante run dev
PORT=3000 BASE_PATH=/ pnpm --filter @workspace/el-diamante run build
```

La salida es `artifacts/el-diamante/dist/public`. El `vercel.json` selecciona ese paquete, instala con pnpm y reescribe las rutas a `/index.html`, porque es una SPA. Validar las variables `PORT` y `BASE_PATH` para el build en el host, que no necesariamente existen por defecto. El hostname público y la posibilidad de servir bajo subruta son configuraciones distintas: rutas absolutas como `/carta/carta-hd.png` no se vuelven relativas por cambiar solo `BASE_PATH`.

## Checklist antes de publicar

1. Comparar pestañas y documento fotografiado plato por plato: nombres, precios, medias raciones, disponibilidad y alérgenos si se dispone de datos del local. Mostrar fecha de revisión.
2. Abrir cada pestaña con toques y teclado. Comprobar que el visor gestiona foco, cierre y zoom, y que sigue legible a 200 %. Crear alternativas de texto y no depender solo de capturas.
3. Probar fotos y rutas directas por HTTPS, tarjeta de compartir y mapas. Confirmar que el hero no provoca descarga innecesaria en pantallas pequeñas; varias imágenes superan 1,5 MB y la carta HD ronda 2,4 MB.
4. Verificar el teléfono, horarios, ubicación y consentimiento de reutilización de fotos/reseñas. Usar copias de prueba en cualquier edición, no imitar una reseña verificada.

## Prioridades siguientes

- **P0:** decidir la fuente autorizada del menú y revisar coincidencia entre texto e imagen; documentación de build con variables y prueba de URL final.
- **P1:** extraer catálogo a un único archivo de datos, añadir formato uniforme y alternativa accesible al visor; comprimir imágenes y conservar el HD solo bajo demanda.
- **P1:** probar la web en dispositivos reales y publicar solo con una revisión del contenido, enlaces de contacto y licencia de recursos.
- **P2:** valorar una ruta propia para carta/QR y un editor solo si hay responsable y persistencia real. Evitar convertir una plataforma auxiliar o el sandbox en una función demandada que aún no existe.
