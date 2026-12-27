# Taldev Consulting

Sitio corporativo estático en español, desplegado mediante Cloudflare Workers. Incluye Consultoría, Apps/Pulso, privacidad y contacto mediante Resend.

## Estructura
- `public/index.html`: Consultoría y formulario.
- `public/apps.html`: Apps y Pulso (verificar versión antes de actualizar su descripción).
- `public/privacy.html`: política de privacidad del formulario; requiere revisión jurídica y contraste con prácticas reales.
- `public/styles.css`, `public/site.js`: estilos y comportamiento.
- `public/assets/`: recursos gráficos; conservar la identidad corporativa original.
- `public/_headers`: cabeceras para recursos estáticos.
- `public/robots.txt`, `public/sitemap.xml`: descubrimiento por buscadores.
- `worker.js`: endpoint `POST /api/contact`, validación y envío mediante Resend.
- `wrangler.toml`: Worker y recursos de `./public`.
- `.dev.vars.example`: referencia de variables locales, sin credenciales.

## Operación y despliegue
- Producción: rama `main`, dominio canónico `https://taldevconsulting.cl/`.
- Cloudflare Workers Builds: raíz `/`, sin comando de build, despliegue `npx wrangler deploy`.
- Los cambios en `main` pueden activar el despliegue automático. Revisar el diff y las validaciones antes de integrar.
- Mantener HTTPS y la redirección desde `www` al dominio principal. Verificar configuración real en Cloudflare tras cualquier cambio.
- No sustituir manualmente el Worker desde el editor de Cloudflare si GitHub es la fuente de verdad.

## Formulario
- Destino: `rfaray@taldevconsulting.cl`.
- Secretos de ejecución: `RESEND_API_KEY` y `CONTACT_FROM` (remitente autorizado por Resend).
- Nunca guardar valores reales en GitHub ni compartirlos en capturas.
- El formulario requiere el Worker desplegado; abrir el HTML local no prueba el envío.
- Tras cambios, probar envío válido, rechazo de datos inválidos, recepción y ausencia de envíos duplicados. No usar datos sensibles en pruebas.
- Revisar límites de frecuencia en Cloudflare y evaluar Turnstile si aparece spam. El honeypot no sustituye un control de frecuencia.

## Mantenimiento
- Verificar en escritorio y móvil: navegación, Apps, privacidad, formulario, enlaces y pie de página.
- Verificar que las imágenes referenciadas existan y conservar originales de identidad fuera de la carpeta pública si se retiran del sitio.
- Antes de actualizar Pulso, contrastar su versión y características con la fuente vigente.
- Revisar política, responsable legal, conservación, proveedores y transferencias con asesoría jurídica. No asumir que el texto publicado acredita cumplimiento.
- Comprobar robots, sitemap, URL canónica y cabeceras tras el despliegue. La indexación depende de los buscadores.
- Para recuperar una versión, usar el historial de despliegues de Cloudflare y Git; verificar también la configuración y secretos de ejecución.
