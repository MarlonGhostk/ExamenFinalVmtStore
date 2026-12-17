# VMT Store — examen final Angular

Aplicación administrativa con Angular que consume Supabase para autenticación y lectura de productos, categorías, clientes y vendedores.

## Requisitos

- Node.js y npm compatibles con la versión de Angular CLI del proyecto.
- Cuenta de Supabase asignada por el docente.

## Ejecución

Desde la carpeta del proyecto:

```bash
npm install
npm start
```

La aplicación queda disponible en `http://localhost:4200/`. Inicia sesión con las credenciales.

## Build y pruebas

```bash
npm run build
npm test
```

Las pantallas principales son `/login`, `/productos`, `/productos/:id`, `/clientes`, `/vendedores` y `/configuracion`.

## Formulario de entrega

- **Nombre y apellido:** Marlon Ascencio.
- **Enlace a repositorio individual:** https://github.com/MarlonGhostk/ExamenFinalVmtStore.git.
- **¿Qué hace tu aplicación? ¿Qué módulos completaste?** VMT Store es una aplicación administrativa desarrollada con Angular que consume una api publica con Supabase para la autenticación y consulta de datos.
Se completó los módulos de inicio y cierre de sesión, catálogo de productos con buscador y filtro por categoría, detalle de producto, listado y búsqueda de clientes, listado y búsqueda de vendedores, y configuración de categorías con filtros por estado. También incluye un modal reutilizable para simular el alta local de productos sin modificar las tablas de Supabase.
- **¿Qué parte del curso te gustó más y por qué?** Me gustó especialmente ver cómo se realiza un sidebar con un navbar y cómo se construyen componentes reutilizables, como los avatares. Me parece interesante cómo estos elementos permiten organizar la interfaz y reutilizar partes del diseño en distintas pantallas.
- **¿Usaste IA?** Sí.
- **Si usaste IA, ¿en qué partes, para qué y cómo verificaste el resultado?** Utilicé IA porque todavía no estoy al día con las clases y estoy revisando las grabaciones. La utilicé para implementar los iconos del diseño, para hacer el buscador y para corregir errores durante la ejecución. Revisé el resultado comprobando el código generado, ejecutando la aplicación y sus pruebas, corrigiendo los problemas que aparecieron y verificando que las pantallas, rutas y validaciones funcionaran. También si no entendi una parte del codigo que se generó para la corrección de un error lo investigué.
- **¿Qué quedó pendiente?** Quedan pendientes las capturas de pantalla y cualquier ajuste adicional que pueda requerir la revisión final.
- **Instrucciones para ejecutar el proyecto:** Requiere Node.js y npm compatibles con Angular. Instala las dependencias con `npm install`, configura en el proyecto las credenciales asignadas sin publicar secretos privados y ejecuta `npm start`. La aplicación estará disponible en `http://localhost:4200/`. Para compilar y probar usa `npm run build` y `npm test`.

Al presentar el proyecto, puedo explicar el flujo de autenticación y el Guard, el servicio HTTP que consulta Supabase, un binding como el buscador mediante `ngModel`, el uso de componentes reutilizables y la decisión de mantener el alta de productos como operación local sin escribir en las tablas compartidas.
