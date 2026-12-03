/* =====================================================================
   APRENDO · tipos/sistemas.js
   «Viaje por mi cuerpo»: lámina interactiva de los sistemas del cuerpo.
   Silueta azul, nombres a la izquierda con líneas que apuntan a cada
   órgano y una bandeja con los órganos dibujados para arrastrar.
   Modos:
     - colocar: arrastra cada órgano a su nombre o a su lugar.
     - recorrido: toca en orden por dónde pasa la comida o el aire,
       y mira cómo avanza.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn } = A;

  // Escenario: 600 x 560. El cuerpo se dibuja en su propio sistema (300 x 540) desplazado.
  const W = 600, H = 560, BX = 285, BY = 12;
  const NS = "http://www.w3.org/2000/svg";

  /* ---------------- Órganos ----------------
     caja: [x, y, w, h] en coordenadas del cuerpo; punto: [x, y] adonde apunta la línea. */
  const ORG = {
    cerebro: { t: "Cerebro", caja: [112, 28, 76, 58], punto: [150, 56], svg: `<ellipse cx='150' cy='57' rx='36' ry='27' fill='url(#gCerebro)' stroke='#b4536d' stroke-width='2.5'/><path d='M150 32 V82 M126 44 Q138 50 130 62 Q122 70 132 76 M174 44 Q162 50 170 62 Q178 70 168 76 M120 58 Q128 56 128 50 M180 58 Q172 56 172 50' stroke='#b4536d' stroke-width='2.4' fill='none' stroke-linecap='round'/>`,
      n: "El cerebro piensa, recuerda y manda órdenes a todo el cuerpo.", ad: "El cerebro controla todo: pensar, sentir, moverse y recordar. Dormir bien y usar casco lo protegen." },
    nariz: { t: "Nariz", caja: [136, 64, 28, 30], punto: [150, 80], svg: `<path d='M144 68 Q150 62 156 68 L161 88 Q150 94 139 88Z' fill='#f6b49a' stroke='#c46e52' stroke-width='2.4'/><ellipse cx='145' cy='87' rx='3' ry='2' fill='#8a3b28'/><ellipse cx='155' cy='87' rx='3' ry='2' fill='#8a3b28'/>`,
      n: "Por la nariz entra el aire. Sus pelitos lo limpian.", ad: "La nariz calienta, humedece y limpia el aire con sus pelitos y su moco antes de que llegue a los pulmones." },
    boca: { t: "Boca", caja: [132, 92, 36, 20], punto: [150, 102], svg: `<path d='M134 98 Q150 92 166 98 Q162 112 150 112 Q138 112 134 98Z' fill='#c93a4f' stroke='#8c1f30' stroke-width='2.4'/><path d='M138 99 H162' stroke='#fff' stroke-width='3'/><ellipse cx='150' cy='107' rx='8' ry='3.5' fill='#f08a95'/>`,
      n: "La boca. Aquí empieza el viaje de la comida: los dientes la muelen y la saliva la ablanda.", ad: "En la boca los dientes trituran la comida y la saliva la humedece y empieza a digerirla. Masticar bien ayuda a todo el cuerpo." },
    esofago: { t: "Esófago", caja: [148, 104, 24, 140], toque: [150, 128, 22, 96], punto: [158, 170], svg: `<path d='M155 108 Q158 170 168 240' stroke='#e7836f' stroke-width='8' fill='none' stroke-linecap='round'/><path d='M155 108 Q158 170 168 240' stroke='#ffb8a6' stroke-width='2.5' fill='none' stroke-linecap='round'/>`,
      n: "El esófago es un tubo que lleva la comida de la boca al estómago.", ad: "El esófago es un tubo muscular de unos 25 centímetros. Empuja la comida hacia el estómago con movimientos como olas." },
    traquea: { t: "Tráquea", caja: [134, 104, 24, 74], toque: [134, 122, 22, 50], punto: [145, 140], svg: `<path d='M145 108 V170' stroke='#8fd0e8' stroke-width='10' stroke-linecap='round'/><path d='M145 110 V168' stroke='#4a9bbd' stroke-width='10' stroke-dasharray='2 5'/><path d='M145 168 Q134 172 126 182 M145 168 Q158 172 166 182' stroke='#8fd0e8' stroke-width='7' fill='none' stroke-linecap='round'/>`,
      n: "La tráquea es un tubo que lleva el aire a los pulmones.", ad: "La tráquea es un tubo con anillos duros que lo mantienen abierto. Lleva el aire de la garganta a los pulmones." },
    pulmones: { t: "Pulmones", caja: [98, 156, 104, 88], punto: [118, 200], svg: `<g class='late-resp'><path d='M140 166 Q118 156 106 186 Q96 216 102 238 Q122 246 142 232 Z' fill='url(#gPulmon)' stroke='#b24c5c' stroke-width='2.5'/><path d='M160 166 Q182 156 194 186 Q204 216 198 238 Q178 246 158 232 Z' fill='url(#gPulmon)' stroke='#b24c5c' stroke-width='2.5'/><path d='M132 180 Q120 196 122 220 M168 180 Q180 196 178 220' stroke='#c9606f' stroke-width='2' fill='none'/></g>`,
      n: "Los pulmones se inflan como globos cuando respiras. Toman el aire bueno.", ad: "En los pulmones el oxígeno pasa a la sangre y sale el dióxido de carbono. El cigarro los daña; el ejercicio los fortalece." },
    diafragma: { t: "Diafragma", caja: [96, 230, 108, 24], punto: [112, 244], svg: `<path d='M98 250 Q150 222 202 250' stroke='#d0805d' stroke-width='7' fill='none' stroke-linecap='round'/>`,
      n: "El diafragma es un músculo que sube y baja para ayudarte a respirar.", ad: "El diafragma es un músculo debajo de los pulmones. Cuando baja, entra el aire; cuando sube, sale." },
    corazon: { t: "Corazón", caja: [146, 184, 38, 36], punto: [164, 200], svg: `<g class='late'><path d='M165 218 Q146 204 148 192 Q150 182 160 184 Q164 186 165 190 Q166 186 170 184 Q182 182 182 194 Q182 206 165 218Z' fill='url(#gCorazon)' stroke='#7e1020' stroke-width='2.5'/><path d='M160 184 Q158 176 162 172 M170 184 Q174 176 178 176' stroke='#c62b3d' stroke-width='4' fill='none' stroke-linecap='round'/></g>`,
      n: "El corazón late todo el tiempo y mueve la sangre por el cuerpo.", ad: "El corazón es un músculo del tamaño de tu puño. Late unas 100 000 veces al día y bombea la sangre a todo el cuerpo." },
    arterias: { t: "Arterias", caja: [40, 150, 200, 380], punto: [72, 300], svg: `<path d='M168 198 Q120 160 92 172 Q66 230 58 340 M170 196 Q182 160 208 172 Q236 230 244 340 M164 214 Q160 290 140 352 Q130 430 128 516 M166 214 Q172 300 162 352 Q170 430 174 516' stroke='#e23b4e' stroke-width='3.5' fill='none' stroke-linecap='round'/>`,
      n: "Las arterias llevan la sangre del corazón a todo el cuerpo.", ad: "Las arterias llevan sangre con oxígeno desde el corazón a todo el cuerpo. Se dibujan de rojo." },
    venas: { t: "Venas", caja: [40, 150, 200, 380], punto: [234, 300], svg: `<path d='M158 200 Q112 168 86 178 Q62 236 52 340 M160 200 Q188 168 214 178 Q240 236 250 340 M158 216 Q150 290 132 352 Q122 430 120 516 M160 216 Q178 300 170 352 Q178 430 182 516' stroke='#3d6fd8' stroke-width='3.5' fill='none' stroke-linecap='round'/>`,
      n: "Las venas traen la sangre de vuelta al corazón.", ad: "Las venas devuelven la sangre al corazón para que vuelva a cargarse de oxígeno. Se dibujan de azul." },
    higado: { t: "Hígado", caja: [98, 244, 74, 44], punto: [118, 264], svg: `<path d='M100 254 Q132 242 170 252 Q164 280 128 286 Q104 286 100 254Z' fill='url(#gHigado)' stroke='#5b1f16' stroke-width='2.5'/><path d='M140 250 Q142 268 132 282' stroke='#5b1f16' stroke-width='1.6' fill='none'/>`,
      n: "El hígado es grande y ayuda a limpiar la sangre.", ad: "El hígado es el órgano interno más grande. Limpia la sangre, guarda energía y fabrica la bilis, que ayuda a digerir las grasas." },
    vesicula: { t: "Vesícula", caja: [126, 272, 22, 24], punto: [137, 284], svg: `<ellipse cx='137' cy='284' rx='7' ry='10' fill='#64b35d' stroke='#2f6f2a' stroke-width='2.2'/>`,
      n: "La vesícula es una bolsita que ayuda a digerir las grasas.", ad: "La vesícula biliar es una bolsita que guarda la bilis del hígado y la suelta cuando comemos grasas." },
    estomago: { t: "Estómago", caja: [154, 236, 54, 62], punto: [184, 266], svg: `<path d='M166 240 Q200 232 205 262 Q208 294 178 296 Q158 294 156 278 Q172 282 178 270 Q174 254 166 240Z' fill='url(#gEstomago)' stroke='#a5511d' stroke-width='2.5'/><path d='M170 252 Q190 250 196 270' stroke='#c96d33' stroke-width='1.8' fill='none'/>`,
      n: "El estómago es una bolsa que mezcla la comida con jugos y la deshace.", ad: "El estómago guarda la comida unas horas y la mezcla con jugos ácidos que la deshacen. Comer despacio y a sus horas lo cuida." },
    pancreas: { t: "Páncreas", caja: [124, 288, 74, 18], punto: [176, 298], svg: `<path d='M126 300 Q150 290 196 294 Q194 304 176 304 Q150 306 126 300Z' fill='#f4cf7a' stroke='#b88a24' stroke-width='2.2'/>`,
      n: "El páncreas ayuda a digerir y a controlar el azúcar.", ad: "El páncreas fabrica jugos para digerir y la insulina, que controla el azúcar en la sangre." },
    intestino_delgado: { t: "Intestino delgado", caja: [126, 314, 52, 50], punto: [150, 338], svg: `<path d='M130 318 Q150 310 170 318 Q178 326 160 330 Q140 330 134 338 Q130 348 150 346 Q172 344 172 352 Q168 362 148 360 Q132 358 132 352' stroke='#ef8d8d' stroke-width='7' fill='none' stroke-linecap='round'/><path d='M130 318 Q150 310 170 318 Q178 326 160 330 Q140 330 134 338 Q130 348 150 346 Q172 344 172 352 Q168 362 148 360 Q132 358 132 352' stroke='#ffc4c4' stroke-width='2' fill='none' stroke-linecap='round'/>`,
      n: "El intestino delgado es un tubo muy largo y enrollado. Saca lo bueno de la comida para el cuerpo.", ad: "El intestino delgado mide unos 6 metros. Ahí la comida se absorbe: los nutrientes pasan a la sangre." },
    intestino_grueso: { t: "Intestino grueso", caja: [106, 300, 90, 82], punto: [190, 344], svg: `<path d='M118 376 L116 316 Q117 308 126 308 L176 308 Q188 308 188 318 L188 366 Q186 378 170 376 L152 378' stroke='#c58a5a' stroke-width='12' fill='none' stroke-linecap='round' stroke-linejoin='round'/><path d='M118 376 L116 316 Q117 308 126 308 L176 308 Q188 308 188 318 L188 366 Q186 378 170 376 L152 378' stroke='#e5b48a' stroke-width='4' stroke-dasharray='3 7' fill='none' stroke-linecap='round'/>`,
      n: "El intestino grueso junta lo que no sirve y lo saca como caca.", ad: "El intestino grueso absorbe el agua y forma las heces. Comer frutas, verduras y tomar agua ayuda a ir bien al baño." },
    medula: { t: "Médula espinal", caja: [142, 112, 16, 236], punto: [150, 230], svg: `<path d='M150 114 V344' stroke='#f5d76e' stroke-width='7' stroke-linecap='round'/><path d='M150 114 V344' stroke='#b8901d' stroke-width='7' stroke-dasharray='2 9'/>`,
      n: "La médula espinal va por dentro de la espalda y lleva los mensajes del cerebro.", ad: "La médula espinal va dentro de la columna. Lleva los mensajes entre el cerebro y el resto del cuerpo." },
    nervios: { t: "Nervios", caja: [40, 150, 220, 380], punto: [66, 260], svg: `<path d='M150 160 Q110 166 90 180 Q70 240 54 344 M150 160 Q190 166 210 180 Q230 240 246 344 M150 340 Q136 420 124 516 M150 340 Q164 420 176 516 M150 220 Q120 230 104 250 M150 220 Q180 230 196 250 M150 280 Q126 290 112 306 M150 280 Q174 290 188 306' stroke='#f2c94c' stroke-width='2.6' fill='none' stroke-linecap='round'/>`,
      n: "Los nervios son como cables que llevan mensajes por todo el cuerpo.", ad: "Los nervios son como cables: llevan lo que sientes al cerebro y las órdenes del cerebro a los músculos." },
    rinones: { t: "Riñones", caja: [100, 250, 100, 104], punto: [116, 270], svg: `<path d='M112 254 Q98 258 100 276 Q102 296 118 294 Q128 292 124 280 Q120 272 126 266 Q126 252 112 254Z' fill='#9a3346' stroke='#5a1a28' stroke-width='2.4'/><path d='M188 254 Q202 258 200 276 Q198 296 182 294 Q172 292 176 280 Q180 272 174 266 Q174 252 188 254Z' fill='#9a3346' stroke='#5a1a28' stroke-width='2.4'/><path d='M122 284 Q140 310 146 336 M178 284 Q160 310 154 336' stroke='#f0d27a' stroke-width='3' fill='none'/>`,
      n: "Los riñones limpian la sangre y hacen el pis.", ad: "Los dos riñones filtran la sangre y forman la orina. Tomar agua les ayuda a trabajar bien." },
    vejiga: { t: "Vejiga", caja: [132, 330, 36, 30], punto: [150, 346], svg: `<path d='M136 340 Q150 328 164 340 Q166 358 150 360 Q134 358 136 340Z' fill='#f3d35c' stroke='#a8851a' stroke-width='2.4'/>`,
      n: "La vejiga guarda el pis hasta que vamos al baño.", ad: "La vejiga es una bolsa que guarda la orina hasta que vamos al baño. No conviene aguantar mucho tiempo." }
  };
  A.ORGANOS_SIS = ORG;

  /* Recorridos: qué pasa en cada parada */
  const RUTAS = {
    comida: { q: "¿Por dónde pasa la comida? Toca los órganos en orden.", fin: "¡La comida hizo todo el viaje!", bolo: "#ffb300",
      orden: ["boca", "esofago", "estomago", "intestino_delgado", "intestino_grueso"],
      paso: { boca: "La comida entra por la boca y se mastica.", esofago: "Baja por el esófago.", estomago: "En el estómago se deshace con jugos.", intestino_delgado: "En el intestino delgado se saca lo bueno.", intestino_grueso: "Lo que no sirve sale por el intestino grueso." } },
    aire: { q: "¿Por dónde entra el aire? Toca en orden.", fin: "¡El aire llegó a los pulmones!", bolo: "#7fd3ff",
      orden: ["nariz", "traquea", "pulmones"],
      paso: { nariz: "El aire entra por la nariz.", traquea: "Baja por la tráquea.", pulmones: "Llega a los pulmones y el oxígeno pasa a la sangre." } }
  };

  const svgDefs = `<defs>
    <linearGradient id='gSil' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#4f97d8'/><stop offset='1' stop-color='#1f4f93'/></linearGradient>
    <radialGradient id='gCerebro' cx='.4' cy='.35'><stop offset='0' stop-color='#ffd1dc'/><stop offset='1' stop-color='#e68aa3'/></radialGradient>
    <radialGradient id='gPulmon' cx='.4' cy='.3'><stop offset='0' stop-color='#ffc2c8'/><stop offset='1' stop-color='#e07482'/></radialGradient>
    <radialGradient id='gCorazon' cx='.35' cy='.3'><stop offset='0' stop-color='#ff6b7d'/><stop offset='1' stop-color='#b3132a'/></radialGradient>
    <radialGradient id='gHigado' cx='.35' cy='.3'><stop offset='0' stop-color='#c1543f'/><stop offset='1' stop-color='#7a2a1d'/></radialGradient>
    <radialGradient id='gEstomago' cx='.4' cy='.35'><stop offset='0' stop-color='#ffc58e'/><stop offset='1' stop-color='#e68a45'/></radialGradient>
    <pattern id='gCuadro' width='24' height='24' patternUnits='userSpaceOnUse'><path d='M24 0H0V24' fill='none' stroke='#9fd0ee' stroke-width='1'/></pattern>
  </defs>`;
  const silueta = `<g class='silueta'>
    <path d='M86 162 Q62 220 54 300 Q50 330 48 352' stroke='url(#gSil)' stroke-width='30' fill='none' stroke-linecap='round'/>
    <path d='M214 162 Q238 220 246 300 Q250 330 252 352' stroke='url(#gSil)' stroke-width='30' fill='none' stroke-linecap='round'/>
    <circle cx='47' cy='364' r='17' fill='#2a5ea3'/><circle cx='253' cy='364' r='17' fill='#2a5ea3'/>
    <path d='M126 350 L120 516' stroke='url(#gSil)' stroke-width='42' stroke-linecap='round'/><path d='M174 350 L180 516' stroke='url(#gSil)' stroke-width='42' stroke-linecap='round'/>
    <ellipse cx='112' cy='528' rx='26' ry='11' fill='#1f4f93'/><ellipse cx='188' cy='528' rx='26' ry='11' fill='#1f4f93'/>
    <path d='M90 150 Q150 132 210 150 Q224 156 226 178 L220 300 Q216 344 204 360 L96 360 Q84 344 80 300 L74 178 Q76 156 90 150Z' fill='url(#gSil)'/>
    <rect x='132' y='108' width='36' height='46' rx='10' fill='#2f68ad'/>
    <ellipse cx='150' cy='66' rx='48' ry='54' fill='url(#gSil)'/>
    <path d='M110 36 Q150 6 190 36' stroke='#7fb8ec' stroke-width='3' fill='none' opacity='.6'/>
  </g>`;

  const segun = (o) => (A.grupo === "ninos" ? o.n : o.ad) || o.ad || o.n;
  const svgPieza = (k) => {
    const [x, y, w, h] = ORG[k].caja, p = 6;
    return `<svg viewBox='${x - p} ${y - p} ${w + 2 * p} ${h + 2 * p}' preserveAspectRatio='xMidYMid meet' aria-hidden='true'>${svgDefs}${ORG[k].svg}</svg>`;
  };
  const enCuerpo = (svg, k) => {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "org org-" + k);
    g.setAttribute("data-org", k);
    g.innerHTML = ORG[k].svg;
    svg.querySelector(".capa-org").append(g);
    return g;
  };

  /** Reparte las etiquetas a la izquierda sin que se pisen */
  function repartir(ks) {
    const orden = [...ks].sort((a, b) => ORG[a].punto[1] - ORG[b].punto[1]);
    const gap = Math.min(64, 470 / Math.max(1, orden.length));
    const ys = orden.map((k) => BY + ORG[k].punto[1]);
    for (let i = 0; i < ys.length; i++) ys[i] = Math.max(ys[i], i ? ys[i - 1] + gap : 36);
    for (let i = ys.length - 1; i >= 0; i--) ys[i] = Math.min(ys[i], i < ys.length - 1 ? ys[i + 1] - gap : H - 30);
    return orden.map((k, i) => ({ k, y: ys[i] }));
  }

  /* ================== TIPO: sistema ================== */
  A.TIPOS.sistema = function (ex, ctx) {
    const ks = ex.organos;
    const guia = ex.guia !== false;
    const caja = el("div", { class: "sis-juego" + (ex.modo === "recorrido" ? " recorrido" : "") });
    const escena = el("div", { class: "sis-escena", "data-zone": "cuerpo", role: "group", "aria-label": "Silueta del cuerpo" + (ex.sistema ? ": sistema " + ex.sistema : "") });
    const titulo = el("div", { class: "sis-chip" }, ex.chip || "");
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("class", "sis-svg");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = svgDefs + `<rect width='${W}' height='${H}' rx='26' fill='#d9f0fc'/><rect width='${W}' height='${H}' rx='26' fill='url(#gCuadro)'/>
      <g class='lineas'></g><g transform='translate(${BX} ${BY})'>${silueta}<g class='capa-guia'></g><g class='capa-org'></g><g class='capa-viaje'></g></g>`;
    escena.append(svg, titulo);
    const lineas = svg.querySelector(".lineas"), capaGuia = svg.querySelector(".capa-guia"), capaViaje = svg.querySelector(".capa-viaje");
    caja.append(escena);
    ctx.cuerpo.append(caja);
    const fb = (t) => { A.Motor.fbActual.className = "ej-fb parcial"; A.Motor.fbActual.textContent = t; };

    // Etiquetas con líneas
    const etiquetas = {};
    repartir(ks).forEach(({ k, y }, i) => {
      const [px, py] = ORG[k].punto;
      const ln = document.createElementNS(NS, "path");
      ln.setAttribute("d", `M222 ${y} L${BX - 20} ${y} L${BX + px} ${BY + py}`);
      ln.setAttribute("class", "sis-linea" + (guia || ex.modo === "recorrido" ? "" : " oculta"));
      ln.dataset.k = k;
      lineas.append(ln);
      const dot = document.createElementNS(NS, "circle");
      dot.setAttribute("cx", BX + px); dot.setAttribute("cy", BY + py); dot.setAttribute("r", "5");
      dot.setAttribute("class", "sis-punto" + (guia || ex.modo === "recorrido" ? "" : " oculta"));
      dot.dataset.k = k;
      lineas.append(dot);
      const lab = el("div", { class: "sis-etiqueta", "data-k": k, style: `top:${(y / H) * 100}%;animation-delay:${i * 70}ms` },
        el("span", { class: "sis-check", "aria-hidden": "true" }, ""), el("span", { class: "sis-nombre" }, ORG[k].t));
      if (ex.modo !== "recorrido" && guia) { lab.setAttribute("data-zone", "1"); lab.setAttribute("tabindex", "0"); lab.setAttribute("role", "button"); lab.setAttribute("aria-label", "Lugar de: " + ORG[k].t); }
      lab.addEventListener("click", () => { if (lab.classList.contains("puesta")) { A.Sol.decir(segun(ORG[k]), "point"); pulsar(k); } });
      escena.append(lab);
      etiquetas[k] = lab;
    });
    const pulsar = (k) => {
      const g = svg.querySelector(".org-" + k); if (!g) return;
      g.classList.remove("pulso"); void g.getBoundingClientRect(); g.classList.add("pulso");
    };
    const marcarPuesto = (k) => {
      etiquetas[k].classList.add("puesta");
      etiquetas[k].removeAttribute("data-zone");
      A.$(".sis-check", etiquetas[k]).textContent = "✓";
      A.$$(`[data-k="${k}"]`, lineas).forEach((l) => l.classList.add("lista"));
      lineas.querySelectorAll(`[data-k="${k}"]`).forEach((l) => l.classList.remove("oculta"));
    };

    /* ---------- Modo recorrido ---------- */
    if (ex.modo === "recorrido") {
      const R = RUTAS[ex.ruta];
      ks.forEach((k) => enCuerpo(svg, k));
      let paso = 0;
      const bolo = document.createElementNS(NS, "circle");
      bolo.setAttribute("r", "9"); bolo.setAttribute("fill", R.bolo); bolo.setAttribute("class", "bolo");
      bolo.setAttribute("stroke", "#fff"); bolo.setAttribute("stroke-width", "3"); bolo.style.opacity = "0";
      capaViaje.append(bolo);
      let pos = [150, 40];
      const mover = (destino, listo) => {
        const ini = pos.slice(), t0 = performance.now(), dur = A.ajustes().anim ? 900 : 1;
        bolo.style.opacity = "1";
        const f = (t) => {
          const u = Math.min(1, (t - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          bolo.setAttribute("cx", ini[0] + (destino[0] - ini[0]) * e);
          bolo.setAttribute("cy", ini[1] + (destino[1] - ini[1]) * e);
          if (u < 1) requestAnimationFrame(f); else { pos = destino.slice(); listo && listo(); }
        };
        requestAnimationFrame(f);
      };
      // Botones grandes encima de cada órgano para tocar
      R.orden.forEach((k) => {
        const [x, y, w, h] = ORG[k].toque || ORG[k].caja;
        const m = 6;
        const b = btn("", null, "sis-toque", { "data-k": k, "aria-label": ORG[k].t, style: `left:${((BX + x - m) / W) * 100}%;top:${((BY + y - m) / H) * 100}%;width:${((w + 2 * m) / W) * 100}%;height:${((h + 2 * m) / H) * 100}%` });
        b.addEventListener("click", () => {
          if (ctx.resuelto || b.disabled) return;
          const quien = R.orden[paso];
          if (k !== quien) {
            ctx.intento(paso === 0 ? "Empieza por donde entra." : "Después de " + ORG[R.orden[paso - 1]].t.toLowerCase() + " viene otro.");
            b.classList.add("sacude"); setTimeout(() => b.classList.remove("sacude"), 500);
            return;
          }
          b.disabled = true; b.classList.add("hecho"); b.dataset.n = String(paso + 1);
          paso++;
          A.sfx.bien(); marcarPuesto(k); pulsar(k);
          fb(paso + ". " + R.paso[k]);
          A.Sol.decir(R.paso[k] + (A.grupo === "ninos" ? "" : " " + ORG[k].t + ": " + segun(ORG[k]).split(".")[0] + "."), "cheer");
          const [px, py] = ORG[k].punto;
          mover([px, py], () => {
            if (paso === R.orden.length) {
              svg.classList.add("vivo");
              setTimeout(() => ctx.correcto(R.fin, { silencio: true }), 700);
            }
          });
        });
        escena.append(b);
      });
      ctx.pistaFn = (n) => {
        const k = R.orden[paso]; if (!k) return;
        const b = A.$(`.sis-toque[data-k="${k}"]`, escena);
        b.classList.add("brilla"); setTimeout(() => b.classList.remove("brilla"), 3000);
        A.Sol.decir(n > 1 ? "Toca lo que brilla: " + ORG[k].t + "." : R.paso[k], "point");
      };
      return;
    }

    /* ---------- Modo colocar ---------- */
    if (guia) ks.forEach((k) => {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "org-guia"); g.dataset.k = k; g.innerHTML = ORG[k].svg;
      capaGuia.append(g);
    });
    const bandeja = el("div", { class: "sis-bandeja", role: "group", "aria-label": "Órganos para colocar" });
    const conNombre = ex.nombres || (A.grupo === "ninos" && ctx.nivel === 1);
    A.shuffle(ks).forEach((k, i) => {
      const b = btn("", null, "sis-pieza", { "data-item": "1", "data-k": k, "aria-label": ORG[k].t, style: `animation-delay:${200 + i * 80}ms` });
      b.innerHTML = svgPieza(k) + (conNombre ? `<span class='sis-pieza-t'>${ORG[k].t}</span>` : "");
      bandeja.append(b);
    });
    caja.append(bandeja);
    let faltan = ks.length;
    const poner = (it, zona, punto) => {
      if (ctx.resuelto) return;
      const k = it.dataset.k;
      let ok = false, otro = null;
      if (zona.classList.contains("sis-etiqueta")) {
        ok = zona.dataset.k === k;
        if (!ok) otro = zona.dataset.k;
      } else {
        const r = svg.getBoundingClientRect();
        const gx = ((punto.x - r.left) / r.width) * W - BX, gy = ((punto.y - r.top) / r.height) * H - BY;
        const dentro = (q, m) => { const [x, y, w, h] = ORG[q].caja; return gx >= x - m && gx <= x + w + m && gy >= y - m && gy <= y + h + m; };
        ok = dentro(k, Math.max(16, Math.min(ORG[k].caja[2], ORG[k].caja[3]) * .4));
        if (!ok) otro = ks.find((q) => q !== k && !etiquetas[q].classList.contains("puesta") && dentro(q, 0)) || null;
      }
      if (!ok) {
        it.classList.add("sacude"); setTimeout(() => it.classList.remove("sacude"), 500);
        return ctx.intento(otro ? "Ese lugar es de: " + ORG[otro].t.toLowerCase() + "." : "Así no. Mira la forma del órgano.");
      }
      const g = enCuerpo(svg, k); g.classList.add("entra");
      const sombra = A.$(`.org-guia[data-k="${k}"]`, capaGuia); if (sombra) sombra.remove();
      it.remove(); faltan--;
      A.sfx.bien(); marcarPuesto(k);
      fb("✓ " + ORG[k].t);
      A.Sol.decir(segun(ORG[k]), "cheer");
      if (!faltan) {
        svg.classList.add("vivo");
        setTimeout(() => ctx.correcto(ex.fin || "", { silencio: true }), 600);
      }
    };
    A.dnd(caja, {
      item: "[data-item]", zone: "[data-zone]",
      onSelect: (it) => A.voz.hablar(ORG[it.dataset.k].t, { forzar: true }),
      onDrop: (it, z, p) => poner(it, z, p)
    });
    ctx.pistaFn = (n) => {
      const it = A.$("[data-item]", bandeja); if (!it) return;
      const k = it.dataset.k;
      it.classList.add("brilla"); setTimeout(() => it.classList.remove("brilla"), 3000);
      etiquetas[k].classList.add("brilla"); setTimeout(() => etiquetas[k].classList.remove("brilla"), 3000);
      lineas.querySelectorAll(`[data-k="${k}"]`).forEach((l) => { l.classList.remove("oculta"); l.classList.add("pista"); setTimeout(() => l.classList.remove("pista"), 3000); });
      A.Sol.decir(n > 1 ? "Lleva " + ORG[k].t.toLowerCase() + " a lo que brilla." : ORG[k].t + ": " + segun(ORG[k]).split(".")[0] + ".", "point");
    };
  };
})();
