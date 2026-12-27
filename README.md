# Taldev Consulting — sitio corporativo

Sitio web estático con páginas de Consultoría, Apps/Pulso y Política de privacidad. Esta rama es para revisión; no debe promoverse a producción hasta aprobación expresa.

## Componentes
- index.html: consultoría y formulario de contacto.
- apps.html: Taldev Apps y Pulso 0.1.6-alpha.
- privacy.html: borrador de privacidad y datos personales.
- styles.css, site.js: estilos y comportamiento.
- worker.js: endpoint /api/contact con Resend.
- wrangler.toml, _headers: configuración Cloudflare y cabeceras.
- assets/: ocho logotipos SVG originales.

## Formulario
Destinatario: rfaray@taldevconsulting.cl
Proveedor previsto: Resend. Variables de Worker:
- RESEND_API_KEY (secret)
- CONTACT_FROM (remitente autorizado y verificado en Resend)
La clave API nunca debe guardarse en GitHub. El formulario requiere consentimiento de la política.

## Despliegue
Cloudflare Workers con assets estáticos; comando: npx wrangler deploy. Confirmar antes cómo el enlace GitHub–Cloudflare trata las ramas preview y producción. No desplegar a producción sin aprobación.

## Privacidad
privacy.html es un borrador operativo sujeto a revisión legal antes de publicarse o recibir datos reales.
