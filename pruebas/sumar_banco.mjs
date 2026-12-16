// Agrega ejercicios al banco de un archivo de contenidos.
// Uso: node pruebas/sumar_banco.mjs datos.json   (cada habilidad va a contenidos/<grado>/<materia>.js según su código)
// datos.json: { "3-LEN-01": [ {texto, preguntas:[[consigna, [opciones], correcta, [3 pistas]], ...]} | {q,o,a,h} | {q,dev:1,h} ] }
import fs from 'fs';
const TODO = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const porArchivo = {};
for (const [sk, l] of Object.entries(TODO)) { const [g, m] = sk.split('-'); (porArchivo[`contenidos/${g}/${m.toLowerCase()}.js`] ||= {})[sk] = l; }
for (const [archivo, D] of Object.entries(porArchivo)) {
let s = fs.readFileSync(archivo, 'utf8');
const items = l => l.flatMap(x => x.texto ? x.preguntas.map(([q, o, a, h]) => ({ text: x.texto, q, o, a, h })) : [x]);
let n = 0;
for (const [sk, l] of Object.entries(D)) {
  const it = items(l); n += it.length;
  const txt = it.map(x => '   ' + JSON.stringify(x)).join(',\n');
  const k = `  '${sk}':[\n`;
  if (s.includes(k)) s = s.replace(k, () => k + txt + ',\n');
  else {
    const b = s.indexOf(' banco:{'); if (b < 0) throw new Error('sin banco en ' + archivo);
    const vacio = s.startsWith(' banco:{}', b);
    s = vacio ? s.replace(' banco:{}', () => ` banco:{\n${k}${txt}]}`) : s.replace(' banco:{', () => ` banco:{\n${k}${txt}],`);
  }
}
fs.writeFileSync(archivo, s);
console.log(`${archivo}: +${n} ejercicios`);
}
