/* =====================================================================
   APRENDO · tipos/tierra.js
   «Explora la Tierra 3D» (adolescentes). Un planeta que se gira con el
   dedo, en el espacio, con nubes, atmósfera y estrellas. Misiones:
     - continentes: gira y toca el continente que te piden
     - oceanos: toca el océano que te piden
     - capas: la Tierra se abre y pones el nombre de cada capa
     - diaNoche: gira el planeta para que en el Perú sea de día o de noche
   Todo se dibuja con canvas: funciona sin internet y sin librerías.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn } = A;
  const RAD = Math.PI / 180;

  /* ---------- Continentes (contornos simplificados: [lon, lat]) ---------- */
  const P = {
    norte: [[-168, 66], [-162, 70], [-156, 71], [-140, 70], [-128, 70], [-115, 68], [-100, 68], [-94, 72], [-82, 73], [-80, 63], [-90, 58], [-94, 59], [-85, 55], [-79, 52], [-78, 58], [-70, 60], [-64, 60], [-56, 52], [-60, 47], [-66, 44], [-70, 42], [-76, 38], [-76, 35], [-81, 31], [-80, 26], [-81, 25], [-83, 29], [-90, 30], [-97, 28], [-97, 22], [-92, 19], [-87, 21], [-88, 16], [-84, 15], [-83, 10], [-79, 9], [-77, 8], [-80, 7], [-85, 10], [-88, 13], [-92, 15], [-96, 16], [-105, 20], [-110, 24], [-112, 29], [-117, 32], [-121, 35], [-124, 40], [-124, 46], [-124, 49], [-130, 54], [-135, 58], [-140, 60], [-150, 61], [-158, 58], [-162, 60], [-165, 62]],
    groenlandia: [[-73, 78], [-60, 82], [-30, 83], [-20, 80], [-20, 72], [-22, 70], [-40, 65], [-44, 60], [-50, 62], [-54, 67], [-58, 75]],
    cuba: [[-85, 22], [-80, 23], [-74, 20], [-78, 20]],
    sur: [[-77, 8], [-72, 12], [-64, 10], [-60, 8], [-52, 5], [-50, 0], [-44, -2], [-35, -5], [-35, -9], [-39, -14], [-39, -20], [-42, -23], [-48, -26], [-53, -34], [-58, -35], [-57, -38], [-62, -39], [-65, -42], [-66, -47], [-69, -51], [-68, -55], [-72, -54], [-75, -50], [-74, -44], [-73, -37], [-71, -30], [-70, -18], [-76, -14], [-80, -6], [-81, -3], [-80, 0], [-78, 3]],
    europa: [[-10, 36], [-9, 43], [-2, 44], [-1, 46], [-5, 48], [-2, 49], [2, 51], [5, 53], [8, 54], [8, 57], [10, 58], [11, 55], [14, 54], [20, 55], [22, 58], [24, 60], [22, 61], [21, 64], [25, 66], [22, 66], [17, 62], [19, 60], [17, 58], [13, 56], [11, 59], [6, 58], [5, 61], [8, 63], [14, 67], [20, 70], [28, 71], [40, 68], [44, 68], [54, 69], [60, 68], [60, 55], [52, 47], [48, 44], [42, 42], [40, 41], [30, 41], [26, 40], [24, 38], [22, 37], [20, 40], [18, 42], [15, 45], [13, 45], [12, 44], [16, 41], [18, 40], [16, 38], [12, 38], [13, 41], [10, 44], [7, 43], [3, 43], [0, 39], [-1, 37], [-6, 36]],
    gb: [[-5, 50], [1, 51], [2, 53], [-1, 55], [-2, 57], [-5, 59], [-6, 57], [-5, 55], [-3, 54], [-5, 52]],
    irlanda: [[-10, 52], [-6, 52], [-6, 55], [-10, 54]],
    islandia: [[-24, 65], [-14, 66], [-14, 64], [-22, 63]],
    asia: [[60, 68], [70, 73], [80, 73], [90, 76], [105, 78], [115, 74], [130, 72], [140, 72], [160, 70], [170, 70], [179, 68], [179, 65], [175, 62], [163, 60], [160, 55], [156, 51], [155, 58], [143, 59], [137, 54], [141, 52], [140, 47], [135, 43], [130, 42], [127, 39], [126, 35], [127, 34], [129, 35], [129, 38], [124, 40], [121, 40], [122, 37], [119, 35], [121, 31], [122, 28], [119, 25], [114, 22], [108, 21], [106, 18], [109, 13], [105, 9], [103, 11], [100, 13], [100, 8], [103, 1], [100, 3], [98, 8], [98, 13], [96, 17], [93, 20], [90, 22], [86, 20], [80, 15], [78, 8], [76, 10], [73, 17], [72, 22], [67, 24], [62, 25], [57, 26], [56, 24], [59, 22], [55, 17], [52, 16], [45, 13], [43, 15], [39, 21], [35, 28], [33, 31], [35, 33], [36, 36], [30, 37], [27, 37], [26, 40], [30, 41], [40, 41], [42, 42], [48, 44], [52, 47], [60, 55]],
    japon: [[130, 31], [132, 34], [136, 35], [140, 36], [141, 41], [140, 38], [136, 37], [132, 35]],
    borneo: [[109, 1], [117, 7], [119, 1], [116, -4], [110, -3]],
    sumatra: [[95, 5], [98, 4], [106, -3], [106, -6], [101, -4]],
    africa: [[-17, 21], [-16, 28], [-10, 30], [-6, 36], [0, 36], [10, 37], [11, 33], [20, 31], [25, 32], [32, 31], [34, 28], [37, 22], [39, 16], [43, 12], [51, 12], [51, 10], [48, 5], [42, -1], [40, -5], [39, -10], [40, -15], [35, -20], [35, -24], [33, -28], [28, -33], [20, -35], [18, -32], [15, -27], [12, -18], [13, -12], [12, -6], [9, -1], [9, 4], [5, 4], [0, 5], [-4, 5], [-8, 4], [-13, 8], [-17, 14]],
    madagascar: [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
    australia: [[114, -22], [114, -34], [118, -35], [124, -34], [131, -31], [136, -35], [138, -34], [140, -38], [147, -38], [150, -37], [153, -31], [153, -25], [146, -19], [142, -11], [140, -17], [136, -12], [132, -11], [129, -15], [122, -17]],
    nz: [[172, -34], [178, -38], [175, -42], [170, -46], [167, -46], [172, -41]],
    guinea: [[131, -1], [141, -3], [150, -10], [141, -9], [137, -5]],
    antartida: [[-180, -90], [-180, -72], [-150, -75], [-120, -73], [-90, -72], [-60, -64], [-58, -68], [-30, -75], [0, -70], [30, -69], [60, -67], [90, -66], [120, -66], [150, -68], [180, -72], [180, -90]]
  };
  const CONT = {
    sur: { t: "América del Sur", pol: ["sur"], c: "#7cb34f", lbl: [-60, -15], dato: "Aquí está el Perú, con la cordillera de los Andes y la selva amazónica." },
    norte: { t: "América del Norte", pol: ["norte", "groenlandia", "cuba"], c: "#8fb35a", lbl: [-100, 45], dato: "Ahí están Canadá, Estados Unidos, México y Centroamérica." },
    europa: { t: "Europa", pol: ["europa", "gb", "irlanda", "islandia"], c: "#94b866", lbl: [15, 50], dato: "Es pequeña, pero tiene muchos países, como España, Francia e Italia." },
    africa: { t: "África", pol: ["africa", "madagascar"], c: "#c9a95a", lbl: [20, 5], dato: "Es muy grande y calurosa. Ahí están el desierto del Sahara y el río Nilo." },
    asia: { t: "Asia", pol: ["asia", "japon", "borneo", "sumatra"], c: "#a3b45f", lbl: [90, 45], dato: "Es el continente más grande y donde vive más gente: China, India y Japón." },
    oceania: { t: "Oceanía", pol: ["australia", "nz", "guinea"], c: "#c99a55", lbl: [134, -25], dato: "Australia, Nueva Zelanda y miles de islas en el océano Pacífico." },
    antartida: { t: "Antártida", pol: ["antartida"], c: "#eef6ff", lbl: [0, -80], dato: "Está en el polo sur. Es el lugar más frío del planeta y está cubierta de hielo." }
  };
  const OCE = {
    pacifico: { t: "Océano Pacífico", lbl: [-140, 0], dato: "Es el más grande del mundo y baña las costas del Perú." },
    atlantico: { t: "Océano Atlántico", lbl: [-32, 15], dato: "Separa América de Europa y de África." },
    indico: { t: "Océano Índico", lbl: [78, -20], dato: "Está entre África, Asia y Oceanía. Es el más cálido." },
    artico: { t: "Océano Ártico", lbl: [0, 80], dato: "Está en el polo norte y casi siempre está congelado." },
    antartico: { t: "Océano Antártico", lbl: [20, -62], dato: "Rodea la Antártida, en el sur del planeta." }
  };
  const CAPAS = {
    corteza: { t: "Corteza", r0: 0.92, r1: 1, c: ["#7a5a3a", "#a47a4c"], dato: "La corteza es la capa de afuera, donde vivimos. Es delgada, como la cáscara de una manzana.", ang: -78 },
    manto: { t: "Manto", r0: 0.55, r1: 0.92, c: ["#d9481c", "#f08a2c"], dato: "El manto es roca muy caliente que se mueve muy despacio. Es la capa más gruesa.", ang: -52 },
    nucleo_externo: { t: "Núcleo externo", r0: 0.21, r1: 0.55, c: ["#f2b23a", "#ffd25e"], dato: "El núcleo externo es metal líquido muy caliente. Al moverse crea el campo magnético que mueve las brújulas.", ang: -28 },
    nucleo_interno: { t: "Núcleo interno", r0: 0, r1: 0.21, c: ["#fff7c2", "#ffe066"], dato: "El núcleo interno es una bola de metal sólido, tan caliente como la superficie del Sol.", ang: -8 }
  };
  const PERU = [-75, -10];

  /* ---------- Geometría ---------- */
  // Subdividir los bordes para que se curven bien con la esfera
  const POL = {};
  Object.entries(P).forEach(([k, pts]) => {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / 3));
      for (let j = 0; j < n; j++) out.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]);
    }
    POL[k] = { pts: out, raw: pts, bb: pts.reduce((m, p) => [Math.min(m[0], p[0]), Math.min(m[1], p[1]), Math.max(m[2], p[0]), Math.max(m[3], p[1])], [999, 999, -999, -999]) };
  });
  const dentroPol = (lon, lat, pol) => {
    const b = pol.bb;
    if (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]) return false;
    let d = false; const p = pol.raw;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      if ((p[i][1] > lat) !== (p[j][1] > lat) && lon < (p[j][0] - p[i][0]) * (lat - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) d = !d;
    }
    return d;
  };
  const continenteEn = (lon, lat) => {
    if (lat < -72) return "antartida";
    for (const [k, c] of Object.entries(CONT)) if (c.pol.some((pk) => dentroPol(lon, lat, POL[pk]))) return k;
    return null;
  };
  const oceanoEn = (lon, lat) => {
    if (lat > 66) return "artico";
    if (lat < -58) return "antartico";
    if ((lon >= 20 && lon < 100 && lat < 25) || (lon >= 100 && lon <= 147 && lat < -10 && (lon < 128 || lat < -38))) return "indico";
    if (lat > 30 && lat < 47 && lon >= 20 && lon < 42) return "atlantico";
    if (lon < 20) {
      if (lat > 15 && lon > -98) return "atlantico";
      if (lat > 8 && lat <= 15 && lon > -84) return "atlantico";
      if (lat <= 8 && lon > -68) return "atlantico";
    }
    return "pacifico";
  };
  // Luces de ciudades para el lado de noche
  const LUCES = [];
  for (let i = 0; LUCES.length < 420 && i < 20000; i++) {
    const lon = Math.random() * 360 - 180, lat = Math.asin(Math.random() * 1.7 - 0.85) / RAD;
    const c = continenteEn(lon, lat);
    if (c && c !== "antartida" && !(c === "norte" && lat > 62) && !(c === "asia" && lat > 60)) LUCES.push([lon, lat, Math.random()]);
  }
  const NUBES = Array.from({ length: 22 }, () => [Math.random() * 360 - 180, (Math.random() - 0.5) * 130, 4 + Math.random() * 7]);

  /* ================== TIPO: tierra ================== */
  A.TIPOS.tierra = function (ex, ctx) {
    ctx.sinAutoLeer = true;
    const anim = A.ajustes().anim;
    const caja = el("div", { class: "tierra-juego m-" + ex.mision });
    const escena = el("div", { class: "tierra-escena", "data-zone": "planeta" });
    const lienzo = el("canvas", { class: "tierra-lienzo", role: "img", "aria-label": "Planeta Tierra que se puede girar" });
    const titulo = el("div", { class: "tierra-titulo", "aria-hidden": "true" },
      el("small", {}, { continentes: "Misión · Continentes", oceanos: "Misión · Océanos", capas: "Misión · Capas de la Tierra", diaNoche: "Misión · Día y noche" }[ex.mision]),
      el("strong", {}, "PLANETA TIERRA"));
    const objetivo = el("div", { class: "tierra-objetivo", "aria-live": "polite" });
    const marcador = el("div", { class: "tierra-marcador" });
    const mira = el("div", { class: "tierra-mira", "aria-hidden": "true" });
    escena.append(lienzo, mira, titulo, objetivo, marcador);
    const giro = (t, dl, dp) => btn(t, () => { girarA(est.lon0 + dl, est.lat0 + dp, 450); }, "tierra-giro", { "aria-label": { "◀": "Girar a la izquierda", "▶": "Girar a la derecha", "▲": "Girar hacia arriba", "▼": "Girar hacia abajo" }[t] });
    const bElegir = btn("🎯 Elegir lo del centro", () => tocar(lienzo.clientWidth / 2, lienzo.clientHeight / 2), "btn sec tierra-elegir");
    const mandos = el("div", { class: "tierra-mandos", role: "group", "aria-label": "Girar el planeta" }, giro("◀", -30, 0), giro("▲", 0, 20), giro("▼", 0, -20), giro("▶", 30, 0));
    caja.append(escena, mandos);
    ctx.cuerpo.append(caja);
    const g = lienzo.getContext("2d");
    const fb = (t) => { A.Motor.fbActual.className = "ej-fb parcial"; A.Motor.fbActual.textContent = t; };

    const INTRO = anim ? 70 : 0; // vuelta extra durante la entrada cinematográfica
    const est = { lon0: -60 + INTRO, intro: INTRO, lat0: 12, zoom: anim ? 0.12 : 1, corte: 0, vel: 0, arrastre: null, auto: anim && ex.mision !== "diaNoche", t0: performance.now(), hallados: new Set(), pulso: null, ondas: [], luz: ex.mision === "diaNoche" };
    let W = 0, H = 0, R = 0, cx = 0, cy = 0, dpr = 1, vivo = true, raf = 0;
    const ESTRELLAS = Array.from({ length: 160 }, () => [Math.random(), Math.random(), Math.random() * 1.4 + 0.3, Math.random()]);

    function medir() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = lienzo.clientWidth; H = lienzo.clientHeight;
      lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const ro = window.ResizeObserver ? new ResizeObserver(medir) : null;
    if (ro) ro.observe(lienzo); else window.addEventListener("resize", medir);
    medir();

    /* Proyección ortográfica */
    function proy(lon, lat) {
      const l = (lon - est.lon0) * RAD, p = lat * RAD, p0 = est.lat0 * RAD;
      const vx = Math.cos(p) * Math.sin(l), vy = Math.sin(p), vz = Math.cos(p) * Math.cos(l);
      const y2 = vy * Math.cos(p0) - vz * Math.sin(p0), z2 = vy * Math.sin(p0) + vz * Math.cos(p0);
      return [vx, y2, z2];
    }
    function inversa(sx, sy) {
      const x2 = (sx - cx) / R, y2 = -(sy - cy) / R, d = x2 * x2 + y2 * y2;
      if (d > 1) return null;
      const z2 = Math.sqrt(1 - d), p0 = est.lat0 * RAD;
      const vy = y2 * Math.cos(p0) + z2 * Math.sin(p0), vz = -y2 * Math.sin(p0) + z2 * Math.cos(p0);
      let lon = est.lon0 + Math.atan2(x2, vz) / RAD;
      lon = ((lon + 540) % 360) - 180;
      return [lon, Math.asin(Math.max(-1, Math.min(1, vy))) / RAD];
    }
    const pant = (v) => {
      if (v[2] >= 0) return [cx + R * v[0], cy - R * v[1]];
      const m = Math.hypot(v[0], v[1]) || 1;
      return [cx + R * v[0] / m, cy - R * v[1] / m];
    };
    function trazarPol(pk) {
      const pts = POL[pk].pts;
      let vis = false;
      g.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const v = proy(pts[i][0], pts[i][1]);
        if (v[2] > 0) vis = true;
        const s = pant(v);
        i ? g.lineTo(s[0], s[1]) : g.moveTo(s[0], s[1]);
      }
      g.closePath();
      return vis;
    }

    /* ---------- Dibujo ---------- */
    function dibujar(t) {
      const ancho = Math.min(W, H);
      R = ancho * (ex.mision === "capas" ? 0.36 : 0.4) * est.zoom;
      cx = W / 2 + (ex.mision === "capas" ? -W * 0.06 : 0); cy = H / 2 + (W < 560 ? -H * 0.02 : 0);
      // Espacio
      const bg = g.createRadialGradient(cx, cy, R * 0.5, cx, cy, Math.max(W, H));
      bg.addColorStop(0, "#14295a"); bg.addColorStop(0.5, "#0a1633"); bg.addColorStop(1, "#030714");
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
      ESTRELLAS.forEach(([x, y, s, b]) => {
        const px = ((x * W - est.lon0 * 0.6) % W + W) % W;
        g.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t / 900 + b * 9));
        g.fillStyle = "#fff"; g.fillRect(px, y * H, s, s);
      });
      g.globalAlpha = 1;
      // Sol (misión día y noche)
      if (est.luz) {
        const sx = Math.max(30, cx - R * 1.75), sg = g.createRadialGradient(sx, cy, 4, sx, cy, R * 0.9);
        sg.addColorStop(0, "rgba(255,248,200,1)"); sg.addColorStop(0.18, "rgba(255,206,84,.95)"); sg.addColorStop(0.45, "rgba(255,160,40,.25)"); sg.addColorStop(1, "rgba(255,140,0,0)");
        g.fillStyle = sg; g.beginPath(); g.arc(sx, cy, R * 0.9, 0, 7); g.fill();
      }
      // Atmósfera
      const at = g.createRadialGradient(cx, cy, R * 0.96, cx, cy, R * 1.22);
      at.addColorStop(0, "rgba(120,190,255,.55)"); at.addColorStop(0.35, "rgba(80,150,255,.18)"); at.addColorStop(1, "rgba(60,120,255,0)");
      g.fillStyle = at; g.beginPath(); g.arc(cx, cy, R * 1.22, 0, 7); g.fill();
      // Océano
      const oc = g.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      oc.addColorStop(0, "#4fb3ef"); oc.addColorStop(0.55, "#1d6fc0"); oc.addColorStop(1, "#0b3a78");
      g.fillStyle = oc; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
      g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip();
      // Retícula (meridianos y paralelos)
      g.strokeStyle = "rgba(255,255,255,.08)"; g.lineWidth = 1;
      for (let lon = -180; lon < 180; lon += 30) { g.beginPath(); let m = false; for (let lat = -90; lat <= 90; lat += 6) { const v = proy(lon, lat); if (v[2] < 0) { m = false; continue; } const s = pant(v); m ? g.lineTo(s[0], s[1]) : g.moveTo(s[0], s[1]); m = true; } g.stroke(); }
      for (let lat = -60; lat <= 60; lat += 30) { g.beginPath(); let m = false; for (let lon = -180; lon <= 180; lon += 6) { const v = proy(lon, lat); if (v[2] < 0) { m = false; continue; } const s = pant(v); m ? g.lineTo(s[0], s[1]) : g.moveTo(s[0], s[1]); m = true; } g.stroke(); }
      // Océanos encontrados: brillo suave
      est.hallados.forEach((k) => { if (!OCE[k]) return; const v = proy(...OCE[k].lbl); if (v[2] < 0.05) return; const s = pant(v); const og = g.createRadialGradient(s[0], s[1], 0, s[0], s[1], R * 0.45); og.addColorStop(0, "rgba(120,230,255,.45)"); og.addColorStop(1, "rgba(120,230,255,0)"); g.fillStyle = og; g.beginPath(); g.arc(s[0], s[1], R * 0.45, 0, 7); g.fill(); });
      // Tierra firme
      Object.entries(CONT).forEach(([k, c]) => {
        const hallado = est.hallados.has(k), pulso = est.pulso === k;
        c.pol.forEach((pk) => {
          if (!trazarPol(pk)) return;
          let col = c.c;
          if (hallado) col = k === "antartida" ? "#ffffff" : "#ffd54a";
          if (pulso) col = `rgba(255,${180 + 60 * Math.sin(t / 120)},80,1)`;
          g.fillStyle = col; g.fill();
          g.strokeStyle = hallado ? "#fff3b0" : "rgba(40,70,30,.45)"; g.lineWidth = hallado ? 2 : 1; g.stroke();
        });
      });
      // Nubes
      NUBES.forEach((n) => {
        const v = proy(n[0] + (t / 400) % 360, n[1]);
        if (v[2] < 0.1) return;
        const s = pant(v), r = n[2] * R / 100 * (0.5 + 0.5 * v[2]);
        g.fillStyle = `rgba(255,255,255,${0.32 * v[2]})`;
        g.beginPath(); g.ellipse(s[0], s[1], r * 1.8, r * (0.6 + 0.4 * v[2]), 0, 0, 7); g.fill();
      });
      // Noche: mitad derecha en sombra, con luces de ciudades
      if (est.luz) {
        const ng = g.createLinearGradient(cx - R * 0.08, 0, cx + R * 0.12, 0);
        ng.addColorStop(0, "rgba(2,6,28,0)"); ng.addColorStop(1, "rgba(2,6,28,.78)");
        g.fillStyle = ng; g.fillRect(cx - R * 0.08, cy - R, R * 2, R * 2);
        g.fillStyle = "#ffd36b";
        LUCES.forEach(([lon, lat, b]) => { const v = proy(lon, lat); if (v[2] < 0.05 || v[0] < 0.04) return; const s = pant(v); g.globalAlpha = 0.5 + 0.5 * b; g.fillRect(s[0], s[1], 1.6, 1.6); });
        g.globalAlpha = 1;
      }
      // Sombra de esfera y brillo
      const sh = g.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.2, cx, cy, R * 1.02);
      sh.addColorStop(0, "rgba(255,255,255,.10)"); sh.addColorStop(0.6, "rgba(0,0,30,0)"); sh.addColorStop(1, "rgba(0,0,30,.5)");
      g.fillStyle = sh; g.fillRect(cx - R, cy - R, R * 2, R * 2);
      g.restore();
      // Corte de capas
      if (ex.mision === "capas" && est.corte > 0) dibujarCorte();
      // Perú
      const vp = proy(...PERU);
      if (vp[2] > 0.05 && ex.mision !== "capas") {
        const s = pant(vp), b = 1 + 0.15 * Math.sin(t / 220);
        g.fillStyle = "#e53935"; g.strokeStyle = "#fff"; g.lineWidth = 2.5;
        g.beginPath(); g.arc(s[0], s[1] - 12 * b, 7 * b, 0, 7); g.fill(); g.stroke();
        g.beginPath(); g.moveTo(s[0] - 4, s[1] - 8); g.lineTo(s[0], s[1]); g.lineTo(s[0] + 4, s[1] - 8); g.fill();
        etiqueta("Perú", s[0], s[1] - 26, "#fff", "rgba(229,57,53,.92)");
      }
      // Nombres de lo encontrado
      est.hallados.forEach((k) => {
        const d = CONT[k] || OCE[k]; if (!d || !d.lbl) return;
        const v = proy(d.lbl[0], d.lbl[1]); if (v[2] < 0.2) return;
        const s = pant(v);
        etiqueta(d.t.replace("Océano ", ""), s[0], s[1], "#10243e", "rgba(255,255,255,.92)");
      });
      // Ondas al tocar
      est.ondas = est.ondas.filter((o) => t - o.t < 700);
      est.ondas.forEach((o) => { const u = (t - o.t) / 700; g.strokeStyle = `rgba(${o.ok ? "255,230,90" : "255,255,255"},${1 - u})`; g.lineWidth = 3; g.beginPath(); g.arc(o.x, o.y, 8 + u * 40, 0, 7); g.stroke(); });
    }
    lienzo._tierra = { est, proy: (a, b) => proy(a, b), pant: (v) => pant(v) }; // para pruebas
    function etiqueta(txt, x, y, col, fondo) {
      g.font = "700 15px system-ui, -apple-system, Segoe UI, Roboto, sans-serif";
      const w = g.measureText(txt).width + 16;
      g.fillStyle = fondo; redondo(x - w / 2, y - 13, w, 26, 13); g.fill();
      g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, x, y + 1);
    }
    const redondo = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    function dibujarCorte() {
      const a0 = -Math.PI / 2, a1 = a0 + (Math.PI / 2) * est.corte;
      g.save();
      g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R + 1, a0, a1); g.closePath(); g.clip();
      g.fillStyle = "#050b1c"; g.fillRect(cx - 2, cy - R - 4, R + 6, R + 6);
      Object.entries(CAPAS).forEach(([k, c]) => {
        const gr = g.createRadialGradient(cx, cy, R * c.r0, cx, cy, R * c.r1);
        gr.addColorStop(0, c.c[1]); gr.addColorStop(1, c.c[0]);
        g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R * c.r1, 0, 7); g.arc(cx, cy, R * c.r0, 0, 7, true); g.fill();
        if (capasPuestas.has(k)) { g.strokeStyle = "rgba(255,255,255,.9)"; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R * c.r1, a0, a1); g.stroke(); }
      });
      g.restore();
      // Líneas a los nombres
      if (est.corte >= 1) Object.entries(CAPAS).forEach(([k, c]) => {
        const r = R * (c.r0 + c.r1) / 2, a = c.ang * RAD;
        const x1 = cx + r * Math.cos(a), y1 = cy + r * Math.sin(a);
        const pos = posTag(k);
        g.strokeStyle = capasPuestas.has(k) ? "#ffe17a" : (ex.guia ? "rgba(255,255,255,.55)" : "rgba(255,255,255,0)");
        g.setLineDash(capasPuestas.has(k) ? [] : [5, 5]); g.lineWidth = 2;
        g.beginPath(); g.moveTo(x1, y1); g.lineTo(pos[0] - 6, pos[1]); g.stroke(); g.setLineDash([]);
        if (capasPuestas.has(k) || ex.guia) { g.fillStyle = "#fff"; g.beginPath(); g.arc(x1, y1, 4, 0, 7); g.fill(); }
      });
    }
    const posTag = (k) => { const i = Object.keys(CAPAS).indexOf(k); return [cx + R * 1.12, cy - R * 0.95 + i * R * 0.34]; };

    /* ---------- Bucle ---------- */
    function cuadro(t) {
      if (!vivo) return;
      // entrada cinematográfica
      const u = Math.min(1, (t - est.t0) / 1600);
      if (est.zoom < 1) {
        const e = 1 - Math.pow(1 - u, 3), nuevo = INTRO * (1 - e);
        est.zoom = 0.12 + 0.88 * e; est.lon0 -= est.intro - nuevo; est.intro = nuevo;
      }
      if (!est.arrastre) {
        if (Math.abs(est.vel) > 0.01) { est.lon0 += est.vel; est.vel *= 0.94; }
        else if (est.auto && u >= 1 && !est.anima) est.lon0 += 0.06;
      }
      if (est.anima) {
        const a = est.anima, k = Math.min(1, (t - a.t) / a.d), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        est.lon0 = a.l0 + a.dl * e; est.lat0 = a.p0 + a.dp * e;
        if (k >= 1) { est.anima = null; a.fin && a.fin(); }
      }
      if (ex.mision === "capas" && u >= 1 && est.corte < 1) est.corte = Math.min(1, est.corte + (anim ? 0.02 : 1));
      if (ex.mision === "diaNoche") actualizarReloj();
      dibujar(t);
      raf = requestAnimationFrame(cuadro);
    }
    raf = requestAnimationFrame(cuadro);
    ctx.alSalir(() => { vivo = false; cancelAnimationFrame(raf); if (ro) ro.disconnect(); else window.removeEventListener("resize", medir); });

    function girarA(lon, lat, dur = 900, fin) {
      lat = Math.max(-65, Math.min(65, lat));
      let dl = ((lon - est.lon0 + 540) % 360) - 180;
      est.anima = { t: performance.now(), d: anim ? dur : 1, l0: est.lon0, p0: est.lat0, dl, dp: lat - est.lat0, fin };
      est.vel = 0; est.auto = false;
    }

    /* ---------- Arrastrar para girar / tocar ---------- */
    lienzo.addEventListener("pointerdown", (e) => {
      if (e.button > 0) return;
      est.arrastre = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), mov: false, id: e.pointerId };
      est.auto = false; est.anima = null; est.vel = 0;
      try { lienzo.setPointerCapture(e.pointerId); } catch (er) {}
    });
    lienzo.addEventListener("pointermove", (e) => {
      const a = est.arrastre; if (!a || a.id !== e.pointerId) return;
      const dx = e.clientX - a.x, dy = e.clientY - a.y;
      if (!a.mov && Math.hypot(e.clientX - a.x0, e.clientY - a.y0) < 8) return;
      a.mov = true; e.preventDefault();
      const k = 1 / (R || 100) / RAD;
      est.lon0 -= dx * k; est.lat0 = Math.max(-65, Math.min(65, est.lat0 + dy * k));
      est.vel = -dx * k * 0.6;
      a.x = e.clientX; a.y = e.clientY;
    }, { passive: false });
    const soltar = (e) => {
      const a = est.arrastre; if (!a || a.id !== e.pointerId) return;
      est.arrastre = null;
      const r = lienzo.getBoundingClientRect();
      if (!a.mov) tocar(e.clientX - r.left, e.clientY - r.top);
      else if (ex.mision === "diaNoche") setTimeout(() => revisarDia(true), 500);
    };
    lienzo.addEventListener("pointerup", soltar);
    lienzo.addEventListener("pointercancel", (e) => { est.arrastre = null; });
    lienzo.addEventListener("keydown", (e) => {
      const m = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, 15], ArrowDown: [0, -15] }[e.key];
      if (m) { e.preventDefault(); girarA(est.lon0 + m[0], est.lat0 + m[1], 350); }
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tocar(W / 2, H / 2); }
    });
    lienzo.tabIndex = 0;

    /* ================== MISIONES ================== */
    let tocar = () => {};
    const capasPuestas = new Set();
    const pintarMarcador = (total, hechos) => { marcador.replaceChildren(...Array.from({ length: total }, (_, i) => el("i", { class: i < hechos ? "ok" : "" }))); };
    const ponerObjetivo = (txt, sub) => { objetivo.replaceChildren(el("small", {}, sub || "Encuentra"), el("strong", {}, txt)); objetivo.classList.remove("entra"); void objetivo.offsetWidth; objetivo.classList.add("entra"); };
    const empezar = (fn) => setTimeout(() => { if (vivo) fn(); }, anim ? 1500 : 50);

    /* --- Continentes y océanos --- */
    if (ex.mision === "continentes" || ex.mision === "oceanos") {
      const esCont = ex.mision === "continentes";
      const D = esCont ? CONT : OCE;
      let lista = A.shuffle(Object.keys(D));
      if (esCont && ex.nv === 1) lista = ["sur", ...A.sample(["africa", "asia", "europa", "norte", "oceania"], ex.cuantos - 1)];
      lista = lista.slice(0, ex.cuantos);
      let i = 0;
      const actual = () => lista[i];
      const decirObjetivo = () => { const d = D[actual()]; ponerObjetivo(d.t); A.Sol.decir((esCont ? "Gira el planeta y toca: " : "Toca el ") + (esCont ? d.t : d.t.replace("Océano", "océano")) + ".", "point"); };
      pintarMarcador(lista.length, 0);
      empezar(decirObjetivo);
      tocar = (x, y) => {
        if (ctx.resuelto || est.zoom < 0.98) return;
        const ll = inversa(x, y);
        if (!ll) return;
        const c = continenteEn(ll[0], ll[1]);
        const k = esCont ? c : (c ? null : oceanoEn(ll[0], ll[1]));
        const meta = actual();
        if (k === meta) {
          est.ondas.push({ x, y, t: performance.now(), ok: true });
          est.hallados.add(meta); i++;
          A.sfx.bien(); pintarMarcador(lista.length, i);
          fb("✓ " + D[meta].t);
          A.Sol.decir(D[meta].t + ". " + D[meta].dato, "cheer");
          if (i >= lista.length) {
            setTimeout(() => ctx.correcto(esCont ? "Encontraste los continentes." : "Encontraste los océanos.", { silencio: true }), 900);
            setTimeout(() => { est.auto = anim; }, 1200);
          } else setTimeout(() => { if (vivo && !ctx.resuelto) { ponerObjetivo(D[actual()].t); } }, 1800);
          return;
        }
        est.ondas.push({ x, y, t: performance.now(), ok: false });
        if (esCont) ctx.intento(c ? "Eso es " + CONT[c].t + "." : "Ahí hay agua: es el océano.");
        else ctx.intento(c ? "Ahí hay tierra: " + CONT[c].t + ". Busca el agua." : "Ese es el " + OCE[k].t.replace("Océano", "océano") + ".");
      };
      ctx.pistaFn = (n) => {
        const d = D[actual()]; if (!d) return;
        girarA(d.lbl[0], Math.max(-55, Math.min(55, d.lbl[1])), 1100, () => {
          if (esCont) { est.pulso = actual(); setTimeout(() => { est.pulso = null; }, 2600); }
          else est.ondas.push({ ...(() => { const s = pant(proy(...d.lbl)); return { x: s[0], y: s[1] }; })(), t: performance.now(), ok: true });
        });
        A.Sol.decir(n > 1 ? "Toca lo que brilla en el centro." : "Te muestro dónde está " + d.t + ".", "point");
      };
    }

    /* --- Capas de la Tierra --- */
    if (ex.mision === "capas") {
      est.lon0 = -70 + est.intro; est.lat0 = 8;
      mandos.hidden = true; bElegir.hidden = true;
      const bandeja = el("div", { class: "tierra-bandeja", role: "group", "aria-label": "Nombres de las capas" });
      const zonas = el("div", { class: "tierra-zonas" });
      A.shuffle(Object.keys(CAPAS)).forEach((k) => bandeja.append(btn(CAPAS[k].t, null, "tierra-tag", { "data-item": "1", "data-k": k })));
      Object.keys(CAPAS).forEach((k) => zonas.append(el("div", Object.assign({ class: "tierra-hueco" + (ex.guia ? "" : " sin-guia"), "data-k": k }, ex.guia ? { "data-zone": "1", role: "button", tabindex: "0", "aria-label": "Lugar para el nombre de una capa" } : {}), ex.guia ? "?" : "")));
      escena.append(zonas);
      caja.append(bandeja);
      const ubicar = () => {
        const r = escena.getBoundingClientRect(), rl = lienzo.getBoundingClientRect();
        A.$$(".tierra-hueco", zonas).forEach((h) => { const [x, y] = posTag(h.dataset.k); h.style.left = (rl.left - r.left + x) + "px"; h.style.top = (rl.top - r.top + y) + "px"; });
      };
      const iv = setInterval(ubicar, 300); ctx.alSalir(() => clearInterval(iv));
      setTimeout(ubicar, 60);
      pintarMarcador(4, 0);
      empezar(() => { ponerObjetivo("Arrastra cada nombre a su capa", "La Tierra por dentro"); A.Sol.decir("Mira la Tierra por dentro. Arrastra cada nombre a su capa.", "point"); });
      const colocar = (it, zona, pto) => {
        if (ctx.resuelto) return;
        const k = it.dataset.k;
        let capa = null;
        if (zona.classList.contains("tierra-hueco")) capa = zona.dataset.k;
        else {
          const rl = lienzo.getBoundingClientRect(), x = pto.x - rl.left - cx, y = pto.y - rl.top - cy, d = Math.hypot(x, y) / R;
          const enCorte = x >= -4 && y <= 4;
          if (d > 1.06) return ctx.intento("Suéltalo dentro de la Tierra.");
          if (!enCorte && d < 0.88) return ctx.intento("Suéltalo dentro del corte, donde se ven los colores.");
          capa = Object.keys(CAPAS).find((q) => d >= CAPAS[q].r0 && d <= CAPAS[q].r1 + 0.06) || "corteza";
        }
        if (capa !== k) { it.classList.add("sacude"); setTimeout(() => it.classList.remove("sacude"), 500); return ctx.intento(capa ? "Esa capa es: " + CAPAS[capa].t.toLowerCase() + "." : ""); }
        capasPuestas.add(k); it.remove(); A.sfx.bien();
        const h = A.$(`.tierra-hueco[data-k="${k}"]`, zonas); h.textContent = CAPAS[k].t; h.classList.add("lista"); h.classList.remove("sin-guia");
        pintarMarcador(4, capasPuestas.size);
        fb("✓ " + CAPAS[k].t);
        A.Sol.decir(CAPAS[k].dato, "cheer");
        if (capasPuestas.size === 4) setTimeout(() => ctx.correcto("Conoces las capas de la Tierra.", { silencio: true }), 700);
      };
      A.dnd(caja, { onDrop: colocar, onSelect: (it) => A.voz.hablar(CAPAS[it.dataset.k].t, { forzar: true }) });
      ctx.pistaFn = () => {
        const it = A.$("[data-item]", bandeja); if (!it) return;
        const k = it.dataset.k, h = A.$(`.tierra-hueco[data-k="${k}"]`, zonas);
        it.classList.add("brilla"); h.classList.add("brilla", "visible"); setTimeout(() => { it.classList.remove("brilla"); h.classList.remove("brilla"); }, 3000);
        A.Sol.decir(CAPAS[k].t + ": " + { corteza: "es la de afuera.", manto: "es la más gruesa, naranja.", nucleo_externo: "está antes del centro, amarilla.", nucleo_interno: "es el centro de la Tierra." }[k], "point");
      };
    }

    /* --- Día y noche --- */
    let actualizarReloj = () => {}, revisarDia = () => {};
    if (ex.mision === "diaNoche") {
      const rondas = A.shuffle(["dia", "noche"]).concat(ex.nv >= 3 ? [A.pick(["dia", "noche"])] : []);
      let r = 0;
      const reloj = el("div", { class: "tierra-reloj", "aria-live": "off" });
      const bListo = btn("✔ ¡Listo!", () => revisarDia(false), "btn tierra-listo");
      escena.append(reloj); caja.append(el("div", { class: "tierra-acciones" }, bListo));
      bElegir.hidden = true;
      const horaPeru = () => {
        const v = proy(...PERU), a = Math.atan2(v[2], -v[0]) / RAD; // 0 = mediodía
        return { h: ((12 + a / 15) % 24 + 24) % 24, v };
      };
      const texto = (h) => { const hh = Math.floor(h), m = hh < 5 || hh >= 19 ? "de la noche" : hh < 12 ? "de la mañana" : "de la tarde"; return (hh % 12 || 12) + " " + m; };
      let ultimo = "";
      actualizarReloj = () => {
        const { h, v } = horaPeru(), dia = h >= 6 && h < 18;
        const s = (v[2] < 0 ? "🌐 El Perú está atrás" : (dia ? "☀️ " : "🌙 ") + "En el Perú: " + texto(h));
        if (s !== ultimo) { reloj.textContent = s; reloj.classList.toggle("noche", !dia); ultimo = s; }
      };
      pintarMarcador(rondas.length, 0);
      const pedir = () => { ponerObjetivo(rondas[r] === "dia" ? "Que en el Perú sea de DÍA ☀️" : "Que en el Perú sea de NOCHE 🌙", "Gira la Tierra"); A.Sol.decir("Gira la Tierra para que en el Perú sea de " + (rondas[r] === "dia" ? "día." : "noche.") + " Luego toca Listo.", "point"); };
      est.lon0 = PERU[0] + (rondas[0] === "dia" ? -75 : 75) + est.intro; // empieza al revés de lo pedido
      empezar(pedir);
      revisarDia = (suave) => {
        if (ctx.resuelto || est.zoom < 0.98 || r >= rondas.length) return;
        const { h, v } = horaPeru(), dia = h >= 6.3 && h < 17.7, noche = h >= 18.3 || h < 5.7;
        const bien = v[2] > 0.1 && (rondas[r] === "dia" ? dia : noche);
        if (!bien) { if (!suave) ctx.intento(v[2] <= 0.1 ? "Gira hasta que veas el Perú." : rondas[r] === "dia" ? "El Perú debe mirar al Sol." : "El Perú debe quedar del lado oscuro."); return; }
        r++; A.sfx.bien(); pintarMarcador(rondas.length, r);
        const exp = rondas[r - 1] === "dia" ? "¡Es de día en el Perú! Le llega la luz del Sol." : "¡Es de noche en el Perú! Está del lado que no mira al Sol.";
        fb("✓ " + exp);
        if (r >= rondas.length) {
          A.Sol.decir(exp + " La Tierra da una vuelta cada 24 horas: por eso hay día y noche.", "cheer");
          setTimeout(() => ctx.correcto("La Tierra gira y por eso hay día y noche.", { silencio: true }), 900);
        } else { A.Sol.decir(exp, "cheer"); setTimeout(() => { if (vivo) pedir(); }, 2600); }
      };
      ctx.pistaFn = (n) => {
        const quiere = rondas[r];
        // El Perú hacia el Sol (izquierda) para el día, hacia la derecha para la noche
        girarA(PERU[0] + (quiere === "dia" ? 55 : -55), est.lat0, 1200, () => { if (n > 1) revisarDia(true); });
        A.Sol.decir(quiere === "dia" ? "El Sol está a la izquierda. Lleva el Perú hacia el Sol." : "Lleva el Perú al lado oscuro, a la derecha.", "point");
      };
    }
    if (ex.mision === "continentes" || ex.mision === "oceanos") caja.append(el("div", { class: "tierra-acciones" }, bElegir));
  };
})();
