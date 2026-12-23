# Comercio Exterior, edición Venezuela: presentación narrada

Presentación web animada y narrada en español: 67 láminas en 7 unidades, unos 40 minutos, con voz femenina o masculina.

Basada en la guía del Ing. Alex Apfata, AprendIA. Material educativo; no es asesoría legal ni aduanera.

## Archivos

- `index.html`: página y estilos
- `guion.js`: textos, narración y glosario
- `tiempos.js`: sincronía de la voz y los subtítulos
- `iconos.js` y `visuales.js`: dibujos y animaciones
- `reproductor.js`: controles y reproducción
- `audio/f` y `audio/m`: narración femenina y masculina

Para verla en local: `python3 -m http.server` y abrir `http://localhost:8000`.

## Segunda versión: estilo del libro

En `estilo-libro/`: los mismos dibujos animados con los colores, tarjetas y tipografía de la guía original. Usa la misma narración de `audio/`.

## Demo del aula virtual

En `curso/`: inicio de sesión, perfil con foto, menú de lecciones que se desbloquean una por día con cronómetro, y cada lección con la presentación (`estilo-libro/?u=N`) y una caja de dudas para el profesor. Es una demo: las cuentas y el avance se guardan solo en el navegador.
