# Sueca en 3D

Paseo en 3D por Sueca (Valencia), en el navegador: la Plaça de l'Ajuntament, Carrer del Sequial, Carrer de la Punta y el Passeig de l'Estació.

`index.html` es la web, ya compilada; `santpere.js` es el interior de la iglesia de Sant Pere y se carga al acercarse a ella. `trayecto.js` (carretera), `mareny.js`, `muntanyeta.js`, `poli.js` (polideportivo), `costuras.js` (juntas de la carretera), `cavall.js` (Camí del Cavall, de Sueca a la Muntanyeta), `tunels.js` (pasos por debajo de la vía), `ponts.js` (puentes sobre la vía) y `coche.js` (el coche que se conduce, tecla F) se cargan todos antes de «Empezar»; `m/` es la versión del móvil. Fuentes, licencias y qué es real o inventado: [CREDITOS.md](CREDITOS.md).

`python3 parches/carga-unica.py .` rehace `app.js`, `m/app.js` y las versiones de `index.html` tras cambiar una pieza extra; al final pasa `parches/cielo-mareny.py`.
