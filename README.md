# Lift Market — demo de catálogo y reservas

Prototipo de una tienda de repuestos de ascensores sin transacciones. React 18, Vite y CSS personalizado (con configuración Tailwind 3). Logo corporativo original en SVG, identidad rojo/blanco/negro, 12 ilustraciones vectoriales locales y diseño responsive. No usa imágenes remotas ni fuentes externas.

## Ejecutar en tu PC

Instala Node.js 22 LTS. Abre una terminal en esta carpeta y ejecuta:

```bash
npm install
npm run dev
```

Abre la URL local que muestra Vite. Para compilar: `npm run build`. Para revisar la compilación: `npm run preview`.

## Publicar en GitHub Pages

1. Crea un repositorio público `lift-market` en GitHub, sin necesidad de añadir README.
2. Sube **el contenido de esta carpeta**, incluyendo `.github/workflows/deploy.yml` (la carpeta oculta es esencial). Puedes usar GitHub Desktop o Git. En terminal, desde esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Demo inicial Lift Market"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/lift-market.git
   git push -u origin main
   ```
3. En el repositorio entra a Settings > Pages > Build and deployment > Source y elige **GitHub Actions**.
4. En Actions ejecuta el workflow `Publicar Lift Market en GitHub Pages` si no se inició automáticamente. Una vez exitoso, la URL será `https://TU-USUARIO.github.io/lift-market/` (reemplaza TU-USUARIO).

## WhatsApp

En Administración, escribe el número comercial real con código de país, solo dígitos. Se guarda en el navegador. Para que todos los visitantes de una nueva publicación tengan el número predeterminado, edita `DEFAULT_PHONE` en `src/data.js` y vuelve a publicar. Un navegador que ya guardó otro número conserva su valor local; se puede cambiar en Administración o limpiar los datos del sitio. No se incluye ningún número ficticio. El botón abre WhatsApp con el texto preparado; el usuario debe enviarlo y la empresa debe confirmar manualmente. No se envían mensajes ni se reservan unidades de forma automática.

## Funciones

- Búsqueda por nombre, SKU, marca, categoría y especificaciones; filtros y ordenamiento.
- Catálogo de 12 repuestos ficticios con ficha, ilustraciones, stock y estados.
- Favoritos, tema oscuro y carrito persistentes mediante localStorage.
- Carrito con cantidades limitadas por stock local, datos de contacto, PDF descargable y copia de texto.
- Administración de demo: altas, bajas, modificaciones, métricas, restauración de catálogo y número de WhatsApp.
- Animaciones discretas, soporte para preferencia de movimiento reducido, interfaz móvil.
- PDF generado localmente sin bibliotecas externas. Sin tarjetas, pagos ni datos bancarios.

## Límites

Los productos, especificaciones, compatibilidades, stocks e ilustraciones son referenciales, no constituyen un catálogo técnico real. El panel administrativo **no está protegido** y no debe utilizarse para producción; los cambios solo afectan al navegador que los hizo. No hay backend, autenticación, historial central, ni sincronización de inventario. La solicitud no descuenta stock. Los datos de contacto se mantienen en memoria durante la sesión; se incluyen en el PDF o mensaje solo cuando el usuario lo solicita. Una versión comercial requerirá hosting apropiado, backend con autenticación y control de concurrencia, validación técnica y políticas de privacidad.

## Vista previa sin instalación

Se entrega por separado una vista HTML autocontenida, creada con el mismo código y React 16 UMD disponible en el entorno de prueba. Es solo para evaluación visual y funcional local; el proyecto publicable utiliza React 18 y Vite. En archivos `file://` algunos navegadores pueden restringir almacenamiento o portapapeles. La instalación npm y la compilación Vite necesitan acceso a Internet; la validación local se realizó sobre la vista autocontenida.
