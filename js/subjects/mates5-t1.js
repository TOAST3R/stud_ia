// Mates 5.º, 1.er trimestre: two planets on top of the Cuadernillo 1 sessions.
//   · Planeta Casita (divisiones): the division "in a little house" as in the
//     workbook, division digit by digit, the division check, word problems where the
//     remainder matters, and mental strategies (half of a half, × 2 and : 10…).
//   · Planeta Geoplano (geometría): draw quadrilaterals and triangles on a dot grid,
//     sort quadrilaterals, every name a shape has, and the missing angle.
// Loaded after mates5-mas.js and before primaria.js, which puts both planets in the
// 1.er trimestre and makes its exam always ask about them.
(function () {
  const S = window.StudIA, { R, fmt } = S, K = S.kit;
  const sub = S.subjects.mates5;
  const { cell, svg, triangleFig, sum } = K;

  // =====================================================================
  // DIVISIONES
  // =====================================================================
  const casita = (N, d, q, prod, rest) => `<div class="casita">
      <span class="cd">${fmt(N)}</span><span class="cv">${d}</span>
      <span class="cp">− ${prod}</span><span class="cq">${q}</span>
      <span class="cr">R ${rest}</span><span></span>
    </div>`;
  // 25 : 4 in the house, as in the workbook: quotient, what we take away and the remainder
  function gHouse(lvl) {
    const d = R.int(...[[2, 9], [3, 9], [4, 9]][lvl]);
    const q = lvl === 0 ? R.int(2, 9) : lvl === 1 ? R.int(11, 40) : R.int(41, 160);
    const r = R.int(0, d - 1), N = d * q + r;
    return {
      type: 'cells', prompt: `Haz la división <b>${fmt(N)} : ${d}</b> en la casita. Primero el cociente; después, lo que quitas y lo que sobra.`,
      html: casita(N, d, cell(0), cell(1), cell(2)),
      cells: [{ ans: q, stage: 0 }, { ans: d * q, stage: 1 }, { ans: r, stage: 1 }],
      hint: `Busca el número más grande que multiplicado por ${d} no se pase de ${fmt(N)}.`,
      explain: `${d} × ${q} = ${fmt(d * q)}, y ${fmt(N)} − ${fmt(d * q)} = ${r}. <b>${fmt(N)} : ${d} = ${q} R ${r}</b>. El resto (${r}) es menor que el divisor (${d}).`,
    };
  }
  // the usual algorithm, one digit at a time: partial dividend, quotient digit, remainder
  function longSteps(N, d) {
    const ds = String(N).split('').map(Number);
    let k = 0, part = 0;
    while (part < d && k < ds.length) part = part * 10 + ds[k++];
    const steps = [];
    for (;;) {
      const q = Math.floor(part / d), r = part - q * d;
      steps.push({ part, q, r, down: steps.length ? ds[k - 1] : null });
      if (k >= ds.length) break;
      part = r * 10 + ds[k++];
    }
    return steps;
  }
  function gLong(lvl) {
    const d = R.int(...[[2, 5], [3, 9], [3, 9]][lvl]);
    let N, steps;
    do {
      N = lvl === 0 ? R.int(d * 10, 99) : lvl === 1 ? R.int(100, 499) : R.int(400, 999);
      steps = longSteps(N, d);
    } while (lvl === 2 && !steps.some((s, i) => i && s.q === 0) && R.int(0, 2)); // often a 0 in the quotient
    const cells = [];
    const rows = steps.map((s, i) => {
      let row = '';
      if (i) { cells.push({ ans: s.part, stage: i }); row += `<span class="down">Bajo el ${s.down} → ${cell(cells.length - 1)}</span>`; }
      cells.push({ ans: s.q, stage: i }, { ans: s.r, stage: i });
      row += `<span>${i ? '' : `${s.part} `}: ${d} = ${cell(cells.length - 2)} y sobra ${cell(cells.length - 1)}</span>`;
      return `<div class="op ${i ? 'known' : 'known first'}">${row}</div>`;
    });
    const Q = Math.floor(N / d), last = steps.length;
    cells.push({ ans: Q, stage: last }, { ans: N % d, stage: last });
    return {
      type: 'cells', prompt: `Divide <b>${fmt(N)} : ${d}</b> cifra a cifra. Empieza por la izquierda con ${steps[0].part}: ${steps[0].part > 9 ? `${String(steps[0].part)[0]} no llega a ${d}` : 'ya llega'}.`,
      html: `<div class="pair steps">${rows.join('')}<div class="op ask">${fmt(N)} : ${d} = ${cell(cells.length - 2)} R ${cell(cells.length - 1)}</div></div>`,
      cells,
      hint: 'En cada paso: ¿cuántas veces cabe el divisor? Lo que sobra va delante de la cifra que bajas. Si no cabe ninguna vez, en el cociente va un 0.',
      explain: `Las cifras del cociente son ${steps.map((s) => s.q).join(', ')}: <b>${fmt(N)} : ${d} = ${Q} R ${N % d}</b>. Prueba: ${d} × ${Q} + ${N % d} = ${fmt(N)} ✔️`,
    };
  }
  // dividend = divisor × quotient + remainder, and the remainder is smaller than the divisor
  function gProof(lvl) {
    const kind = R.pick([['dividendo', 'arregla'], ['dividendo', 'divisor', 'arregla', 'maximo'], ['divisor', 'arregla', 'maximo', 'dividendo']][lvl]);
    const d = R.int(3, 9), c = R.int(lvl ? 12 : 4, lvl ? 60 : 15), r = R.int(1, d - 1), N = d * c + r;
    if (kind === 'dividendo') {
      return {
        type: 'cells', prompt: `En una división el <b>divisor</b> es ${d}, el <b>cociente</b> ${c} y el <b>resto</b> ${r}. ¿Cuál es el <b>dividendo</b>?`,
        html: `<div class="pair"><div class="op known">${d} × ${c} = ${cell(0)}</div><div class="op ask">${cell(0)} + ${r} = ${cell(1)}</div></div>`.replace(cell(0) + ' +', '<span class="same">↑</span> +'),
        cells: [{ ans: d * c, stage: 0 }, { ans: N, stage: 1 }],
        hint: 'Prueba de la división: divisor × cociente + resto = dividendo.',
        explain: `${d} × ${c} + ${r} = ${fmt(d * c)} + ${r} = <b>${fmt(N)}</b>. Comprueba: ${fmt(N)} : ${d} = ${c} R ${r}.`,
      };
    }
    if (kind === 'divisor') {
      const who = R.pick([['cromos', 'amigos', 'amigo'], ['canicas', 'bolsas', 'bolsa'], ['pegatinas', 'niñas', 'niña']]);
      return {
        type: 'cells', prompt: `Reparto <b>${N} ${who[0]}</b> entre unos ${who[1]}: a cada ${who[2]} le tocan <b>${c}</b> y sobran <b>${r}</b>. ¿Entre cuántos ${who[1]} los he repartido?`,
        html: `<div class="pair"><div class="op known">${N} − ${r} = ${cell(0)} repartidos</div><div class="op ask"><span class="same">↑</span> : ${c} = ${cell(1)} ${who[1]}</div></div>`,
        cells: [{ ans: N - r, stage: 0 }, { ans: d, stage: 1 }],
        hint: 'Quita primero los que sobran: el resto se reparte en partes iguales.',
        explain: `${N} − ${r} = ${N - r}, y ${N - r} : ${c} = <b>${d}</b>. Prueba: ${d} × ${c} + ${r} = ${N}.`,
      };
    }
    if (kind === 'maximo') {
      return {
        type: 'cells', prompt: `Divido un número entre <b>${d}</b> y el cociente es <b>${c}</b>. ¿Cuál es el <b>resto más grande</b> que puede quedar? ¿Y el dividendo, entonces?`,
        html: `<div class="pair"><div class="op known">Resto más grande: ${cell(0)}</div><div class="op ask">${d} × ${c} + ${cell(0)} = ${cell(1)}</div></div>`.replace(`+ ${cell(0)}`, '+ <span class="same">↑</span>'),
        cells: [{ ans: d - 1, stage: 0 }, { ans: d * c + d - 1, stage: 1 }],
        hint: `El resto siempre es más pequeño que el divisor. Si sobraran ${d}, ¡aún podrías dar uno más a cada uno!`,
        explain: `El resto más grande es <b>${d - 1}</b>, y el dividendo ${d} × ${c} + ${d - 1} = <b>${d * c + d - 1}</b>.`,
      };
    }
    // a wrong division to put right: the remainder is not smaller than the divisor
    const wrongR = r + d, wrongQ = c - 1;
    return {
      type: 'cells', prompt: `Leo ha escrito <b>${N} : ${d} = ${wrongQ} R ${wrongR}</b>. La prueba sale bien (${d} × ${wrongQ} + ${wrongR} = ${N}), pero la división está mal. ¡Corrígela!`,
      html: `<div class="eq big">${N} : ${d} = ${cell(0)} R ${cell(1)}</div>`,
      cells: [{ ans: c }, { ans: r }],
      hint: `Fíjate en el resto: ¿es más pequeño que ${d}? Si sobran ${wrongR}, aún puedes dar otro más a cada uno.`,
      explain: `El resto ${wrongR} es mayor que el divisor ${d}: cabe otra vez. <b>${N} : ${d} = ${c} R ${r}</b>.`,
    };
  }
  // word problems where the remainder decides the answer
  function gProblems(lvl) {
    const big = lvl === 2;
    const P = [
      () => { const c = R.pick([25, 30, 45, 55]), n = R.int(big ? 120 : 60, big ? 400 : 160); const q = Math.floor(n / c), r = n % c || 1; const tot = q * c + r;
        return { p: `Van de excursión <b>${tot} personas</b> en autobuses de <b>${c} plazas</b>. ¿Cuántos autobuses hacen falta como mínimo?`, ans: q + 1, u: 'autobuses',
          e: `${tot} : ${c} = ${q} R ${r}. Con ${q} autobuses se quedan ${r} en tierra: hace falta <b>uno más, ${q + 1}</b>.` }; },
      () => { const c = R.pick([6, 12]), n = R.int(big ? 100 : 30, big ? 500 : 95); const q = Math.floor(n / c), r = n % c;
        return { p: `En la granja han recogido <b>${n} huevos</b> y los guardan en hueveras de <b>${c}</b>. ¿Cuántas hueveras se llenan del todo?`, ans: q, u: 'hueveras',
          e: `${n} : ${c} = ${q} R ${r}. Se llenan <b>${q}</b>${r ? ` y quedan ${r} huevos sueltos` : ''}.` }; },
      () => { const c = R.pick([6, 8, 9]), n = R.int(big ? 150 : 40, big ? 600 : 99); const q = Math.floor(n / c), r = n % c;
        return { p: `Hay <b>${n} caramelos</b> para repartir entre <b>${c} niños</b> a partes iguales. ¿Cuántos caramelos <b>sobran</b>?`, ans: r, u: 'caramelos',
          e: `${n} : ${c} = ${q} R <b>${r}</b>: cada niño recibe ${q} y sobran <b>${r}</b>.` }; },
      () => { const c = R.pick([12, 15, 20, 25]), n = R.int(big ? 200 : 80, big ? 900 : 300); const q = Math.floor(n / c), r = n % c || 3; const tot = q * c + r;
        return { p: `Una biblioteca tiene <b>${tot} libros</b> y en cada estante caben <b>${c}</b>. ¿Cuántos estantes necesita para ponerlos todos?`, ans: q + 1, u: 'estantes',
          e: `${tot} : ${c} = ${q} R ${r}. Los ${r} libros que sobran necesitan otro estante: <b>${q + 1}</b>.` }; },
      () => { const c = R.pick([3, 4, 6]), each = R.int(big ? 21 : 8, big ? 95 : 30), n = c * each;
        return { p: `<b>${c} amigos</b> compran un regalo de <b>${n} €</b> y lo pagan a partes iguales. ¿Cuánto paga cada uno?`, ans: each, u: '€',
          e: `${n} : ${c} = <b>${each} €</b> cada uno.` }; },
      () => { const c = R.pick([4, 5, 6, 8]), box = R.pick([12, 24, 36]), n = R.int(2, 5) * box; const q = Math.floor(n / c), r = n % c;
        return { p: `La maestra compra <b>${n / box} cajas de ${box} lápices</b> y los reparte entre <b>${c} mesas</b>. ¿Cuántos lápices le tocan a cada mesa?`, ans: q, u: 'lápices',
          e: `${n / box} × ${box} = ${n} lápices; ${n} : ${c} = ${q}${r ? ` R ${r}` : ''}. Cada mesa recibe <b>${q}</b>${r ? ` y sobran ${r}` : ''}.` }; },
      () => { const c = R.pick([15, 20, 25, 30]), n = R.int(big ? 300 : 100, big ? 900 : 250); const q = Math.floor(n / c), r = n % c;
        return { p: `Tengo una cuerda de <b>${n} cm</b> y corto trozos de <b>${c} cm</b>. ¿Cuántos trozos enteros consigo?`, ans: q, u: 'trozos',
          e: `${n} : ${c} = ${q} R ${r}. Salen <b>${q}</b> trozos${r ? ` y sobra un trocito de ${r} cm` : ''}.` }; },
    ];
    const t = R.pick(lvl === 0 ? [P[1], P[2], P[4], P[6]] : P)();
    return {
      type: 'cells', prompt: t.p, html: `<div class="eq big">Respuesta: ${cell(0)} <span class="unit">${t.u}</span></div>`, cells: [{ ans: t.ans }],
      hint: 'Haz la división y piensa: ¿te preguntan el cociente, el resto… o hace falta uno más para que no se quede nada fuera?',
      explain: t.e,
    };
  }
  // mental strategies: : 4 is half of a half, : 5 is × 2 and : 10, : 20 is : 2 and : 10…
  function gHalves(lvl) {
    const kind = R.pick([[':4', ':10'], [':4', ':5', ':20'], [':8', ':5', ':25', ':20']][lvl]);
    const two = (prompt, s1, a1, s2, a2, hint, explain) => ({
      type: 'cells', prompt, html: `<div class="pair"><div class="op known">${s1} = ${cell(0)}</div><div class="op ask"><span class="same">↑</span> ${s2} = ${cell(1)}</div></div>`,
      cells: [{ ans: a1, stage: 0 }, { ans: a2, stage: 1 }], hint, explain,
    });
    if (kind === ':4') {
      const N = 4 * R.int(lvl ? 26 : 11, lvl ? 240 : 60);
      return two(`Calcula <b>${N} : 4</b> haciendo <b>la mitad de la mitad</b>.`, `${N} : 2`, N / 2, ': 2', N / 4, 'Dividir entre 4 es dividir entre 2 dos veces.', `${N} → ${N / 2} → <b>${N / 4}</b>`);
    }
    if (kind === ':8') {
      const N = 8 * R.int(15, 120);
      return {
        type: 'cells', prompt: `Calcula <b>${N} : 8</b> haciendo la mitad <b>tres veces</b>.`,
        html: `<div class="chain"><span class="dbox">${N}</span><span class="arrow"></span>${cell(0)}<span class="arrow"></span>${cell(1)}<span class="arrow"></span>${cell(2)}</div>`,
        cells: [{ ans: N / 2, stage: 0 }, { ans: N / 4, stage: 1 }, { ans: N / 8, stage: 2 }],
        hint: '8 = 2 × 2 × 2', explain: `${N} → ${N / 2} → ${N / 4} → <b>${N / 8}</b>`,
      };
    }
    if (kind === ':5') {
      const N = 5 * R.int(lvl > 1 ? 41 : 13, lvl > 1 ? 199 : 99);
      return two(`Calcula <b>${N} : 5</b> con un truco: <b>multiplica por 2 y divide entre 10</b>.`, `${N} × 2`, 2 * N, ': 10', N / 5, 'Dividir entre 5 es lo mismo que hacer el doble y dividir entre 10.', `${N} × 2 = ${2 * N}, y ${2 * N} : 10 = <b>${N / 5}</b>`);
    }
    if (kind === ':25') {
      const N = 25 * R.int(8, 99);
      return two(`Calcula <b>${N} : 25</b>: <b>multiplica por 4 y divide entre 100</b>.`, `${N} × 4`, 4 * N, ': 100', N / 25, '25 × 4 = 100: dividir entre 25 es multiplicar por 4 y dividir entre 100.', `${N} × 4 = ${fmt(4 * N)}, y ${fmt(4 * N)} : 100 = <b>${N / 25}</b>`);
    }
    if (kind === ':20') {
      const N = 20 * R.int(6, 75);
      return two(`Calcula <b>${N} : 20</b>: <b>divide entre 2 y después entre 10</b>.`, `${N} : 2`, N / 2, ': 10', N / 20, '20 = 2 × 10', `${N} : 2 = ${N / 2}, y ${N / 2} : 10 = <b>${N / 20}</b>`);
    }
    const z = R.pick([10, 100]), N = z * R.int(12, 950);
    return {
      type: 'cells', prompt: `Divide entre <b>${z}</b>: quita ${z === 10 ? 'un cero' : 'dos ceros'}.`,
      html: `<div class="eq big">${fmt(N)} : ${z} = ${cell(0)}</div>`, cells: [{ ans: N / z }],
      explain: `<b>${fmt(N)} : ${z} = ${fmt(N / z)}</b>`,
    };
  }

  // =====================================================================
  // GEOMETRÍA
  // =====================================================================
  const vsub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const cross = (u, v) => u[0] * v[1] - u[1] * v[0], dot = (u, v) => u[0] * v[0] + u[1] * v[1], len2 = (u) => dot(u, u);
  // what a polygon on the grid is: sides, angles, parallel sides…
  function shape(pts) {
    const k = pts.length, E = pts.map((p, i) => vsub(pts[(i + 1) % k], p)), L = E.map(len2);
    const kinds = pts.map((p, i) => { const d = dot(vsub(pts[(i + k - 1) % k], p), vsub(pts[(i + 1) % k], p)); return d > 0 ? 'agudo' : d === 0 ? 'recto' : 'obtuso'; });
    const turns = E.map((e, i) => Math.sign(cross(e, E[(i + 1) % k])));
    const tilted = E.every((e) => e[0] && e[1]);
    if (k === 3) {
      const sides = L[0] === L[1] && L[1] === L[2] ? 'equilátero' : L[0] === L[1] || L[1] === L[2] || L[0] === L[2] ? 'isósceles' : 'escaleno';
      const ang = kinds.includes('recto') ? 'rectángulo' : kinds.includes('obtuso') ? 'obtusángulo' : 'acutángulo';
      return { k, sides, ang, tilted, name: `triángulo ${sides} ${ang}` };
    }
    const convex = turns.every((t) => t === turns[0]);
    const p1 = cross(E[0], E[2]) === 0, p2 = cross(E[1], E[3]) === 0, pairs = p1 + p2;
    const right = convex ? kinds.filter((x) => x === 'recto').length : 0, equal = L.every((l) => l === L[0]);
    let base, name;
    if (!convex) base = name = 'cuadrilátero cóncavo';
    else if (pairs === 2) base = name = right === 4 && equal ? 'cuadrado' : right === 4 ? 'rectángulo' : equal ? 'rombo' : 'romboide';
    else if (pairs === 1) {
      base = 'trapecio';
      const legs = p1 ? [L[1], L[3]] : [L[0], L[2]];
      name = right ? 'trapecio rectángulo' : legs[0] === legs[1] ? 'trapecio isósceles' : 'trapecio escaleno';
    } else base = name = 'trapezoide';
    return { k, convex, pairs, right, equal, tilted, base, name };
  }
  const DEF = {
    cuadrado: '4 lados iguales y 4 ángulos rectos.',
    rectángulo: '4 ángulos rectos y los lados opuestos iguales.',
    rombo: '4 lados iguales, pero sus ángulos no son rectos.',
    romboide: 'lados opuestos paralelos e iguales, sin ángulos rectos y con lados de dos medidas.',
    trapecio: 'solo 2 de sus lados son paralelos.',
    'trapecio rectángulo': 'solo 2 lados paralelos y 2 ángulos rectos.',
    'trapecio isósceles': 'solo 2 lados paralelos, y los otros dos miden lo mismo.',
    trapezoide: 'ningún lado es paralelo a otro.',
    'cuadrilátero cóncavo': 'tiene una esquina hacia dentro (un ángulo de más de 180°).',
  };
  const tiltNote = (s) => (s.tilted ? ' (inclinado)' : '');

  // goals for the geoboard: [level, what to draw, test, one answer]
  const QUADS = [
    [0, 'un cuadrado', (s) => s.name === 'cuadrado', [[1, 1], [3, 1], [3, 3], [1, 3]]],
    [0, 'un rectángulo que no sea un cuadrado', (s) => s.name === 'rectángulo', [[0, 1], [4, 1], [4, 3], [0, 3]]],
    [0, 'un trapecio', (s) => s.base === 'trapecio', [[0, 3], [4, 3], [3, 1], [1, 1]]],
    [1, 'un rombo que no sea un cuadrado', (s) => s.name === 'rombo', [[2, 0], [3, 2], [2, 4], [1, 2]]],
    [1, 'un romboide', (s) => s.name === 'romboide', [[0, 1], [3, 1], [4, 3], [1, 3]]],
    [1, 'un trapecio rectángulo', (s) => s.name === 'trapecio rectángulo', [[0, 1], [3, 1], [4, 3], [0, 3]]],
    [1, 'un trapezoide', (s) => s.name === 'trapezoide', [[0, 0], [3, 0], [4, 3], [0, 2]]],
    [2, 'un cuadrado inclinado (sin lados horizontales ni verticales)', (s) => s.name === 'cuadrado' && s.tilted, [[1, 0], [3, 1], [2, 3], [0, 2]]],
    [2, 'un trapecio isósceles', (s) => s.name === 'trapecio isósceles', [[0, 3], [4, 3], [3, 1], [1, 1]]],
    [2, 'un rectángulo inclinado que no sea un cuadrado', (s) => s.name === 'rectángulo' && s.tilted, [[0, 1], [1, 0], [4, 3], [3, 4]]],
    [2, 'un cuadrilátero cóncavo (con una esquina hacia dentro, como una punta de flecha)', (s) => s.name === 'cuadrilátero cóncavo', [[0, 0], [2, 4], [4, 0], [2, 2]]],
  ];
  const TRIS = [
    [0, 'un triángulo rectángulo', (s) => s.ang === 'rectángulo', [[0, 0], [3, 0], [0, 2]]],
    [0, 'un triángulo isósceles', (s) => s.sides === 'isósceles', [[0, 4], [2, 0], [4, 4]]],
    [1, 'un triángulo obtusángulo', (s) => s.ang === 'obtusángulo', [[0, 2], [4, 2], [1, 1]]],
    [1, 'un triángulo rectángulo isósceles', (s) => s.ang === 'rectángulo' && s.sides === 'isósceles', [[0, 0], [2, 0], [0, 2]]],
    [1, 'un triángulo rectángulo escaleno', (s) => s.ang === 'rectángulo' && s.sides === 'escaleno', [[0, 0], [3, 0], [0, 2]]],
    [1, 'un triángulo acutángulo', (s) => s.ang === 'acutángulo', [[0, 4], [2, 0], [4, 4]]],
    [2, 'un triángulo obtusángulo isósceles', (s) => s.ang === 'obtusángulo' && s.sides === 'isósceles', [[0, 2], [2, 1], [4, 2]]],
    [2, 'un triángulo acutángulo escaleno', (s) => s.ang === 'acutángulo' && s.sides === 'escaleno', [[0, 0], [4, 1], [1, 3]]],
    [2, 'un triángulo rectángulo inclinado (sin lados horizontales ni verticales)', (s) => s.ang === 'rectángulo' && s.tilted, [[0, 1], [1, 0], [4, 3]]],
  ];
  const TRI_DEF = 'Según los lados: equilátero (3 iguales), isósceles (2 iguales), escaleno (ninguno igual). Según los ángulos: acutángulo (3 agudos), rectángulo (1 recto), obtusángulo (1 obtuso).';
  function drawGoal(goals, sides) {
    return (lvl, i) => {
      const pool = goals.filter((g) => g[0] === lvl), [, what, ok, example] = R.pick(pool.length ? pool : goals);
      const quad = sides === 4;
      return {
        type: 'geoboard', sides, example,
        prompt: `Dibuja en el geoplano <b>${what}</b>. Toca los puntos uno a uno: con la ${sides}.ª esquina la figura se cierra sola.`,
        test: (pts) => {
          const s = shape(pts);
          return ok(s) ? '' : `Has dibujado un <b>${s.name}</b>${quad ? tiltNote(s) : ''}. ¡Buscamos ${what.replace(/ \(.*\)/, '')}!`;
        },
        hint: quad ? 'Paralelogramo: lados opuestos paralelos. Trapecio: solo 2 lados paralelos. Trapezoide: ninguno. Para comprobar un ángulo recto, mira si las líneas forman una esquina como la de un folio.' : TRI_DEF,
        explain: quad ? `¡Eso es ${what.replace(/ \(.*\)/, '')}! ${(DEF[what.replace(/^un /, '').replace(/ (inclinado|que).*/, '').replace(/ \(.*/, '')] || '').replace(/^./, (c) => c.toUpperCase())}` : `¡Muy bien! ${TRI_DEF}`,
      };
    };
  }

  // small drawings of quadrilaterals on a 5 × 5 dot grid
  const TEMPLATES = [
    [[0, 0], [2, 0], [2, 2], [0, 2]], [[1, 0], [3, 1], [2, 3], [0, 2]], [[0, 0], [3, 0], [3, 3], [0, 3]], [[0, 1], [1, 0], [2, 1], [1, 2]],
    [[0, 0], [3, 0], [3, 2], [0, 2]], [[0, 1], [1, 0], [3, 2], [2, 3]], [[0, 0], [4, 0], [4, 1], [0, 1]],
    [[0, 1], [2, 0], [4, 1], [2, 2]], [[1, 0], [2, 2], [1, 4], [0, 2]],
    [[0, 0], [3, 0], [4, 2], [1, 2]], [[0, 2], [2, 0], [3, 0], [1, 2]], [[0, 0], [2, 1], [2, 3], [0, 2]],
    [[0, 0], [4, 0], [3, 2], [1, 2]], [[0, 0], [3, 0], [2, 2], [0, 2]], [[0, 0], [4, 0], [2, 2], [1, 2]], [[1, 0], [2, 0], [4, 2], [0, 2]], [[0, 0], [1, 0], [1, 3], [0, 1]],
    [[0, 0], [3, 0], [4, 3], [0, 2]], [[0, 1], [3, 0], [4, 4], [1, 3]], [[2, 0], [3, 1], [2, 4], [1, 1]], [[0, 0], [4, 1], [3, 3], [1, 2]],
  ];
  // the same shape turned or flipped somewhere on the grid
  function place(t) {
    const f = R.pick([([x, y]) => [x, y], ([x, y]) => [y, -x], ([x, y]) => [-x, -y], ([x, y]) => [-y, x], ([x, y]) => [-x, y], ([x, y]) => [x, -y]]);
    let p = t.map(f);
    const mx = Math.min(...p.map((q) => q[0])), my = Math.min(...p.map((q) => q[1]));
    p = p.map(([x, y]) => [x - mx, y - my]);
    const w = Math.max(...p.map((q) => q[0])), h = Math.max(...p.map((q) => q[1])), dx = R.int(0, 4 - w), dy = R.int(0, 4 - h);
    return p.map(([x, y]) => [x + dx, y + dy]);
  }
  function mini(pts, color) {
    const G = 22, P = 10;
    let b = '';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) b += `<circle cx="${P + c * G}" cy="${P + r * G}" r="2.6" fill="#b08a4e"/>`;
    return svg(108, 108, `<rect x="1" y="1" width="106" height="106" rx="10" fill="#f6e3c6"/>${b}<polygon points="${pts.map(([c, r]) => `${P + c * G},${P + r * G}`).join(' ')}" fill="${color || 'rgba(255,157,61,.35)'}" stroke="#1d2340" stroke-width="3" stroke-linejoin="round"/>`, 'mini');
  }
  const SORTS = [
    ['los <b>paralelogramos</b>', (s) => s.pairs === 2, 'Paralelogramos: sus lados opuestos son paralelos dos a dos. Cuadrados, rectángulos, rombos y romboides lo son.'],
    ['los que tienen <b>4 ángulos rectos</b>', (s) => s.right === 4, 'Solo los rectángulos y los cuadrados tienen 4 ángulos rectos (aunque estén inclinados).'],
    ['los <b>trapecios</b>', (s) => s.pairs === 1, 'Trapecios: solo 2 de sus lados son paralelos.'],
    ['los que tienen los <b>4 lados iguales</b>', (s) => s.equal, 'Los rombos y los cuadrados tienen los 4 lados iguales. ¡Ojo con los inclinados!'],
    ['los que <b>no tienen ningún lado paralelo</b> (trapezoides)', (s) => s.pairs === 0, 'Trapezoides: ningún lado es paralelo a otro.'],
    ['los que tienen <b>algún ángulo recto</b>', (s) => s.right > 0, 'Busca esquinas como la de un folio: cuadrados, rectángulos y trapecios rectángulos.'],
  ];
  function gSort(lvl) {
    const [what, ok, why] = R.pick(SORTS.slice(0, [3, 5, 6][lvl]));
    let shapes, targets;
    do {
      shapes = R.sample(TEMPLATES, 6).map(place);
      targets = shapes.map((p, i) => (ok(shape(p)) ? i : -1)).filter((i) => i >= 0);
    } while (targets.length < 1 || targets.length > 4);
    return {
      type: 'pick', layout: 'shapes', prompt: `Toca <b>todos</b> ${what}.`, items: shapes.map((p) => mini(p)), targets,
      hint: 'Mira los lados de dos en dos: ¿van en la misma dirección (paralelos)? ¿Forman esquinas como la de un folio?',
      explain: `${why} Aquí ${targets.length === 1 ? 'había 1' : `había ${targets.length}`}.`,
    };
  }
  // every name that fits a shape: a square is also a rectangle, a rhombus and a parallelogram
  const NAMES = ['cuadrilátero', 'paralelogramo', 'trapecio', 'trapezoide', 'rectángulo', 'rombo', 'cuadrado', 'romboide'];
  const FITS = {
    cuadrado: ['cuadrilátero', 'paralelogramo', 'rectángulo', 'rombo', 'cuadrado'],
    rectángulo: ['cuadrilátero', 'paralelogramo', 'rectángulo'],
    rombo: ['cuadrilátero', 'paralelogramo', 'rombo'],
    romboide: ['cuadrilátero', 'paralelogramo', 'romboide'],
    trapecio: ['cuadrilátero', 'trapecio'],
    trapezoide: ['cuadrilátero', 'trapezoide'],
  };
  function gNames() {
    const want = R.pick(['cuadrado', 'cuadrado', 'rectángulo', 'rombo', 'romboide', 'trapecio', 'trapezoide']);
    let p, s;
    do { p = place(R.pick(TEMPLATES)); s = shape(p); } while (s.base !== want);
    const names = R.shuffle(NAMES.slice()), fit = FITS[s.base];
    return {
      type: 'pick', layout: 'words', items: names, targets: names.map((x, i) => (fit.includes(x) ? i : -1)).filter((i) => i >= 0),
      prompt: `Toca <b>todos</b> los nombres que le sirven a esta figura. ¡Puede tener varios!<div class="scene">${mini(p, 'rgba(88,196,255,.4)').replace('class="fig mini"', 'class="fig mini big"')}</div>`,
      hint: 'Piensa en familias: todo cuadrado es también un rectángulo y un rombo, y todos ellos son paralelogramos y cuadriláteros.',
      explain: `Es un <b>${s.base}</b>: ${DEF[s.base]} Le sirven: <b>${fit.join(', ')}</b>.`,
    };
  }
  // the angles of a triangle add up to 180°, the ones of a quadrilateral 360°
  function triAngles() {
    for (;;) {
      const a = R.int(25, 110), b = R.int(25, 110), c = 180 - a - b;
      if (c >= 20) return [a, b, c];
    }
  }
  const sinSides = (A) => A.map((x) => Math.sin((x * Math.PI) / 180));
  function gMissingAngle(lvl) {
    const kind = R.pick([['tri'], ['tri', 'iso', 'base'], ['iso', 'base', 'rect', 'quad']][lvl]);
    if (kind === 'quad') {
      let A;
      do { A = [R.int(60, 130), R.int(60, 130), R.int(60, 130)]; } while (360 - sum(A) < 40 || 360 - sum(A) > 150);
      return {
        type: 'cells', prompt: `Un cuadrilátero tiene tres ángulos de <b>${A.join('°</b>, <b>')}°</b>. ¿Cuánto mide el cuarto?`,
        html: `<div class="eq big">360° − ${sum(A)}° = ${cell(0)}°</div>`, cells: [{ ans: 360 - sum(A) }],
        hint: 'Los 4 ángulos de un cuadrilátero suman 360°: parte el cuadrilátero en 2 triángulos con una diagonal (180° + 180°).',
        explain: `${A.join(' + ')} = ${sum(A)}, y 360 − ${sum(A)} = <b>${360 - sum(A)}°</b>.`,
      };
    }
    if (kind === 'iso' || kind === 'base') {
      const top = 2 * R.int(15, 60), bs = (180 - top) / 2, A = [bs, bs, top], fig = triangleFig(...sinSides(A), { angles: kind === 'iso' ? ['?', '?', top] : [bs, '?', '?'] });
      if (kind === 'iso') {
        return {
          type: 'cells', prompt: `Este triángulo es <b>isósceles</b>: los dos ángulos de abajo son iguales. ¿Cuánto mide cada uno?<div class="scene">${fig}</div>`,
          html: `<div class="pair"><div class="op known">180° − ${top}° = ${cell(0)}°</div><div class="op ask"><span class="same">↑</span> : 2 = ${cell(1)}°</div></div>`,
          cells: [{ ans: 180 - top, stage: 0 }, { ans: bs, stage: 1 }],
          hint: 'Los 3 ángulos suman 180°. Lo que queda se reparte a partes iguales entre los dos ángulos iguales.',
          explain: `180 − ${top} = ${180 - top}, y ${180 - top} : 2 = <b>${bs}°</b> cada uno.`,
        };
      }
      return {
        type: 'cells', prompt: `Este triángulo es <b>isósceles</b> y uno de los ángulos de abajo mide <b>${bs}°</b>. ¿Cuánto miden los otros dos?<div class="scene">${fig}</div>`,
        html: `<div class="pair"><div class="op known">El otro de abajo: ${cell(0)}°</div><div class="op ask">El de arriba: 180° − ${bs}° − ${bs}° = ${cell(1)}°</div></div>`,
        cells: [{ ans: bs, stage: 0 }, { ans: top, stage: 1 }],
        hint: 'En un triángulo isósceles, los dos ángulos de la base son iguales. Los tres suman 180°.',
        explain: `El otro también mide ${bs}°, y el de arriba 180 − ${2 * bs} = <b>${top}°</b>.`,
      };
    }
    if (kind === 'rect') {
      const a = R.int(20, 70), A = R.shuffle([0, 1, 2]).map((k) => [90, a, 90 - a][k]);
      const hide = A.findIndex((x, i) => x === 90 - a && i !== A.indexOf(a)), shown = A.map((x, i) => (i === hide ? '?' : x));
      return {
        type: 'cells', prompt: `Es un triángulo <b>rectángulo</b> y otro de sus ángulos mide <b>${a}°</b>. ¿Cuánto mide el tercero?<div class="scene">${triangleFig(...sinSides(A), { angles: shown })}</div>`,
        html: `<div class="eq big">180° − 90° − ${a}° = ${cell(0)}°</div>`, cells: [{ ans: 90 - a }],
        hint: 'El ángulo recto mide 90°, así que los otros dos juntos suman 90°.',
        explain: `90 − ${a} = <b>${90 - a}°</b>. Los dos ángulos agudos de un triángulo rectángulo suman 90°.`,
      };
    }
    const A = triAngles(), hide = R.int(0, 2), labels = A.map((x, i) => (i === hide ? '?' : x)), known = A.filter((x, i) => i !== hide);
    return {
      type: 'cells', prompt: `¿Cuánto mide el ángulo que falta?<div class="scene">${triangleFig(...sinSides(A), { angles: labels })}</div>`,
      html: `<div class="eq big">180° − ${known[0]}° − ${known[1]}° = ${cell(0)}°</div>`, cells: [{ ans: A[hide] }],
      hint: 'Los 3 ángulos de cualquier triángulo suman siempre 180°.',
      explain: `${known[0]} + ${known[1]} = ${sum(known)}, y 180 − ${sum(known)} = <b>${A[hide]}°</b>. Es un triángulo ${Math.max(...A) > 90 ? 'obtusángulo' : Math.max(...A) === 90 ? 'rectángulo' : 'acutángulo'}.`,
    };
  }

  // =====================================================================
  // Units
  // =====================================================================
  sub.units.push(
    { id: 'divisiones', section: 'c1', title: 'Divisiones', planet: 'Planeta Casita', emoji: '🏠', color: '#ff9d3d', missions: [
      { id: 'casita', title: 'La casita de la división', desc: 'Cociente, lo que quitas y el resto', rounds: 5, gen: gHouse },
      { id: 'cifras', title: 'Divide cifra a cifra', desc: 'Baja la cifra y sigue', rounds: 4, gen: gLong },
      { id: 'prueba', title: 'La prueba de la división', desc: 'Divisor × cociente + resto = dividendo', rounds: 5, gen: gProof },
      { id: 'problemas', title: 'Problemas de repartir', desc: '¿El cociente, el resto o uno más?', rounds: 5, gen: gProblems },
      { id: 'trucos', title: 'Trucos para dividir', desc: 'Mitad de la mitad, × 2 y : 10…', rounds: 5, gen: gHalves },
    ] },
    { id: 'geoplano', section: 'c1', title: 'Geometría', planet: 'Planeta Geoplano', emoji: '📐', color: '#2fd9a4', missions: [
      { id: 'cuadrilateros', title: 'Dibuja cuadriláteros', desc: 'Cuadrados, rombos, trapecios… en el geoplano', rounds: 5, gen: drawGoal(QUADS, 4) },
      { id: 'clasifica', title: 'Clasifica cuadriláteros', desc: 'Paralelogramos, trapecios y trapezoides', rounds: 4, gen: gSort },
      { id: 'nombres', title: 'Todos sus nombres', desc: 'Un cuadrado también es un rombo', rounds: 4, gen: gNames },
      { id: 'triangulos', title: 'Dibuja triángulos', desc: 'Por sus lados y por sus ángulos', rounds: 5, gen: drawGoal(TRIS, 3) },
      { id: 'angulos', title: 'El ángulo que falta', desc: 'Suman 180° (y 360° en un cuadrilátero)', rounds: 5, gen: gMissingAngle },
    ] },
  );

  // =====================================================================
  // Fewer planets: the 1.er trimestre had one planet per workbook session (21 in
  // all). Sessions on the same topic share a planet now; every mission keeps its
  // stars (m.key) and its place in the session order.
  // =====================================================================
  function merge(id, title, planet, emoji, color, ids) {
    const parts = ids.map((x) => {
      const u = sub.units.find((y) => y.id === x);
      if (!u) throw new Error(`mates5: no unit ${x}`);
      return u;
    });
    const used = new Set();
    const missions = parts.flatMap((u) => u.missions.map((m) => {
      const mid = used.has(m.id) ? `${u.id}-${m.id}` : m.id;
      used.add(mid);
      return Object.assign({}, m, { id: mid, key: m.key || `${u.id}.${m.id}`, desc: u.n ? `Sesión ${u.n} · ${m.desc}` : m.desc });
    }));
    const at = sub.units.indexOf(parts[0]);
    sub.units = sub.units.filter((u) => !parts.includes(u));
    sub.units.splice(at, 0, { id, section: 'c1', title, planet, emoji, color, missions });
  }
  merge('sumas', 'Sumas y restas', 'Planeta Baraja', '🃏', '#ff9d3d', ['u3', 'u4', 'u5', 'u10']);
  merge('estimar', 'Estimamos y redondeamos', 'Nebulosa Tinta', '🌍', '#4fd1c5', ['u6', 'u11']);
  merge('multiplicar', 'Multiplicamos', 'Taller Rectángulo', '🔲', '#ff7a59', ['u7', 'u8']);
  merge('trucosx', 'Multiplicaciones con truco', 'Estrella 1001', '🔮', '#ff6fb1', ['u9', 'u14', 'u15']);
  merge('cuadrados', 'Números cuadrados', 'Planeta Cuadrado', '🟪', '#8b6cff', ['u12', 'u13', 'u20']);
  merge('dividir', 'Dividimos descomponiendo y repartiendo', 'Fábrica de Paquetes', '📦', '#58c4ff', ['u16', 'u17', 'u18', 'u19']);

  S.kit.shape = shape; // lets the automated tests check the geoboard goals
  S.kit.geoGoals = { QUADS, TRIS };
})();
