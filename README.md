# Academia Astral · Curso presencial de astrología

Sitio estático con las 28 sesiones del curso presencial, en modo aula: el astrólogo proyecta y cada estudiante sigue la clase en su celular.

- `index.html`: portada con los siete módulos y los enlaces a las sesiones.
- `sesiones/sesion-01.html` … `sesion-28.html`: cada sesión es una página autónoma.
- `config.js`: conexión de la sala en vivo (Supabase Realtime).

## Sala en vivo con Supabase

La sincronización entre proyector, panel del astrólogo y celulares usa los canales de presencia de Supabase Realtime. No necesita tablas ni base de datos.

1. Cree un proyecto en [supabase.com](https://supabase.com) (el plan gratuito basta).
2. En *Project Settings › API*, copie la **Project URL** y la clave pública (**anon** o **publishable**).
3. Péguelas en `config.js`. La clave pública está pensada para usarse en el navegador; nunca ponga aquí la clave `service_role` ni la secreta.

Sin datos en `config.js`, las sesiones funcionan igual, pero cada celular avanza por su cuenta.

## Uso en clase

1. Computador del proyector: abrir la sesión › «Soy astrólogo» › «Proyector: crear una sala nueva».
2. Notebook del astrólogo: misma sesión › «Soy astrólogo» › escribir el código en «Panel del astrólogo».
3. Celulares: misma sesión › «Soy estudiante» › código de la sala y nombre.

Para ensayar sin estudiantes, el panel tiene «Agregar 10 estudiantes simulados».

## Privacidad

Los datos de nacimiento, las fechas personales y el libro de cada estudiante quedan en su celular. Lo que llega al proyector se muestra sin nombres; las preguntas llegan al panel del astrólogo con el nombre del estudiante.

---

Material basado en las obras de Mauricio Puerta. Si quiere aprender más, visite mauriciopuerta.net
