/* =====================================================================
   APRENDO · motor3d.js
   Motor 3D pequeño hecho con WebGL. No necesita internet ni librerías.
   Dibuja cajas, planos, cilindros y esferas con luz de sol, niebla,
   texturas pintadas en canvas y sombras suaves.
   Uso:
     const R = A.G3.crear(canvas);
     const n = A.G3.nodo({ geo: R.caja(1,1,1), color: "#ff0000", pos: [0,0.5,0] });
     A.G3.dibujar(R, raiz, { pos: [0,3,8], mira: [0,0,0] });
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const G = (A.G3 = {});

  /* ---------- Matrices 4×4 (orden de columnas, como WebGL) ---------- */
  const M = (G.mat = {
    id: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
    mul(a, b) {
      const o = new Float32Array(16);
      for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
        let s = 0;
        for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
        o[c * 4 + r] = s;
      }
      return o;
    },
    persp(fov, asp, n, f) {
      const t = 1 / Math.tan(fov / 2), o = new Float32Array(16);
      o[0] = t / asp; o[5] = t; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = (2 * f * n) / (n - f);
      return o;
    },
    mira(e, c, u = [0, 1, 0]) {
      let z = [e[0] - c[0], e[1] - c[1], e[2] - c[2]];
      let l = Math.hypot(...z); z = z.map((v) => v / l);
      let x = [u[1] * z[2] - u[2] * z[1], u[2] * z[0] - u[0] * z[2], u[0] * z[1] - u[1] * z[0]];
      l = Math.hypot(...x) || 1; x = x.map((v) => v / l);
      const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
      return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0,
        -(x[0] * e[0] + x[1] * e[1] + x[2] * e[2]), -(y[0] * e[0] + y[1] * e[1] + y[2] * e[2]), -(z[0] * e[0] + z[1] * e[1] + z[2] * e[2]), 1]);
    },
    /** posición, rotación (x, y, z en radianes) y escala */
    trs(p, r, s) {
      const [cx, sx] = [Math.cos(r[0]), Math.sin(r[0])], [cy, sy] = [Math.cos(r[1]), Math.sin(r[1])], [cz, sz] = [Math.cos(r[2]), Math.sin(r[2])];
      // R = Ry * Rx * Rz
      const m00 = cy * cz + sy * sx * sz, m01 = -cy * sz + sy * sx * cz, m02 = sy * cx;
      const m10 = cx * sz, m11 = cx * cz, m12 = -sx;
      const m20 = -sy * cz + cy * sx * sz, m21 = sy * sz + cy * sx * cz, m22 = cy * cx;
      return new Float32Array([m00 * s[0], m10 * s[0], m20 * s[0], 0, m01 * s[1], m11 * s[1], m21 * s[1], 0, m02 * s[2], m12 * s[2], m22 * s[2], 0, p[0], p[1], p[2], 1]);
    }
  });

  /* ---------- Sombreadores ---------- */
  const VS = `attribute vec3 aPos; attribute vec3 aNor; attribute vec2 aUv;
    uniform mat4 uP, uV, uM; varying vec3 vN; varying vec2 vUv; varying vec3 vW;
    void main(){ vec4 w = uM * vec4(aPos,1.0); vW = w.xyz; vN = mat3(uM) * aNor; vUv = aUv; gl_Position = uP * uV * w; }`;
  const FS = `precision mediump float;
    varying vec3 vN; varying vec2 vUv; varying vec3 vW;
    uniform vec3 uColor, uLight, uCam, uNiebla; uniform vec2 uNieblaD; uniform sampler2D uTex;
    uniform float uConTex, uEmis, uAlfa;
    void main(){
      vec3 n = normalize(vN);
      vec3 base = uColor; float a = uAlfa;
      if (uConTex > 0.5) { vec4 t = texture2D(uTex, vUv); if (t.a < 0.45) discard; base *= t.rgb; }
      float d = max(dot(n, normalize(uLight)), 0.0);
      float cielo = 0.5 + 0.5 * n.y;
      vec3 col = base * (0.32 + 0.22 * cielo + 0.62 * d);
      col = mix(col, base * 1.25, uEmis);
      float dist = length(vW - uCam);
      col = mix(col, uNiebla, smoothstep(uNieblaD.x, uNieblaD.y, dist));
      gl_FragColor = vec4(col, a);
    }`;

  const hex = (c) => { if (Array.isArray(c)) return c; const n = parseInt(c.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  G.hex = hex;

  G.crear = function (canvas) {
    const gl = canvas.getContext("webgl", { antialias: true }) || canvas.getContext("experimental-webgl");
    if (!gl) return null;
    const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
    gl.useProgram(p);
    const R = { gl, canvas, p, u: {}, a: {} };
    ["uP", "uV", "uM", "uColor", "uLight", "uCam", "uNiebla", "uNieblaD", "uTex", "uConTex", "uEmis", "uAlfa"].forEach((n) => (R.u[n] = gl.getUniformLocation(p, n)));
    ["aPos", "aNor", "aUv"].forEach((n) => (R.a[n] = gl.getAttribLocation(p, n)));
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    R.luz = [0.45, 0.9, 0.35]; R.niebla = hex("#bfe3ff"); R.nieblaD = [45, 120]; R.cielo = "#9fd6ff";
    const subir = (pos, nor, uv, idx) => {
      const mk = (data) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); return b; };
      const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
      return { p: mk(pos), n: mk(nor), t: mk(uv), i: ib, c: idx.length };
    };
    R.cache = {};
    /** Caja centrada en el origen; ru/rv repiten la textura */
    R.caja = (w, h, d, ru = 1, rv = 1) => {
      const k = "c" + [w, h, d, ru, rv];
      if (R.cache[k]) return R.cache[k];
      const x = w / 2, y = h / 2, z = d / 2, P = [], N = [], T = [], I = [];
      const cara = (v, n) => { const b = P.length / 3; v.forEach((q) => P.push(...q)); for (let i = 0; i < 4; i++) N.push(...n); T.push(0, 0, ru, 0, ru, rv, 0, rv); I.push(b, b + 1, b + 2, b, b + 2, b + 3); };
      cara([[-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z]], [0, 0, 1]);
      cara([[x, -y, -z], [-x, -y, -z], [-x, y, -z], [x, y, -z]], [0, 0, -1]);
      cara([[x, -y, z], [x, -y, -z], [x, y, -z], [x, y, z]], [1, 0, 0]);
      cara([[-x, -y, -z], [-x, -y, z], [-x, y, z], [-x, y, -z]], [-1, 0, 0]);
      cara([[-x, y, z], [x, y, z], [x, y, -z], [-x, y, -z]], [0, 1, 0]);
      cara([[-x, -y, -z], [x, -y, -z], [x, -y, z], [-x, -y, z]], [0, -1, 0]);
      return (R.cache[k] = subir(P, N, T, I));
    };
    /** Plano horizontal (mira hacia arriba) */
    R.plano = (w, d, ru = 1, rv = 1) => {
      const k = "p" + [w, d, ru, rv];
      if (R.cache[k]) return R.cache[k];
      const x = w / 2, z = d / 2;
      return (R.cache[k] = subir([-x, 0, z, x, 0, z, x, 0, -z, -x, 0, -z], [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], [0, 0, ru, 0, ru, rv, 0, rv], [0, 1, 2, 0, 2, 3]));
    };
    /** Panel vertical que mira hacia +z (para letreros y semáforos) */
    R.panel = (w, h) => {
      const k = "v" + [w, h];
      if (R.cache[k]) return R.cache[k];
      const x = w / 2, y = h / 2;
      return (R.cache[k] = subir([-x, -y, 0, x, -y, 0, x, y, 0, -x, y, 0], [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], [0, 0, 1, 0, 1, 1, 0, 1], [0, 1, 2, 0, 2, 3]));
    };
    R.cilindro = (r, h, n = 14) => {
      const k = "y" + [r, h, n];
      if (R.cache[k]) return R.cache[k];
      const P = [], N = [], T = [], I = [];
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
        P.push(c * r, -h / 2, s * r, c * r, h / 2, s * r); N.push(c, 0, s, c, 0, s); T.push(i / n, 0, i / n, 1);
        if (i < n) { const b = i * 2; I.push(b, b + 1, b + 3, b, b + 3, b + 2); }
      }
      [h / 2, -h / 2].forEach((yy, t) => {
        const b = P.length / 3; P.push(0, yy, 0); N.push(0, t ? -1 : 1, 0); T.push(.5, .5);
        for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2; P.push(Math.cos(a) * r, yy, Math.sin(a) * r); N.push(0, t ? -1 : 1, 0); T.push(.5, .5); }
        for (let i = 1; i <= n; i++) t ? I.push(b, b + i, b + i + 1) : I.push(b, b + i + 1, b + i);
      });
      return (R.cache[k] = subir(P, N, T, I));
    };
    R.esfera = (r, n = 12) => {
      const k = "e" + [r, n];
      if (R.cache[k]) return R.cache[k];
      const P = [], N = [], T = [], I = [];
      for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
        const t = (i / n) * Math.PI, f = (j / n) * Math.PI * 2;
        const x = Math.sin(t) * Math.cos(f), y = Math.cos(t), z = Math.sin(t) * Math.sin(f);
        P.push(x * r, y * r, z * r); N.push(x, y, z); T.push(j / n, 1 - i / n);
        if (i < n && j < n) { const a = i * (n + 1) + j, b = a + n + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
      }
      return (R.cache[k] = subir(P, N, T, I));
    };
    /** Textura pintada en un canvas. pintar(ctx, w, h) */
    R.textura = (w, h, pintar, repetir) => {
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      pintar(c.getContext("2d"), w, h);
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, repetir ? gl.REPEAT : gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, repetir ? gl.REPEAT : gl.CLAMP_TO_EDGE);
      return t;
    };
    return R;
  };

  /** Nodo de la escena: { geo, color, tex, emis, alfa, pos, rot, esc, hijos, visible } */
  G.nodo = (o = {}) => Object.assign({ pos: [0, 0, 0], rot: [0, 0, 0], esc: [1, 1, 1], hijos: [], visible: true, emis: 0, alfa: 1 }, o, o.color ? { color: hex(o.color) } : {});
  G.agregar = (padre, ...hijos) => { padre.hijos.push(...hijos); return hijos[0]; };

  G.dibujar = function (R, raiz, cam) {
    const gl = R.gl, c = R.canvas;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    gl.viewport(0, 0, w, h);
    const cc = hex(R.cielo); gl.clearColor(cc[0], cc[1], cc[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(R.u.uP, false, M.persp(cam.fov || 1.0, w / h, 0.1, 220));
    gl.uniformMatrix4fv(R.u.uV, false, M.mira(cam.pos, cam.mira));
    gl.uniform3fv(R.u.uLight, R.luz); gl.uniform3fv(R.u.uCam, cam.pos);
    gl.uniform3fv(R.u.uNiebla, R.niebla); gl.uniform2fv(R.u.uNieblaD, R.nieblaD);
    const transp = [];
    const pintar = (n, mm) => {
      gl.uniformMatrix4fv(R.u.uM, false, mm);
      gl.uniform3fv(R.u.uColor, n.color || [1, 1, 1]);
      gl.uniform1f(R.u.uEmis, n.emis); gl.uniform1f(R.u.uAlfa, n.alfa);
      if (n.tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, n.tex); gl.uniform1i(R.u.uTex, 0); gl.uniform1f(R.u.uConTex, 1); } else gl.uniform1f(R.u.uConTex, 0);
      if (n.dobleCara) gl.disable(gl.CULL_FACE);
      const g = n.geo;
      gl.bindBuffer(gl.ARRAY_BUFFER, g.p); gl.enableVertexAttribArray(R.a.aPos); gl.vertexAttribPointer(R.a.aPos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, g.n); gl.enableVertexAttribArray(R.a.aNor); gl.vertexAttribPointer(R.a.aNor, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, g.t); gl.enableVertexAttribArray(R.a.aUv); gl.vertexAttribPointer(R.a.aUv, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, g.i);
      gl.drawElements(gl.TRIANGLES, g.c, gl.UNSIGNED_SHORT, 0);
      if (n.dobleCara) gl.enable(gl.CULL_FACE);
    };
    const recorrer = (n, padre) => {
      if (!n.visible) return;
      const mm = M.mul(padre, M.trs(n.pos, n.rot, n.esc));
      if (n.geo) { if (n.alfa < 1) transp.push([n, mm]); else pintar(n, mm); }
      n.hijos.forEach((h2) => recorrer(h2, mm));
    };
    recorrer(raiz, M.id());
    if (transp.length) {
      gl.enable(gl.BLEND); gl.depthMask(false);
      transp.forEach(([n, mm]) => pintar(n, mm));
      gl.depthMask(true); gl.disable(gl.BLEND);
    }
  };
})();
