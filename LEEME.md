# NexoMT · versión 0.4.6

Aplicación web progresiva de apoyo académico para la comunidad del **Instituto Nacional de San Miguel Tepezontes**. Conserva la estética «Papel y Tinta» y prioriza un perfil sencillo guardado en el dispositivo.

## Biblioteca

- Se mantienen los textos oficiales del MINEDUCYT: Lengua y Literatura (1.º y 2.º), Precálculo (1.º y 2.º), Inglés A1+, Ciencia y Tecnología (1.º) y Ciudadanía y Valores (1.º).
- Se añaden nueve lecturas de la Biblioteca Digital de Secundaria 36 Banfield, con cubiertas tomadas de sus fichas y enlaces a sus materiales:
  - **Cuentos:** *El Aleph*, *El libro de arena* y *La gallina degollada*.
  - **Juveniles:** *El espejo africano*, *Mi planta de naranja-lima* y *Los ojos del perro siberiano*.
  - **Novelas:** *1984*, *La metamorfosis* y *El Eternauta*.
- Las fichas y botones de lectura no mencionan el proveedor del enlace. La disponibilidad y los permisos de acceso dependen de la fuente correspondiente.
- NexoMT no aloja copias de los libros. Las cubiertas de la Biblioteca y una ilustración original de la colección se guardan localmente para mostrarlas sin conexión.

- Se incorpora **La coleccion del lic. Jc**, compartida por el Lic. Juan Carlos Castro Beltrán, profesor de Matemáticas: 92 PDFs organizados en 10 carpetas principales y 6 subcarpetas. En la ficha de NexoMT se puede buscar por título o carpeta; el acceso abre la carpeta compartida de OneDrive y no un enlace directo a cada PDF.
- Los documentos de la colección permanecen en OneDrive; NexoMT no descarga, aloja ni precarga los 92 PDFs. La disponibilidad depende de los permisos del enlace compartido. Dos títulos de Probabilidad y Estadística se marcan como posible coincidencia, pero se conservan por separado porque no se comparó el contenido.

## Términos, privacidad y datos

- Antes del primer ingreso, la persona usuaria debe leer y aceptar los Términos y Condiciones de Uso. La versión completa también está disponible en Configuración.
- El perfil, la preferencia de apariencia y la aceptación de los términos se guardan en el almacenamiento local del navegador; no se envían a una base de datos central de NexoMT.
- Configuración incluye la opción **Eliminar todos mis datos locales**, con confirmación. Borra el perfil, las preferencias y la aceptación local, y vuelve a solicitar aceptación antes de permitir el ingreso.
- Los términos describen revisión de materiales, disponibilidad institucional, servicios de terceros, uso responsable, derechos de contenido y el canal de propuestas multimedia por WhatsApp del creador: **+503 7480 7084**. Todo material se revisa antes de una posible incorporación.

## Qué incluye

- Pantalla de presentación e instalación para Android, iOS y escritorio.
- Asistente de perfil: nombre para mostrar, avatar, especialidad y año. No requiere cuenta, correo ni contraseña.
- 12 avatares, apariencia clara/oscura y emblema del Instituto Nacional de San Miguel Tepezontes como homenaje.
- Menús: Inicio, Horarios, Recursos, Biblioteca y Configuración.
- **Recursos:** 22 herramientas web y 11 apps. Tinkercad aparece en Apps para diseño 3D, circuitos y programación por bloques. Algunas aplicaciones o enlaces externos pueden cambiar sus requisitos, disponibilidad o precio.
- Diseño adaptable a móvil, tableta y computadora; caché PWA mediante `sw.js`.

## Especialidades

- Desarrollo de Software: 1.º, 2.º y 3.º año.
- Mantenimiento Automotriz: 1.º, 2.º y 3.º año.
- General: 1.º y 2.º año.
- Salud y Bienestar Social: 1.º, 2.º y 3.º año.

No se modificó la oferta de especialidades.

## Archivos

- `index.html`: vistas, estilos, Términos y Condiciones y lógica de la aplicación.
- `manifest.webmanifest`: nombre e íconos de instalación.
- `sw.js`: precarga la app, sus íconos y las cubiertas de la Biblioteca y la ilustración de la colección del Lic. JC.
- `covers/`: cubiertas oficiales del MINEDUCYT y cubiertas de la selección de Secundaria 36 y una ilustración original de la colección de Matemática del Lic. JC.
- `icons/`: emblema e íconos propios de NexoMT.

## Probar en computadora

Desde esta carpeta:

```bash
python3 -m http.server 8080
```

Abre <http://localhost:8080>. Para instalar la PWA fuera de `localhost`, se necesita HTTPS. Abrir `index.html` con doble clic no activa el service worker.

## Publicar una actualización

1. Actualiza los archivos y recursos necesarios.
2. Cambia `VERSION` en `sw.js` para invalidar la caché anterior.
3. Si cambian sustancialmente los Términos, incrementa `TERMS_VERSION` en `index.html` para solicitar nueva aceptación.
4. Conserva las rutas relativas para que funcione en subcarpetas.

La versión actual del service worker es `nexomt-v0.4.6`.
