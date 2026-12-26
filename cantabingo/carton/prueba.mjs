// node prueba.mjs — los 90.000 cartones tienen que dar la misma huella que
// test/carton_test.dart en la app. No se actualiza: si falla, el generador
// ha cambiado y hay que deshacerlo.
import assert from 'node:assert';
import { carton, idDeSerie } from './generador.js';

let h = 0x811c9dc5;
for (let serie = 10000; serie < 100000; serie++) {
  const id = idDeSerie(serie);
  for (const v of [id, ...carton(id).flat()]) h = Math.imul(h ^ v, 0x01000193) >>> 0;
}
assert.equal(h, 3186352330);
for (const malo of [0, NaN, 123456, 482919, 99999, 1000000]) assert.equal(carton(malo), null);
console.log('Los 90.000 cartones coinciden con los de la app');
