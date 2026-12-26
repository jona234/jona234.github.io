// El cartón a partir de su número: lo mismo que lib/logic/carton.dart en la app.
// CONGELADO: si se cambia, el móvil del jugador y el del anfitrión dejan de
// tener el mismo cartón. Se comprueba con: node prueba.mjs
const DAMM = [
  '0317598642', '7092154863', '4206871359', '1750983426', '6123045978',
  '3674209581', '5869720134', '8945362017', '9438617205', '2581436790',
];

const damm = (n) => [...String(n)].reduce((a, d) => +DAMM[a][d], 0);

export function carton(id) {
  const serie = Math.floor(id / 10);
  if (!(serie >= 10000 && serie < 100000) || damm(serie) !== id % 10) return null;

  let s = serie;
  const siguiente = () => {
    s = (s + 0x9e3779b9) >>> 0;
    let z = s;
    z = Math.imul(z ^ (z >>> 16), 0x21f0aaad) >>> 0;
    z = Math.imul(z ^ (z >>> 15), 0x735a2d97) >>> 0;
    return (z ^ (z >>> 15)) >>> 0;
  };
  const elegir = (cuantos, desde, hasta) => {
    const quedan = Array.from({ length: hasta - desde + 1 }, (_, i) => desde + i);
    return Array.from({ length: cuantos }, () =>
      quedan.splice(Math.floor((siguiente() * quedan.length) / 2 ** 32), 1)[0]);
  };

  const columnas = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  let huecos;
  do {
    huecos = [0, 1, 2].map(() => {
      const c = elegir(5, 0, 8);
      return columnas.map((x) => c.includes(x));
    });
  } while (columnas.some((c) => !huecos.some((f) => f[c])));

  const filas = [0, 1, 2].map(() => Array(9).fill(0));
  for (const c of columnas) {
    const f = [0, 1, 2].filter((x) => huecos[x][c]);
    const n = elegir(f.length, c === 0 ? 1 : c * 10, c === 8 ? 90 : c * 10 + 9);
    n.sort((a, b) => a - b).forEach((v, i) => { filas[f[i]][c] = v; });
  }
  return filas;
}

export const idDeSerie = (serie) => serie * 10 + damm(serie);
