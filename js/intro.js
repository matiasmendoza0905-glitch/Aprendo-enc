/* =====================================================================
   APRENDO · intro.js
   Entrada animada al abrir APRENDO (una vez por sesión):
   el girasol se dibuja trazo a trazo, florece, aparece la palabra
   APRENDO letra por letra y la flor crece hasta abrir la página.
   Se salta con un toque o una tecla. Si las animaciones están
   apagadas (o el equipo pide menos movimiento) no se muestra.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;

  function yaVista() { try { return sessionStorage.getItem("aprendo_intro") === "1"; } catch (e) { return false; } }
  function marcar() { try { sessionStorage.setItem("aprendo_intro", "1"); } catch (e) {} }

  A.intro = function () {
    const pocoMov = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (yaVista() || pocoMov || !A.ajustes().anim) { document.body.classList.add("intro-fin"); return; }
    marcar();
    let petalos = "";
    for (let i = 0; i < 12; i++) petalos += `<ellipse class="ip" style="--i:${i}" cx="100" cy="46" rx="16" ry="32" transform="rotate(${i * 30} 100 100)" pathLength="1"/>`;
    const letras = "APRENDO".split("").map((l, i) => `<span style="--i:${i}">${l}</span>`).join("");
    const capa = A.el("div", { class: "intro", role: "presentation", "aria-hidden": "true" });
    capa.innerHTML = `
      <div class="intro-fondo"></div>
      <div class="intro-centro">
        <svg class="intro-flor" viewBox="0 0 200 200">
          <defs><radialGradient id="iCentro" cx=".4" cy=".35"><stop offset="0" stop-color="#9a5b2a"/><stop offset="1" stop-color="#5a3010"/></radialGradient></defs>
          <g class="ip-todos">${petalos}</g>
          <circle class="ic" cx="100" cy="100" r="36" pathLength="1"/>
          <g class="ic-semillas">${Array.from({ length: 14 }, (_, i) => { const a = i * 137.5 * Math.PI / 180, r = 6 + i * 1.9; return `<circle cx="${100 + r * Math.cos(a)}" cy="${100 + r * Math.sin(a)}" r="2.6" fill="#f3c46b"/>`; }).join("")}</g>
        </svg>
        <div class="intro-marca">${letras}</div>
        <p class="intro-lema">Aprender para la vida</p>
        <div class="intro-barra"><i></i></div>
      </div>
      <p class="intro-saltar">Toca para entrar</p>`;
    document.body.append(capa);
    document.body.classList.add("intro-on");
    let cerrado = false;
    const cerrar = () => {
      if (cerrado) return; cerrado = true;
      capa.classList.add("sale");
      document.body.classList.remove("intro-on");
      document.body.classList.add("intro-fin");
      setTimeout(() => capa.remove(), 900);
      document.removeEventListener("keydown", cerrar);
    };
    capa.addEventListener("pointerdown", cerrar);
    document.addEventListener("keydown", cerrar);
    setTimeout(cerrar, 3400);
  };
})();
