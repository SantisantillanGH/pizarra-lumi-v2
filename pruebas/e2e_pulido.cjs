// Prueba de: temas pausados, revisión de ejercicios, glosario, repaso, cuentos y ayuda para tareas.
const T = require('./comun.cjs');
const { check, rpc, abrir, shot, alumnoEntra, preparar, errores } = T;
const R = Math.random().toString(36).slice(2, 6), U = 'profe.p' + R;
const CUENTO = `El barrilete de Mora

Mora tenía un barrilete azul que había hecho con su abuelo. Todos los domingos lo remontaba en la costanera, donde el viento soplaba fuerte desde el río.
Un domingo, una ráfaga inesperada cortó el hilo y el barrilete se perdió entre las nubes. Mora lloró desconsolada durante todo el camino de vuelta.
Al día siguiente, un vecino tocó el timbre: había encontrado el barrilete enganchado en la copa de un árbol. Mora le agradeció con una sonrisa enorme y decidió que, desde ese momento, usaría un hilo más resistente.`;
(async () => {
  const browser = await T.chromium.launch();
  const P = await preparar(U, '2580', 4, true, ['Ema']);
  const s = await rpc('alumno_crear_clave', { p_alumno: P.alumnos.Ema, p_pin: '3691' });
  const t0 = Date.now();
  await rpc('alumno_guardar', { p_token: s.token, p_estado: { diag: t0, m: { '4-MAT-01': 85, '4-MAT-02': 70, '4-MAT-03': 30, '4-LEN-01': 30 }, hist: [{ t: t0 - 5e6, sk: '4-MAT-01', ok: true, tipo: 'mc' }, { t: t0 - 1e6, sk: '4-MAT-02', ok: true, tipo: 'mc' }] } });
  console.log('Docente: temas, ejercicios y glosario (PC)');
  const d = await abrir(browser, { viewport: { width: 1280, height: 860 } });
  d.on('dialog', g => g.accept('cometa de papel que se remonta con el viento'));

  await T.docente(d, U, '2580');
  await d.click('nav [data-go=temas]'); await d.waitForSelector('text=Temas y ejercicios');
  await d.click('[data-tpau="4-MAT-09"]'); await d.waitForSelector('.tx:has-text("4-MAT-09") >> text=Pausado');
  check(true, 'pausa el tema 4-MAT-09 (figuras geométricas)');
  await d.click('[data-tsub=len]'); await d.click('[data-trev="4-LEN-01"]'); await d.waitForSelector('h2:has-text("Ejercicios fijos")');
  check(await d.locator('mark').count() > 0, 'marca palabras que pueden ser difíciles: ' + (await d.locator('mark').allInnerTexts()).slice(0, 4).join(', '));
  const n0 = await d.locator('[data-toc]').count();
  const oculto = (await d.locator('.tx:has([data-toc]) b').first().innerText()).replace(/ ·.*/, '');
  await d.locator('[data-toc]').first().click(); await d.waitForSelector('summary:has-text("Ocultos (1)")');
  check((await d.locator('h2:has-text("Ejercicios fijos") ~ .tx [data-toc]').count()) === n0 - 1, 'oculta un ejercicio: "' + oculto.slice(0, 50) + '…"');
  await d.locator('[data-ted]').first().click(); await d.waitForSelector('#teT:has-text("Editar")');
  await d.fill('#teQ', '¿Hasta qué hora abre la biblioteca el sábado? (versión simple)'); await d.click('#teF .btn');
  await d.waitForSelector('text=Editado por vos');
  check(true, 'edita un ejercicio para simplificarlo');
  await d.fill('#teQ', 'Ana remonta su barrilete en la plaza. ¿Dónde lo remonta?');
  for (const [j, v] of [[0, 'En la plaza'], [1, 'En la escuela'], [2, 'En el río']]) await d.fill('#teO' + j, v);
  await d.fill('#teH0', 'Buscá la palabra "plaza".'); await d.click('#teF .btn');
  await d.waitForSelector('text=Propio');
  check(true, 'agrega un ejercicio propio al tema');
  await shot(d, 'p1-docente-revisar');
  await d.click('[data-go=temas]'); await d.fill('#gloW', 'barrilete'); await d.fill('#gloD', 'juguete de papel que vuela con el viento'); await d.click('#gloF .btn');
  await d.waitForSelector('.chip:has-text("barrilete")');
  check(true, 'agrega una palabra al glosario del curso');
  console.log('Docente: cuentos y tareas (PC)');
  await d.click('nav [data-go=cuentos]'); await d.waitForSelector('#cuF');
  await d.fill('#cuT', 'El barrilete de Mora'); await d.fill('#cuA', 'Cuento de prueba'); await d.fill('#cuX', CUENTO); await d.click('#cuF .btn');
  await d.waitForSelector('[data-cusave]');
  const auto = await d.locator('#cuPrev .tx').count();
  await d.click('[data-cuidea="1"]');
  check(auto >= 2 && (await d.locator('#cuPrev .tx').count()) === auto + 1, `propone ${auto} preguntas automáticas y suma la idea "Otro final"`);
  check(await d.locator('#cuPrev [data-gw]').count() > 0, 'sugiere palabras difíciles del cuento: ' + (await d.locator('#cuPrev [data-gw]').allInnerTexts()).slice(0, 4).join(', '));
  await d.click('[data-cusave]'); await d.waitForSelector('.tx:has-text("El barrilete de Mora") >> text=lo leyeron 0 de 1');
  check(true, 'cuento guardado en la biblioteca');
  await shot(d, 'p2-docente-cuentos');
  await d.click('nav [data-go=material]'); await d.fill('#mt', 'Repaso con el banco');
  await d.check('[name=mk][value=banco]'); await d.selectOption('#tbM', 'mat'); await d.fill('#tbN', '4'); await d.click('#mgen');
  await d.waitForSelector('#prev .tx');
  check((await d.locator('#prev .tx').count()) === 4, 'arma una tarea con 4 ejercicios del banco');
  check(!(await d.locator('#tbSk').innerText()).includes('4-MAT-09'), 'el tema pausado no se ofrece para la tarea');
  await d.click('[data-tidea="0"]'); await d.click('[data-send]'); await d.waitForSelector('.tx:has-text("Repaso con el banco")');
  check(true, 'suma una idea de actividad para escribir y la envía');
  await d.fill('#mt', 'Lectura: el barrilete'); await d.check('[name=mk][value=cuento]'); await d.waitForFunction(() => document.querySelector('#tcS option') && document.querySelector('#tcS option').value);
  await d.click('#mgen'); await d.waitForSelector('[data-tvoc]');
  await d.click('[data-tvoc]');
  check((await d.locator('#prev .tx').last().innerText()).includes('diccionario'), 'arma una tarea desde un cuento con actividad de vocabulario');
  await d.click('[data-send]'); await d.waitForSelector('.tx:has-text("Lectura: el barrilete")');
  // ---- Alumna ----
  console.log('Alumna (celular)');
  const a = await abrir(browser, T.devices['Pixel 7']);
  await alumnoEntra(a, P.curso.codigo, 'Ema', '3691');
  await a.click('nav [data-go=mat]'); await a.waitForSelector('.ex');
  check((await a.locator('[data-sk="4-MAT-09"]').innerText()).includes('Pausado por tu docente'), 've el tema pausado como "Pausado por tu docente"');
  let vistoPausado = false;
  for (let i = 0; i < 15; i++) { if ((await a.locator('.ex .kind').innerText()).includes('4-MAT-09')) vistoPausado = true; await a.click('[data-next=mat]'); await a.waitForSelector('.ex'); }
  check(!vistoPausado, 'en 15 ejercicios nunca le toca el tema pausado');
  await a.click('[data-rep=mat]'); await a.waitForSelector('.ex .kind:has-text("Repaso")');
  const rk = await a.locator('.ex .kind').innerText();
  check(/4-MAT-0[12]/.test(rk), 'el botón de repaso elige un tema que ya sabe: ' + rk.match(/4-MAT-\d\d/)[0]);
  await shot(a, 'p3-alumna-repaso');
  await a.click('nav [data-go=len]'); await a.waitForSelector('.ex');
  const qs = new Set(); let glos = false, propio = false;
  for (let i = 0; i < 40; i++) {
    await a.click('[data-sk="4-LEN-01"]'); await a.waitForSelector('.ex h3');
    const q = await a.locator('.ex h3').innerText(); qs.add(q);
    if (q.includes('barrilete')) { propio = true; glos = (await a.locator('.ex .glos').count()) === 1; if (glos) await shot(a, 'p4-alumna-glosario'); }
  }
  check(![...qs].some(q => q.startsWith(oculto.slice(0, 30))), 'nunca le aparece el ejercicio oculto (' + qs.size + ' distintos vistos)');
  check(propio && glos, 'le aparece el ejercicio propio, con la palabra del glosario explicada');
  check([...qs].some(q => q.includes('versión simple')), 'le aparece el ejercicio simplificado');
  // Biblioteca
  await a.click('[data-bib]'); await a.waitForSelector('[data-cul]');
  await a.click('[data-cul]'); await a.waitForSelector('article >> text=Mora tenía');
  check((await a.locator('.glos').innerText()).includes('barrilete'), 'lee el cuento con el glosario debajo');
  await shot(a, 'p5-alumna-cuento');
  await a.click('[data-tarea^="cu:"]');
  for (let i = 0; i < 20; i++) {
    await a.waitForSelector('.ex, .hero');
    if (await a.locator('.hero').count()) break;
    if (await a.locator('#tdr').count()) { await a.fill('#tdr', 'Mora encuentra el barrilete en la plaza y lo vuelve a remontar con su abuelo.'); await a.click('[data-tdev]'); continue; }
    const ops = a.locator('[data-ta]'); const k = await ops.count();
    for (let j = 0; j < k; j++) { await ops.nth(j).click(); if (await a.locator('[data-tnext]').count()) break; if (await a.locator('#tutor.open').count()) await a.click('#close'); }
    await a.click('[data-tnext]');
  }
  check(await a.locator('text=¡Terminaste!').count() === 1, 'responde las preguntas del cuento, incluida la de escribir');
  await a.click('[data-go=inicio]'); await a.waitForSelector('.task');
  const tareas = await a.locator('.task').allInnerTexts();
  check(tareas.some(x => x.includes('Repaso con el banco')) && tareas.some(x => x.includes('Lectura: el barrilete')), 've las dos tareas nuevas');
  await a.click('.task:has-text("Repaso con el banco") [data-tarea]');
  for (let i = 0; i < 10; i++) {
    await a.waitForSelector('.ex, .hero'); if (await a.locator('.hero').count()) break;
    if (await a.locator('#tdr').count()) { await a.fill('#tdr', 'Lo que más me gustó fue resolver los problemas de sumas.'); await a.click('[data-tdev]'); continue; }
    const ops = a.locator('[data-ta]'); const k = await ops.count();
    for (let j = 0; j < k; j++) { await ops.nth(j).click(); if (await a.locator('[data-tnext]').count()) break; if (await a.locator('#tutor.open').count()) await a.click('#close'); }
    await a.click('[data-tnext]');
  }
  check(await a.locator('text=¡Terminaste!').count() === 1, 'hace la tarea del banco con su consigna para escribir');
  // Docente ve lecturas y textos
  await a.waitForTimeout(4000); // el alumno guarda a más tardar cada 3 s
  await d.click('nav [data-go=cuentos]'); await d.waitForSelector('h2:has-text("Cuentos del curso")'); await d.waitForSelector('.tx:has-text("El barrilete de Mora") >> text=lo leyeron 1 de 1');
  check(true, 'la docente ve que Ema leyó el cuento');
  await d.click('nav [data-go=textos]'); await d.waitForSelector('h1:has-text("Textos para leer")');
  const tx = await d.locator('main').innerText();
  check(tx.includes('Cuento') && tx.includes('Tarea'), 'los textos escritos en el cuento y en la tarea le llegan a la docente para revisar');
  await browser.close();
  check(errores.length === 0, 'sin errores en la consola' + (errores.length ? ': ' + errores.join(' | ') : ''));
  console.log(`\n${T.ok} comprobaciones correctas.`);
})().catch(e => { console.error(e.message); console.error('Errores de consola:', errores); process.exit(1); });
