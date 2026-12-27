# Taldev Consulting — entrega de revisión

Proyecto HTML/CSS/JS sin framework. Incluye Consultoría, Apps/Pulso, política de privacidad y contacto mediante Cloudflare Worker + Resend.

## Contenido
- `public/index.html`: página principal y formulario.
- `public/apps.html`: página Apps con Pulso 0.1.6-alpha.
- `public/privacy.html`: política de privacidad para revisión.
- `public/styles.css`, `public/site.js`: diseño y comportamiento.
- `public/assets/`: 8 SVG originales y 8 WebP de alta resolución.
- `public/_headers`: cabeceras para assets estáticos.
- `worker.js`: endpoint `/api/contact`.
- `wrangler.toml`: configuración Worker y assets `./public`.
- `.dev.vars.example`: nombres de variables locales, sin claves reales.
- `docs/`: checklist de revisión y listado de archivos.

## Carga a GitHub
Subir el CONTENIDO de esta carpeta a la raíz del repositorio en la rama de revisión. No subir el ZIP ni una carpeta contenedora adicional. No hacer merge a `main` antes de aprobar.

## Revisión local
Abrir `public/index.html`, `public/apps.html` y `public/privacy.html`. El formulario requiere el Worker desplegado y credenciales de Resend; abrir HTML directamente no prueba el envío.

## Cloudflare
Configuración prevista: Worker con assets estáticos. Root `/`; build command vacío; deploy command `npx wrangler deploy`; preview command `npx wrangler preview` si la integración lo admite. La rama de producción debe permanecer `main`. Verificar en Cloudflare que la rama de revisión genera una URL de preview antes de compartirla. No se ha desplegado ni probado en esta entrega.

## Formulario
Destino fijo: `rfaray@taldevconsulting.cl`. Configurar `RESEND_API_KEY` como secreto y `CONTACT_FROM` como remitente autorizado por Resend. Nunca guardar claves reales en GitHub. Antes de producción: verificar remitente, probar envío real, revisar protección anti-spam y política de privacidad.

## Alcance
Los textos de consultoría son propuestas editoriales. Pulso se describe según la revisión previa del repositorio `Pulso-Chile` y su versión 0.1.6-alpha; verificar contra el código vigente antes de publicar. La política es un borrador operativo sujeto a revisión legal, no asesoría jurídica.
