# Lift Market 4.0 — fase privada inicial

1. Ejecutar `supabase/private_v40.sql` en SQL Editor antes de usar la nueva versión. Conserva el respaldo y bloquea el catálogo público anterior, convierte Storage en privado y autoriza al propietario existente.
2. Desactivar el registro público desde Authentication. Ingresar por la web con el usuario existente. La URL de GitHub Pages sigue siendo pública pero solo muestra el acceso; el repositorio y su historial no se privatizan. No introducir información real.
3. Probar acceso sin sesión, autorización, carga privada de imágenes, categorías y documentos. Las fotos que se publicaron previamente pudieron haber sido descargadas o cacheadas.
4. Los datos maestros y reportes se guardan dentro del respaldo existente. No se han migrado aún a tablas independientes. La vista previa del catálogo requiere iniciar sesión. Facturas sin validez tributaria; WhatsApp es manual.
