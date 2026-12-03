/* =====================================================================
   APRENDO · tipos/escenas.js
   Escenas grandes y coloridas, con dibujos propios:
   - colocar: armar el cuerpo, la cara y poner los órganos en su lugar.
              Cada vez que una pieza encaja, Sol explica para qué sirve.
   - higiene: rutinas paso a paso (dientes, manos, ducha, peinarse,
              desodorante). La persona arrastra, frota y toca; después de
              cada paso Sol explica por qué es bueno.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn } = A;
  const sacudir = (e) => { e.classList.remove("casi"); void e.offsetWidth; e.classList.add("casi"); setTimeout(() => e.classList.remove("casi"), 600); };
  const brillar = (...els) => els.forEach((e) => { if (!e) return; e.classList.add("brilla"); setTimeout(() => e.classList.remove("brilla"), 3500); });
  /** Elige la explicación según el grupo: {n: niños, t: adolescentes y adultos} o texto */
  const segun = (x) => (typeof x === "string" ? x : (A.grupo === "ninos" ? x.n : x.t || x.n));
  const PIEL = "#f6c6a0", PIEL_B = "#d99b73";

  /* ================== DIBUJOS: piezas del cuerpo ================== */
  // Cada pieza se dibuja en las coordenadas de la figura completa; "caja" es su recuadro [x, y, ancho, alto].
  A.PIEZAS = {
    /* Cuerpo de un niño o niña (figura de 300 × 500) */
    cabeza: { t: "Cabeza", caja: [92, 6, 116, 124], svg: `<ellipse cx='150' cy='70' rx='56' ry='58' fill='#6d4c41'/><circle cx='104' cy='78' r='11' fill='${PIEL}'/><circle cx='196' cy='78' r='11' fill='${PIEL}'/><circle cx='150' cy='80' r='46' fill='${PIEL}' stroke='${PIEL_B}' stroke-width='3'/><path d='M104 70 Q110 28 150 26 Q192 28 196 70 Q178 48 150 50 Q120 48 104 70Z' fill='#6d4c41'/><circle cx='133' cy='80' r='5' fill='#2b2b2b'/><circle cx='167' cy='80' r='5' fill='#2b2b2b'/><circle cx='122' cy='96' r='7' fill='#ff9aa2' opacity='.6'/><circle cx='178' cy='96' r='7' fill='#ff9aa2' opacity='.6'/><path d='M136 102 Q150 116 164 102' stroke='#a5402d' stroke-width='4' fill='none' stroke-linecap='round'/>`,
      explica: { n: "La cabeza. Adentro está el cerebro, que piensa. En la cara están los ojos, la nariz y la boca.", t: "La cabeza protege el cerebro con los huesos del cráneo. En la cara están los ojos, la nariz, la boca y las orejas, que nos dejan ver, oler, comer, hablar y escuchar." } },
    tronco: { t: "Tronco", caja: [100, 116, 100, 150], svg: `<rect x='138' y='116' width='24' height='22' fill='${PIEL}'/><path d='M104 140 Q150 124 196 140 L198 264 L102 264Z' fill='#29b6f6' stroke='#0288d1' stroke-width='3'/><path d='M138 136 Q150 148 162 136' stroke='#0288d1' stroke-width='3' fill='none'/>`,
      explica: { n: "El tronco está en el centro. Adentro están el corazón, los pulmones y el estómago.", t: "El tronco es la parte central del cuerpo. Tiene el pecho y el abdomen. Adentro guarda órganos muy importantes: corazón, pulmones, estómago, hígado e intestinos." } },
    brazo_izq: { t: "Brazo", caja: [56, 128, 54, 146], svg: `<path d='M102 144 L76 250' stroke='${PIEL}' stroke-width='22' stroke-linecap='round'/><path d='M102 144 L95 170' stroke='#29b6f6' stroke-width='28' stroke-linecap='round'/><circle cx='73' cy='258' r='15' fill='${PIEL}' stroke='${PIEL_B}' stroke-width='2'/>`,
      explica: { n: "Los brazos. Con ellos abrazamos y cargamos cosas. Al final están las manos.", t: "Los brazos son las extremidades superiores. Se doblan en el codo y terminan en las manos, que agarran, escriben y sienten con el tacto." } },
    brazo_der: { t: "Brazo", caja: [190, 128, 54, 146], svg: `<path d='M198 144 L224 250' stroke='${PIEL}' stroke-width='22' stroke-linecap='round'/><path d='M198 144 L205 170' stroke='#29b6f6' stroke-width='28' stroke-linecap='round'/><circle cx='227' cy='258' r='15' fill='${PIEL}' stroke='${PIEL_B}' stroke-width='2'/>`,
      explica: { n: "¡Otro brazo! Tenemos dos brazos y dos manos.", t: "Tenemos dos brazos. Gracias al hombro, el codo y la muñeca se pueden mover en muchas direcciones." } },
    pierna_izq: { t: "Pierna", caja: [98, 256, 54, 222], svg: `<rect x='104' y='258' width='46' height='50' rx='6' fill='#5c6bc0'/><path d='M126 306 L126 448' stroke='${PIEL}' stroke-width='26' stroke-linecap='round'/><ellipse cx='120' cy='462' rx='24' ry='12' fill='#ef5350'/>`,
      explica: { n: "Las piernas. Con ellas caminamos, corremos y saltamos. Al final están los pies.", t: "Las piernas son las extremidades inferiores. Sostienen todo el cuerpo y se doblan en la rodilla. Terminan en los pies." } },
    pierna_der: { t: "Pierna", caja: [148, 256, 54, 222], svg: `<rect x='150' y='258' width='46' height='50' rx='6' fill='#5c6bc0'/><path d='M174 306 L174 448' stroke='${PIEL}' stroke-width='26' stroke-linecap='round'/><ellipse cx='180' cy='462' rx='24' ry='12' fill='#ef5350'/>`,
      explica: { n: "¡Otra pierna! Con las dos piernas nos paramos firmes.", t: "Con las dos piernas mantenemos el equilibrio. Caminar todos los días las mantiene fuertes." } },

    /* Cara (figura de 300 × 300) */
    cabello: { t: "Cabello", caja: [44, 26, 212, 120], svg: `<path d='M50 150 Q44 36 150 30 Q256 36 250 150 Q238 92 150 86 Q62 92 50 150Z' fill='#6d4c41' stroke='#4e342e' stroke-width='3'/>`,
      explica: { n: "El cabello protege la cabeza del sol y del frío.", t: "El cabello protege la cabeza del sol y del frío. Hay que lavarlo y peinarlo seguido." } },
    ojos: { t: "Ojos", caja: [92, 128, 116, 46], svg: `<ellipse cx='118' cy='151' rx='22' ry='18' fill='#fff' stroke='#555' stroke-width='3'/><circle cx='120' cy='152' r='10' fill='#5d4037'/><circle cx='123' cy='148' r='3' fill='#fff'/><ellipse cx='182' cy='151' rx='22' ry='18' fill='#fff' stroke='#555' stroke-width='3'/><circle cx='180' cy='152' r='10' fill='#5d4037'/><circle cx='183' cy='148' r='3' fill='#fff'/>`,
      explica: { n: "Los ojos. Con ellos vemos los colores y todo lo que nos rodea.", t: "Los ojos nos dan el sentido de la vista. Las pestañas y los párpados los protegen del polvo." } },
    nariz: { t: "Nariz", caja: [132, 162, 36, 46], svg: `<path d='M150 166 Q140 190 136 198 Q150 208 164 198 Q160 190 150 166Z' fill='#eaa57e' stroke='${PIEL_B}' stroke-width='3'/>`,
      explica: { n: "La nariz. Con ella olemos y respiramos.", t: "La nariz sirve para oler y para respirar. Por dentro calienta y limpia el aire antes de que llegue a los pulmones." } },
    boca: { t: "Boca", caja: [108, 206, 84, 46], svg: `<path d='M112 214 Q150 214 188 214 Q182 248 150 248 Q118 248 112 214Z' fill='#c62828' stroke='#8e1b1b' stroke-width='3'/><path d='M120 216 L180 216 L178 226 L122 226Z' fill='#fff'/><ellipse cx='150' cy='238' rx='20' ry='7' fill='#ef9a9a'/>`,
      explica: { n: "La boca. Con ella comemos, hablamos y sonreímos.", t: "En la boca están los dientes y la lengua. Sirve para comer, hablar y sentir los sabores con el gusto." } },
    orejas: { t: "Orejas", caja: [30, 128, 240, 66], svg: `<ellipse cx='50' cy='161' rx='16' ry='28' fill='${PIEL}' stroke='${PIEL_B}' stroke-width='3'/><ellipse cx='250' cy='161' rx='16' ry='28' fill='${PIEL}' stroke='${PIEL_B}' stroke-width='3'/>`,
      explica: { n: "Las orejas. Con ellas escuchamos.", t: "Las orejas nos dan el oído. Además, por dentro nos ayudan a mantener el equilibrio." } },

    /* Órganos (figura de 300 × 460) */
    cerebro: { t: "Cerebro", caja: [116, 26, 68, 50], svg: `<path d='M122 58 Q116 34 140 30 Q150 22 162 30 Q186 32 180 56 Q184 72 166 72 L134 72 Q116 72 122 58Z' fill='#f48fb1' stroke='#c2185b' stroke-width='3'/><path d='M134 40 Q142 48 136 56 M150 32 Q144 46 152 54 Q160 62 152 70 M166 40 Q158 50 168 58' stroke='#c2185b' stroke-width='2.5' fill='none'/>`,
      explica: { n: "El cerebro. Piensa, recuerda y manda las órdenes a todo el cuerpo.", t: "El cerebro está dentro del cráneo. Controla todo lo que haces: pensar, recordar, hablar, moverte y sentir. Para cuidarlo, duerme bien, come sano y usa casco al montar bicicleta." } },
    pulmones: { t: "Pulmones", caja: [90, 104, 120, 134], svg: `<path d='M150 104 L150 146' stroke='#90a4ae' stroke-width='10' stroke-linecap='round'/><path d='M150 144 L132 160 M150 144 L168 160' stroke='#90a4ae' stroke-width='7' stroke-linecap='round'/><path d='M140 150 Q96 140 94 200 Q92 236 130 232 Q144 230 144 210Z' fill='#f8a5b8' stroke='#d0587a' stroke-width='3'/><path d='M160 150 Q204 140 206 200 Q208 236 170 232 Q156 230 156 210Z' fill='#f8a5b8' stroke='#d0587a' stroke-width='3'/>`,
      explica: { n: "Los pulmones. Se llenan de aire cuando respiramos.", t: "Los pulmones se llenan de aire cada vez que respiras. Toman el oxígeno que el cuerpo necesita y sacan el aire usado. El humo del cigarro los daña, por eso es mejor no fumar." } },
    corazon: { t: "Corazón", caja: [134, 160, 54, 60], svg: `<path d='M152 168 Q146 160 156 158 L158 172 M170 166 Q178 158 182 166' stroke='#1e88e5' stroke-width='6' fill='none' stroke-linecap='round'/><path d='M160 216 Q136 200 138 182 Q140 168 152 170 Q160 172 162 180 Q166 170 176 172 Q188 176 184 192 Q178 208 160 216Z' fill='#e53935' stroke='#8e1b1b' stroke-width='3'/><path d='M150 182 Q156 196 162 206' stroke='#b71c1c' stroke-width='2' fill='none'/>`,
      explica: { n: "El corazón. Late y lleva la sangre a todo el cuerpo.", t: "El corazón es un músculo del tamaño de tu puño. Late unas 70 veces por minuto y empuja la sangre con oxígeno a todo el cuerpo. Moverte y hacer ejercicio lo mantiene fuerte." } },
    higado: { t: "Hígado", caja: [96, 230, 84, 56], svg: `<path d='M100 244 Q110 230 160 234 Q182 236 176 252 Q168 276 132 282 Q102 286 100 264Z' fill='#a1443b' stroke='#6d2a24' stroke-width='3'/><path d='M150 238 L146 270' stroke='#ffd54f' stroke-width='3'/>`,
      explica: { n: "El hígado limpia la sangre.", t: "El hígado es el órgano interno más grande. Limpia la sangre de sustancias dañinas, ayuda a digerir las grasas y guarda energía. El alcohol le hace mucho daño." } },
    estomago: { t: "Estómago", caja: [154, 222, 56, 70], svg: `<path d='M176 224 Q180 238 194 240 Q212 250 206 272 Q198 292 172 288 Q156 286 160 272 Q174 276 180 266 Q186 254 172 246 Q166 236 170 224Z' fill='#f2b8a0' stroke='#c47a5a' stroke-width='3'/>`,
      explica: { n: "El estómago. Recibe la comida y la deshace.", t: "El estómago es como una bolsa que recibe la comida. Con sus jugos la deshace para que el cuerpo la aproveche. Comer despacio y a sus horas le ayuda." } },
    intestinos: { t: "Intestinos", caja: [106, 290, 88, 90], svg: `<path d='M112 300 Q110 294 120 294 L180 294 Q190 294 188 304 L188 362 Q188 374 176 374 L130 374' fill='none' stroke='#d7a36b' stroke-width='12' stroke-linecap='round'/><path d='M126 312 Q140 304 152 314 Q166 304 174 316 Q160 326 150 320 Q138 332 128 324 Q140 336 152 330 Q166 340 174 332 Q164 350 150 344 Q136 356 128 346' fill='none' stroke='#f0a3a3' stroke-width='9' stroke-linecap='round'/>`,
      explica: { n: "Los intestinos. Sacan lo bueno de la comida.", t: "Los intestinos son tubos muy largos y doblados. Toman lo bueno de la comida y sacan lo que no sirve como caca. Comer frutas, verduras y tomar agua les ayuda a funcionar." } },
    rinones: { t: "Riñones", caja: [92, 262, 116, 54], svg: `<path d='M104 268 Q92 272 94 290 Q96 312 112 310 Q122 308 118 296 Q114 288 120 280 Q120 266 104 268Z' fill='#8e2c3f' stroke='#5a1a28' stroke-width='3'/><path d='M196 268 Q208 272 206 290 Q204 312 188 310 Q178 308 182 296 Q186 288 180 280 Q180 266 196 268Z' fill='#8e2c3f' stroke='#5a1a28' stroke-width='3'/>`,
      explica: { n: "Los riñones limpian la sangre y hacen el pis.", t: "Tenemos dos riñones con forma de frijol, en la parte de atrás. Limpian la sangre y forman la orina. Tomar agua todos los días les ayuda a trabajar bien." } }
  };

  /* Figuras de fondo para cada juego */
  const FIG = {
    cuerpo: { w: 300, h: 500, fondo: () => "" },
    cara: { w: 300, h: 300, fondo: () => `<rect x='126' y='236' width='48' height='40' fill='${PIEL}'/><path d='M70 300 Q150 250 230 300Z' fill='#29b6f6'/><circle cx='150' cy='160' r='100' fill='${PIEL}' stroke='${PIEL_B}' stroke-width='4'/><circle cx='104' cy='196' r='13' fill='#ff9aa2' opacity='.55'/><circle cx='196' cy='196' r='13' fill='#ff9aa2' opacity='.55'/>` },
    organos: { w: 300, h: 460, fondo: () => `<circle cx='150' cy='54' r='44' fill='#f3d2bd' stroke='#c89a7e' stroke-width='3'/><rect x='136' y='94' width='28' height='22' fill='#f3d2bd'/><path d='M84 128 Q150 104 216 128 L212 300 Q210 380 196 410 L104 410 Q90 380 88 300Z' fill='#f3d2bd' stroke='#c89a7e' stroke-width='3'/><path d='M84 130 L58 300 M216 130 L242 300' stroke='#f3d2bd' stroke-width='26' stroke-linecap='round'/><path d='M84 128 Q150 104 216 128 L212 300 Q210 380 196 410 L104 410 Q90 380 88 300Z' fill='url(#cuadros)' opacity='.25'/><defs><pattern id='cuadros' width='16' height='16' patternUnits='userSpaceOnUse'><path d='M16 0H0V16' fill='none' stroke='#90a4ae' stroke-width='1'/></pattern></defs>` }
  };
  const svgPieza = (k, extra = "") => { const p = A.PIEZAS[k], [x, y, w, h] = p.caja; return `<svg viewBox='${x} ${y} ${w} ${h}' preserveAspectRatio='xMidYMid meet' ${extra}>${p.svg}</svg>`; };

  /* ================== COLOCAR piezas en la figura ================== */
  A.TIPOS.colocar = function (ex, ctx) {
    const F = FIG[ex.figura];
    const guia = ex.guia !== false;
    let faltan = ex.piezas.length;
    const fig = el("div", { class: "figura-colocar f-" + ex.figura, "data-zone": "1", role: "button", tabindex: "0", "aria-label": "Figura: toca o suelta aquí la pieza", style: `aspect-ratio:${F.w}/${F.h};--ar:${F.w / F.h}` });
    let fondo = `<svg viewBox='0 0 ${F.w} ${F.h}' class='fig-fondo' aria-hidden='true'>${F.fondo()}`;
    // siluetas de guía: la forma de cada pieza en gris punteado
    if (guia) ex.piezas.forEach((k) => { fondo += `<g class='sombra-pieza' data-k='${k}'>${A.PIEZAS[k].svg}</g>`; });
    fig.innerHTML = fondo + "</svg>";
    const bandeja = el("div", { class: "bandeja-piezas-cuerpo" });
    A.shuffle(ex.piezas).forEach((k) => {
      const b = btn("", null, "pieza-cuerpo", { "data-item": "1", "data-k": k, "aria-label": A.PIEZAS[k].t });
      b.innerHTML = svgPieza(k, "aria-hidden='true'") + `<span class='pieza-nombre'>${A.PIEZAS[k].t}</span>`;
      bandeja.append(b);
    });
    ctx.cuerpo.append(el("div", { class: "colocar-juego" }, fig, bandeja));
    const poner = (it, punto) => {
      if (ctx.resuelto) return;
      const k = it.dataset.k, p = A.PIEZAS[k], [x, y, w, h] = p.caja;
      const r = fig.getBoundingClientRect();
      const gx = ((punto.x - r.left) / r.width) * F.w, gy = ((punto.y - r.top) / r.height) * F.h;
      const m = Math.max(22, Math.min(w, h) * 0.35); // margen generoso para dedos pequeños
      if (gx < x - m || gx > x + w + m || gy < y - m || gy > y + h + m) {
        sacudir(it);
        return ctx.intento(ex.donde && ex.donde[k] ? ex.donde[k] : p.t + " va en otro lugar. Mira la sombra.");
      }
      const puesta = el("div", { class: "pieza-puesta", style: `left:${(x / F.w) * 100}%;top:${(y / F.h) * 100}%;width:${(w / F.w) * 100}%;height:${(h / F.h) * 100}%;z-index:${2 + ex.piezas.indexOf(k)}` });
      puesta.innerHTML = svgPieza(k, "aria-hidden='true'");
      fig.append(puesta);
      const sombra = A.$(`.sombra-pieza[data-k="${k}"]`, fig); if (sombra) sombra.remove();
      it.remove(); A.sfx.bien(); faltan--;
      A.Sol.decir(segun(p.explica), "cheer");
      A.Motor.fbActual.className = "ej-fb parcial"; A.Motor.fbActual.textContent = "✓ " + p.t;
      if (!faltan) setTimeout(() => ctx.correcto(ex.fin || "", { silencio: true }), 400);
    };
    A.dnd(ctx.cuerpo, { onDrop: (it, z, punto) => poner(it, punto) });
    ctx.pistaFn = () => {
      const it = A.$("[data-item]", bandeja); if (!it) return;
      brillar(it);
      const [x, y, w, h] = A.PIEZAS[it.dataset.k].caja;
      const mark = el("div", { class: "marca-pista", style: `left:${(x / F.w) * 100}%;top:${(y / F.h) * 100}%;width:${(w / F.w) * 100}%;height:${(h / F.h) * 100}%` });
      fig.append(mark); setTimeout(() => mark.remove(), 3000);
      A.Sol.decir(ex.donde && ex.donde[it.dataset.k] ? ex.donde[it.dataset.k] : "Lleva la pieza que brilla al lugar que brilla.", "point");
    };
  };

  /* ================== DIBUJOS: escenas de higiene ================== */
  const HERR = {
    pasta: `<svg viewBox='0 0 100 100'><rect x='18' y='34' width='60' height='32' rx='8' fill='#42a5f5' stroke='#1565c0' stroke-width='3' transform='rotate(-20 50 50)'/><rect x='72' y='34' width='14' height='18' rx='3' fill='#fff' stroke='#90a4ae' stroke-width='3' transform='rotate(-20 50 50)'/><path d='M30 52 L60 40' stroke='#fff' stroke-width='5' transform='rotate(-20 50 50)'/></svg>`,
    cepillo: `<svg viewBox='0 0 100 100'><rect x='10' y='58' width='70' height='12' rx='6' fill='#ff7043' transform='rotate(-30 50 64)'/><rect x='62' y='34' width='24' height='14' rx='4' fill='#fff' stroke='#b0bec5' stroke-width='3' transform='rotate(-30 50 64)'/><ellipse class='pasta-en-cepillo' cx='74' cy='30' rx='13' ry='7' fill='#e3f2fd' stroke='#64b5f6' stroke-width='3' transform='rotate(-30 50 64)'/></svg>`,
    vaso: `<svg viewBox='0 0 100 100'><path d='M26 18 L74 18 L68 88 L32 88Z' fill='#e1f5fe' stroke='#4fc3f7' stroke-width='4'/><path d='M29 42 L71 42 L68 88 L32 88Z' fill='#81d4fa'/></svg>`,
    jabon: `<svg viewBox='0 0 100 100'><rect x='16' y='34' width='68' height='40' rx='18' fill='#f48fb1' stroke='#c2185b' stroke-width='3'/><circle cx='30' cy='26' r='8' fill='#e1f5fe' stroke='#81d4fa' stroke-width='2'/><circle cx='46' cy='20' r='6' fill='#e1f5fe' stroke='#81d4fa' stroke-width='2'/></svg>`,
    toalla: `<svg viewBox='0 0 100 100'><rect x='20' y='20' width='60' height='64' rx='8' fill='#ffcc80' stroke='#ef6c00' stroke-width='3'/><path d='M20 70 H80 M20 76 H80' stroke='#ef6c00' stroke-width='3'/></svg>`,
    champu: `<svg viewBox='0 0 100 100'><rect x='30' y='30' width='40' height='60' rx='10' fill='#9575cd' stroke='#5e35b1' stroke-width='3'/><rect x='40' y='14' width='20' height='18' rx='4' fill='#ede7f6' stroke='#5e35b1' stroke-width='3'/><circle cx='50' cy='60' r='9' fill='#fff' opacity='.8'/></svg>`,
    peine: `<svg viewBox='0 0 100 100'><rect x='14' y='38' width='72' height='16' rx='6' fill='#26a69a'/>${Array.from({ length: 9 }, (_, i) => `<rect x='${18 + i * 7.5}' y='52' width='4' height='22' rx='2' fill='#26a69a'/>`).join("")}</svg>`,
    desodorante: `<svg viewBox='0 0 100 100'><rect x='32' y='30' width='36' height='60' rx='10' fill='#4db6ac' stroke='#00796b' stroke-width='3'/><rect x='34' y='12' width='32' height='20' rx='8' fill='#e0f2f1' stroke='#00796b' stroke-width='3'/></svg>`
  };
  const NOMBRE_H = { pasta: "Pasta dental", cepillo: "Cepillo", vaso: "Vaso con agua", jabon: "Jabón", toalla: "Toalla", champu: "Champú", peine: "Peine", desodorante: "Desodorante" };

  // Cara grande con la boca abierta (como en tu imagen de referencia)
  const cara = (extra = "") => `
    <circle cx='200' cy='180' r='128' fill='${PIEL}' stroke='${PIEL_B}' stroke-width='4'/>
    <ellipse cx='72' cy='190' rx='18' ry='28' fill='${PIEL}' stroke='${PIEL_B}' stroke-width='3'/><ellipse cx='328' cy='190' rx='18' ry='28' fill='${PIEL}' stroke='${PIEL_B}' stroke-width='3'/>
    <g class='pelo-ordenado'><path d='M74 170 Q66 50 200 44 Q334 50 326 170 Q310 96 200 92 Q90 96 74 170Z' fill='#8d6e63'/></g>
    <g class='pelo-desordenado'><path d='M70 170 Q50 70 120 56 L110 30 L150 50 L160 18 L190 46 L215 14 L232 48 L268 24 L270 58 Q340 70 330 170 Q312 100 200 96 Q88 100 70 170Z' fill='#8d6e63'/></g>
    <path d='M138 150 Q152 138 166 150 M234 150 Q248 138 262 150' stroke='#5d4037' stroke-width='5' fill='none' stroke-linecap='round'/>
    <circle cx='118' cy='196' r='16' fill='#ff9aa2' opacity='.55'/><circle cx='282' cy='196' r='16' fill='#ff9aa2' opacity='.55'/>${extra}`;
  const boca = `
    <path d='M128 206 Q200 200 272 206 Q268 290 200 292 Q132 290 128 206Z' fill='#7b1e2b' stroke='#5a1520' stroke-width='4'/>
    <ellipse cx='200' cy='272' rx='46' ry='16' fill='#e57373'/>
    ${Array.from({ length: 5 }, (_, i) => `<rect x='${143 + i * 23}' y='206' width='21' height='24' rx='6' fill='#fffdf5' stroke='#e0dccd' stroke-width='2'/>`).join("")}
    ${Array.from({ length: 5 }, (_, i) => `<rect x='${143 + i * 23}' y='256' width='21' height='22' rx='6' fill='#fffdf5' stroke='#e0dccd' stroke-width='2'/>`).join("")}
    <g class='suciedad'>${[[154, 216], [190, 220], [226, 214], [168, 266], [212, 268], [242, 262]].map(([x, y]) => `<circle cx='${x}' cy='${y}' r='9' fill='#c6e05a' opacity='.9'/><circle cx='${x - 3}' cy='${y - 2}' r='1.8' fill='#333'/><circle cx='${x + 3}' cy='${y - 2}' r='1.8' fill='#333'/>`).join("")}</g>
    <g class='cepillo-en-boca'><rect x='250' y='232' width='120' height='12' rx='6' fill='#ff7043' transform='rotate(12 250 238)'/><rect x='226' y='226' width='30' height='16' rx='4' fill='#fff' stroke='#b0bec5' stroke-width='3' transform='rotate(12 250 238)'/><ellipse class='pasta-boca' cx='238' cy='224' rx='14' ry='6' fill='#e3f2fd' stroke='#64b5f6' stroke-width='2'/></g>
    <g class='brillos'><text x='150' y='225' font-size='22'>✨</text><text x='230' y='275' font-size='22'>✨</text></g>`;
  const cuerpoSup = `<path d='M80 420 Q90 312 200 304 Q310 312 320 420Z' fill='${PIEL}' stroke='${PIEL_B}' stroke-width='3'/><rect x='170' y='292' width='60' height='26' fill='${PIEL}'/>`;
  const polera = `<path d='M78 420 Q86 318 200 310 Q314 318 322 420Z' fill='#26c6da' stroke='#00838f' stroke-width='3'/><rect x='170' y='292' width='60' height='22' fill='${PIEL}'/>`;
  const ESCENAS = {
    dientes: { w: 400, h: 420, svg: () => `<rect width='400' height='420' rx='30' fill='#e3f6ff'/>${polera}${cara(boca)}`,
      zonas: { boca: [120, 196, 160, 104], cepillo: null } },
    peinarse: { w: 400, h: 420, svg: () => `<rect width='400' height='420' rx='30' fill='#fff3e0'/>${polera}${cara(`<path d='M160 236 Q200 262 240 236' stroke='#a5402d' stroke-width='6' fill='none' stroke-linecap='round'/>`)}`,
      zonas: { cabello: [60, 20, 280, 120] } },
    ducha: { w: 400, h: 420, svg: () => `<rect width='400' height='420' rx='30' fill='#e0f7fa'/><g class='azulejos'>${Array.from({ length: 6 }, (_, i) => `<line x1='0' y1='${70 * i}' x2='400' y2='${70 * i}' stroke='#b2ebf2' stroke-width='2'/>`).join("")}</g>
        <path d='M330 10 L330 40 Q330 50 316 50 L270 50' stroke='#90a4ae' stroke-width='10' fill='none' stroke-linecap='round'/><ellipse cx='262' cy='56' rx='34' ry='12' fill='#b0bec5' stroke='#78909c' stroke-width='3'/>
        <g class='chorro'>${Array.from({ length: 7 }, (_, i) => `<line x1='${240 + i * 7}' y1='68' x2='${210 + i * 9}' y2='300' stroke='#4fc3f7' stroke-width='4' stroke-dasharray='14 10' opacity='.8'/>`).join("")}</g>
        ${cuerpoSup}${cara(`<path d='M160 236 Q200 262 240 236' stroke='#a5402d' stroke-width='6' fill='none' stroke-linecap='round'/>`)}
        <g class='toalla-puesta'><path d='M82 420 Q96 330 200 326 Q304 330 318 420Z' fill='#ffcc80' stroke='#ef6c00' stroke-width='3'/></g>`,
      zonas: { ducha: [220, 30, 90, 50], cabello: [70, 30, 260, 110], cuerpo: [90, 310, 220, 110], agua: [200, 80, 120, 200], axila: [280, 330, 60, 70] } },
    manos: { w: 400, h: 420, svg: () => `<rect width='400' height='420' rx='30' fill='#f1f8e9'/>
        <path d='M40 300 L360 300 L330 400 Q200 420 70 400Z' fill='#eceff1' stroke='#90a4ae' stroke-width='4'/><ellipse cx='200' cy='312' rx='140' ry='18' fill='#cfd8dc'/>
        <rect x='186' y='20' width='28' height='60' rx='6' fill='#90a4ae'/><path d='M200 76 L200 104 Q200 116 186 116 L176 116' stroke='#90a4ae' stroke-width='22' fill='none' stroke-linecap='round'/><rect x='170' y='10' width='60' height='16' rx='8' fill='#e53935' class='llave'/>
        <g class='chorro'><rect x='166' y='120' width='16' height='160' rx='8' fill='#4fc3f7' opacity='.85'/></g>
        <g class='manos-dibujo'>
          <path d='M120 260 Q100 200 118 170 Q124 160 132 170 L136 200 L140 150 Q146 138 154 150 L156 196 L162 146 Q170 134 178 148 L178 200 L186 162 Q194 152 200 164 L196 230 Q194 270 160 280 Q132 282 120 260Z' fill='${PIEL}' stroke='${PIEL_B}' stroke-width='3'/>
          <path d='M280 260 Q300 200 282 170 Q276 160 268 170 L264 200 L260 150 Q254 138 246 150 L244 196 L238 146 Q230 134 222 148 L222 200 L214 162 Q206 152 200 164 L204 230 Q206 270 240 280 Q268 282 280 260Z' fill='${PIEL}' stroke='${PIEL_B}' stroke-width='3'/>
          <g class='suciedad'>${[[140, 230], [170, 210], [236, 220], [262, 240], [156, 256], [246, 196]].map(([x, y]) => `<circle cx='${x}' cy='${y}' r='9' fill='#a5d65a' opacity='.9'/><circle cx='${x - 3}' cy='${y - 2}' r='1.8' fill='#333'/><circle cx='${x + 3}' cy='${y - 2}' r='1.8' fill='#333'/>`).join("")}</g>
        </g>`,
      zonas: { cano: [160, 4, 80, 110], manos: [100, 140, 200, 150], agua: [150, 110, 50, 180] } }
  };

  /* ================== HIGIENE paso a paso ================== */
  A.TIPOS.higiene = function (ex, ctx) {
    const E = ESCENAS[ex.escena];
    let i = 0;
    const juego = el("div", { class: "higiene-juego e-" + ex.escena + (ex.escena === "peinarse" ? " pelo-mal" : "") });
    const escena = el("div", { class: "escena-hig", style: `aspect-ratio:${E.w}/${E.h}` });
    escena.innerHTML = `<svg viewBox='0 0 ${E.w} ${E.h}' class='escena-svg' aria-hidden='true'>${E.svg()}</svg>`;
    const zonas = {};
    Object.entries(E.zonas).forEach(([k, z]) => {
      if (!z) return;
      const [x, y, w, h] = z;
      zonas[k] = el("div", { class: "zona-hig", "data-zone": k, "data-z": k, tabindex: "0", role: "button", "aria-label": k, style: `left:${(x / E.w) * 100}%;top:${(y / E.h) * 100}%;width:${(w / E.w) * 100}%;height:${(h / E.h) * 100}%` });
      escena.append(zonas[k]);
    });
    const cursor = el("div", { class: "cursor-herr", "aria-hidden": "true" });
    escena.append(cursor);
    const herrs = [...new Set(ex.pasos.map((p) => p.herr).filter(Boolean))];
    const bandeja = el("div", { class: "bandeja-hig" });
    herrs.forEach((h) => {
      const b = btn("", null, "herr-hig h-" + h, { "data-item": "1", "data-h": h, "aria-label": NOMBRE_H[h] });
      b.innerHTML = HERR[h] + `<span>${NOMBRE_H[h]}</span>`;
      bandeja.append(b);
    });
    const puntos = el("div", { class: "pasos-puntos", "aria-hidden": "true" }, ex.pasos.map(() => el("span")));
    const instr = el("div", { class: "instruccion", "aria-live": "polite" });
    const barra = el("div", { class: "frotar-barra", "aria-hidden": "true" }, el("i"));
    juego.append(puntos, instr, el("div", { class: "hig-cuerpo" }, escena, bandeja));
    ctx.cuerpo.append(juego);
    ctx.sinAutoLeer = true;

    const pintarPaso = () => {
      const p = ex.pasos[i];
      A.$$("span", puntos).forEach((s, k) => { s.className = k < i ? "hecho" : k === i ? "actual" : ""; });
      A.$$(".herr-hig", bandeja).forEach((b) => b.classList.toggle("toca", !!p && b.dataset.h === p.herr && p.tipo === "arrastrar"));
      A.$$(".zona-hig", escena).forEach((z) => z.classList.toggle("activa", !!p && z.dataset.z === p.zona));
      if (!p) return;
      instr.replaceChildren(el("span", { class: "instr-n" }, String(i + 1)), el("span", {}, p.t),
        btn("🔊", () => A.voz.hablar(p.t, { forzar: true }), "btn-oir", { "aria-label": "Escuchar el paso" }));
      if (p.tipo === "frotar") { barra.querySelector("i").style.width = "0%"; instr.append(barra); }
      // en el cepillo: aceptar la pasta encima
      const bc = A.$(".h-cepillo", bandeja);
      if (bc) { if (p.zona === "cepillo") bc.setAttribute("data-zone", "cepillo"); else bc.removeAttribute("data-zone"); }
    };
    const completar = () => {
      const p = ex.pasos[i];
      if (p.estado) p.estado.split(" ").forEach((c) => juego.classList.add(c));
      if (p.quita) p.quita.split(" ").forEach((c) => juego.classList.remove(c));
      A.sfx.bien();
      i++;
      const msg = segun(p.explica);
      if (i >= ex.pasos.length) {
        pintarPaso();
        instr.replaceChildren(el("span", { class: "instr-fin" }, "🌟 " + (ex.fin || "¡Muy bien!")));
        A.Sol.decir(msg, "cheer");
        setTimeout(() => ctx.correcto("", { silencio: true }), 300);
      } else {
        A.Sol.decir(msg, "jump");
        pintarPaso();
      }
    };
    pintarPaso();
    setTimeout(() => { if (!ctx.resuelto && i === 0) A.voz.hablar(ex.pasos[0].t); }, 400);

    // Arrastrar herramientas a una zona
    A.dnd(ctx.cuerpo, {
      onDrop(it, z) {
        if (ctx.resuelto) return;
        const p = ex.pasos[i]; if (!p) return;
        if (p.tipo !== "arrastrar") { sacudir(it); return ctx.intento(p.t); }
        if (it.dataset.h !== p.herr) { sacudir(it); return ctx.intento("Ahora usa: " + NOMBRE_H[p.herr].toLowerCase() + "."); }
        if (z.dataset.zone !== p.zona) { sacudir(it); return ctx.intento(p.donde || "Ponlo en otro lugar. Mira lo que brilla."); }
        completar();
      }
    });
    // Tocar una zona (abrir el caño, la ducha, enjuagar)
    escena.addEventListener("click", (e) => {
      const z = e.target.closest(".zona-hig");
      const p = ex.pasos[i];
      if (!z || !p || ctx.resuelto || juego.querySelector(".elegido")) return;
      if (p.tipo === "tocar") { if (z.dataset.z === p.zona) completar(); else ctx.intento(p.t); }
      else if (p.tipo === "arrastrar") ctx.intento("Primero lleva " + NOMBRE_H[p.herr].toLowerCase() + ".");
    });
    // Frotar con el dedo dentro de la zona
    let frotando = false, ultimo = null, avance = 0;
    const enZona = (e, k) => { const r = zonas[k].getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
    escena.addEventListener("pointerdown", (e) => {
      const p = ex.pasos[i];
      if (!p || p.tipo !== "frotar" || ctx.resuelto) return;
      e.preventDefault();
      frotando = true; ultimo = [e.clientX, e.clientY]; escena.setPointerCapture(e.pointerId);
      cursor.innerHTML = p.herr ? HERR[p.herr] : "";
      cursor.classList.add("on"); moverCursor(e);
    });
    escena.addEventListener("pointermove", (e) => {
      if (!frotando) return;
      e.preventDefault();
      const p = ex.pasos[i]; moverCursor(e);
      if (!p || p.tipo !== "frotar" || !enZona(e, p.zona)) { ultimo = [e.clientX, e.clientY]; return; }
      const d = Math.hypot(e.clientX - ultimo[0], e.clientY - ultimo[1]); ultimo = [e.clientX, e.clientY];
      const r = zonas[p.zona].getBoundingClientRect();
      avance += d / (r.width * (p.veces || 5));
      const pct = Math.min(1, avance);
      barra.querySelector("i").style.width = pct * 100 + "%";
      juego.style.setProperty("--sucio", String(1 - pct));
      if (p.espuma && Math.random() < 0.35) {
        const er = escena.getBoundingClientRect();
        const b = el("span", { class: "espuma-hig", style: `left:${((e.clientX - er.left) / er.width) * 100 + A.rnd(-5, 5)}%;top:${((e.clientY - er.top) / er.height) * 100 + A.rnd(-5, 5)}%;--t:${A.rnd(14, 30)}px` });
        escena.append(b);
      }
      if (pct >= 1) { frotando = false; avance = 0; cursor.classList.remove("on"); juego.style.removeProperty("--sucio"); completar(); }
    });
    const soltar = () => { frotando = false; cursor.classList.remove("on"); };
    escena.addEventListener("pointerup", soltar);
    escena.addEventListener("pointercancel", soltar);
    function moverCursor(e) { const r = escena.getBoundingClientRect(); cursor.style.left = e.clientX - r.left + "px"; cursor.style.top = e.clientY - r.top + "px"; }

    ctx.pistaFn = () => {
      const p = ex.pasos[i]; if (!p) return;
      brillar(zonas[p.zona] || null, p.herr && p.tipo === "arrastrar" ? A.$(".h-" + p.herr, bandeja) : null);
      A.Sol.decir(p.t + (p.tipo === "frotar" ? " Mueve el dedo de un lado a otro." : ""), "point");
    };
  };
  A.ESCENAS_HIG = ESCENAS;
})();
