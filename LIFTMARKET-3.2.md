# Lift Market 3.2

1. Ejecutar `supabase/catalog_v32.sql` en SQL Editor (requiere un único respaldo existente).
2. Configurar `PUBLIC_KEY` en `src/publicConfig.js` con la clave pública publishable del proyecto, nunca una clave secreta.
3. Abrir la web y entrar en Administración. Guardar cambios para publicar el catálogo. El trigger proyecta únicamente campos públicos.
4. Subir fotos JPG/PNG/WebP y fichas PDF desde el editor de productos. Los archivos son públicos por URL. Ocultar un producto o quitar una foto no revoca la URL del archivo; eliminar archivos innecesarios desde Storage.
5. El historial de movimientos comienza con esta versión. Facturas simuladas sin validez tributaria.

El catálogo es de solo lectura para visitantes. Las cotizaciones públicas siguen enviándose por WhatsApp; no se registran automáticamente como operaciones privadas. El precio y stock son demostrativos. No usar información personal real.
