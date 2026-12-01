## Respaldo privado opcional
1. Crea un proyecto propio de Supabase.
2. Ejecuta `supabase/workspace.sql` en SQL Editor una sola vez.
3. Crea tu usuario desde Authentication > Users. Desactiva el registro público si no lo necesitas.
4. En Administración > Respaldo privado ingresa URL, clave pública publishable o anon, correo y contraseña. Nunca uses service_role o secret.
5. Consulta el respaldo primero y luego guárdalo. En otro dispositivo inicia sesión y restaura la copia. La revisión evita sobrescribir cambios remotos sin consultarlos.

Es un respaldo privado manual, no un backend transaccional ni autenticación de toda la administración. Los datos locales y catálogo público siguen siendo demostrativos. No uses datos personales reales. Facturas simuladas.
