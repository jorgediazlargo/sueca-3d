# Sueca en 3D

Paseo en 3D por Sueca (Valencia), en el navegador: la Plaça de l'Ajuntament, Carrer del Sequial, Carrer de la Punta y el Passeig de l'Estació.

La web está ya compilada; no se edita aquí, se rehace desde el código fuente (`node build.mjs` en `web/`) y se copia encima.

Al entrar se elige por dónde empezar (Sueca, la Muntanyeta dels Sants, El Mareny de Barraquetes o la Platja del Rei) y sólo se baja y se monta esa zona. Las demás se cargan al acercarse corriendo, con «Ir a» o desde el mapa.

- `index.html`: la pantalla para elegir, las descargas y la barra de carga. Lleva apuntado qué ficheros usa cada zona y cuánto ocupan.
- `app.js` y `d/`: el programa y las fotos y datos de Sueca para el ordenador. `m/`: lo mismo para el móvil, que además suelta las zonas que quedan atrás.
- `mareny.js`, `trayecto.js` (la carretera) y `muntanyeta.js`: las otras zonas.
- `pavello.js` (Pavelló Cobert), `poli.js` (polideportivo), `tunels.js` (pasos por debajo de la vía), `ponts.js` (puentes sobre la vía), `costuras.js` (juntas de la carretera), `cavall.js` (Camí del Cavall), `coche.js` (el coche, tecla F) y `santpere.js` (interior de la iglesia de Sant Pere): piezas que se cargan con su zona o al acercarse.
- `alrededores.js`: los campos de alrededor de Sueca, sus árboles, el horizonte y la N-332. Se baja al final, después del pueblo.
- `i/`: las fotos de la pantalla de elegir, sacadas del propio juego.

`?zona=sueca`, `muntanyeta`, `mareny`, `rei` o `trayecto` entra directamente; `?movil=1` o `0` fuerza la versión. Fuentes, licencias y qué es real o inventado: [CREDITOS.md](CREDITOS.md).
