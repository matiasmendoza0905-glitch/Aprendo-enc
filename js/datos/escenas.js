/* =====================================================================
   APRENDO · datos/escenas.js
   Secuencias de juegos grandes: el cuerpo, los órganos y la higiene.
   Estas actividades van EN ORDEN: cada vez que se termina una, sigue
   la próxima y se vuelve un poco más difícil.
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;

  /* ---- Cuerpo para niños: armar cuerpo, cara y órganos ---- */
  const DONDE = {
    cabeza: "La cabeza va arriba de todo.", tronco: "El tronco va en el centro.", brazo_izq: "El brazo va al lado del tronco.", brazo_der: "El brazo va al lado del tronco.",
    pierna_izq: "La pierna va debajo del tronco.", pierna_der: "La pierna va debajo del tronco.", cabello: "El cabello va arriba de la cabeza.", ojos: "Los ojos van arriba de la nariz.",
    nariz: "La nariz va en el centro de la cara.", boca: "La boca va debajo de la nariz.", orejas: "Las orejas van a los lados de la cabeza.", cerebro: "El cerebro va dentro de la cabeza.",
    pulmones: "Los pulmones van en el pecho.", corazon: "El corazón va en el pecho, entre los pulmones.", estomago: "El estómago va debajo de los pulmones, a un lado.",
    higado: "El hígado va arriba de la barriga, al otro lado del estómago.", intestinos: "Los intestinos van en la barriga, abajo.", rinones: "Los riñones van a los lados, en la espalda baja."
  };
  const CUERPO = ["cabeza", "tronco", "brazo_izq", "brazo_der", "pierna_izq", "pierna_der"];
  const CARA = ["cabello", "ojos", "nariz", "boca", "orejas"];
  const ORG_N = ["cerebro", "pulmones", "corazon", "estomago"];
  const ORG_T1 = ["cerebro", "pulmones", "corazon"], ORG_T2 = ["estomago", "higado", "intestinos", "rinones"];
  const ORG_TODOS = ["cerebro", "pulmones", "corazon", "higado", "estomago", "rinones", "intestinos"];
  const colocar = (figura, piezas, nv, guia, q, fin) => ({ tipo: "colocar", figura, piezas, nv, guia, q, fin, donde: DONDE });

  A.BANCOS.cuerpo_armar = () => [
    colocar("cuerpo", CUERPO, 1, true, "Arma el cuerpo. Arrastra cada parte a su sombra.", "¡Armaste el cuerpo!"),
    colocar("cara", CARA, 1, true, "Arma la cara.", "¡Qué linda cara!"),
    colocar("organos", ORG_N, 1, true, "¿Qué hay dentro del cuerpo? Pon cada órgano en su lugar.", "¡Conoces tus órganos!"),
    { tipo: "cuerpo", modo: "tocar", parte: "manos", q: "Toca: manos", nv: 2 },
    colocar("cuerpo", CUERPO, 2, false, "Arma el cuerpo sin ayuda.", "Cuerpo armado."),
    colocar("cara", CARA, 2, false, "Arma la cara sin ayuda.", "Cara completa."),
    { tipo: "cuerpo", modo: "tocar", parte: "rodillas", q: "Toca: rodilla", nv: 2 },
    colocar("organos", ORG_N, 3, false, "Pon los órganos sin ayuda.", "¡Eres un experto del cuerpo!"),
    { tipo: "cuerpo", modo: "tocar", parte: "pies", q: "Toca: pies", nv: 3 }
  ];

  /* ---- Cuerpo y órganos para adolescentes y adultos (como una lámina de ciencias) ---- */
  A.BANCOS.organos = () => [
    colocar("cuerpo", CUERPO, 1, true, "Arma el cuerpo humano: cabeza, tronco y extremidades.", "Cuerpo completo."),
    colocar("organos", ORG_T1, 1, true, "Órganos del pecho y la cabeza: ponlos en su lugar.", "Ya conoces los órganos del pecho."),
    colocar("organos", ORG_T2, 2, true, "Órganos del abdomen: ponlos en su lugar.", "Ya conoces los órganos del abdomen."),
    { tipo: "cuerpo", modo: "etiquetar", partes: ["hombros", "codos", "munecas", "rodillas", "tobillos", "cuello"], q: "Articulaciones: lleva cada nombre a su número.", nv: 2 },
    colocar("organos", ORG_TODOS, 3, false, "Todos los órganos, sin sombras de ayuda.", "Conoces el interior del cuerpo."),
    { tipo: "cuerpo", modo: "etiquetar", partes: ["cabeza", "cuello", "pecho", "barriga", "cadera", "codos", "rodillas", "tobillos"], q: "Partes del cuerpo: lleva cada nombre a su número.", nv: 3 }
  ];

  /* ---- Higiene paso a paso ---- */
  const P = (tipo, herr, zona, t, explica, extra) => Object.assign({ tipo, herr, zona, t, explica }, extra || {});
  const DIENTES = (nv) => {
    const pasos = [
      P("arrastrar", "pasta", "cepillo", "Pon pasta en el cepillo.", { n: "La pasta dental limpia y protege tus dientes. Usa solo un poquito, como una arveja.", t: "La pasta dental tiene flúor, que hace más fuertes los dientes y evita las caries. Basta con una cantidad del tamaño de una arveja." }, { estado: "con-pasta", donde: "Ponla encima del cepillo." }),
      P("arrastrar", "cepillo", "boca", "Lleva el cepillo a la boca.", { n: "¡Listo para cepillar!", t: "Cepilla con movimientos suaves, de la encía hacia el diente, por delante y por detrás." }, { estado: "cepillo-boca", donde: "Llévalo a la boca." }),
      P("frotar", "cepillo", "boca", "Cepilla los dientes: frota de un lado a otro.", { n: "¡Se fueron los bichitos! Cepillarte quita la comida y evita las caries.", t: "Cepillarte quita los restos de comida y las bacterias. Así evitas caries, mal aliento y dolor de muelas. Hazlo después de cada comida, unos dos minutos." }, { estado: "limpio", espuma: true, veces: nv === 1 ? 4 : 6 })
    ];
    if (nv >= 2) pasos.push(P("arrastrar", "vaso", "boca", "Enjuágate con el vaso de agua.", { n: "El agua saca la pasta. ¡Dientes brillantes!", t: "Escupe la pasta y enjuaga tu boca. Luego lava tu cepillo y guárdalo: es personal y se cambia cada tres meses." }, { estado: "brillante enjuagado", quita: "cepillo-boca", donde: "Llévalo a la boca." }));
    return { tipo: "higiene", escena: "dientes", pasos, nv, q: "Cepillo mis dientes", fin: "¡Dientes limpios!" };
  };
  const MANOS = (nv) => {
    const pasos = [
      P("tocar", null, "cano", "Abre el caño: toca la llave roja.", { n: "Primero mojamos las manos con agua.", t: "Moja tus manos con agua limpia." }, { estado: "agua" }),
      P("arrastrar", "jabon", "manos", "Pon jabón en las manos.", { n: "El jabón atrapa los microbios.", t: "El jabón atrapa la grasa y los microbios que no se ven a simple vista." }, { donde: "Ponlo en las manos." }),
      P("frotar", null, "manos", "Frota las manos: palmas, dedos y uñas.", { n: "¡Frota, frota! Así se van los microbios.", t: "Frota por lo menos 20 segundos: palmas, dorso, entre los dedos y las uñas. Así evitas enfermedades como la diarrea y la gripe." }, { estado: "limpio", espuma: true, veces: nv === 1 ? 4 : 6 }),
      P("tocar", null, "agua", "Enjuaga: toca el chorro de agua.", { n: "El agua se lleva el jabón y los microbios.", t: "Enjuaga bien hasta que no quede jabón." }, { estado: "enjuagado" })
    ];
    if (nv >= 3) pasos.push(P("tocar", null, "cano", "Cierra el caño.", { n: "Cerramos el caño para cuidar el agua.", t: "Cierra el caño: el agua es valiosa y no hay que desperdiciarla." }, { quita: "agua" }));
    if (nv >= 2) pasos.push(P("arrastrar", "toalla", "manos", "Sécate con la toalla.", { n: "¡Manos limpias y secas!", t: "Sécate con una toalla limpia. Las manos mojadas juntan microbios más fácil." }, { estado: "brillante", donde: "Llévala a las manos." }));
    return { tipo: "higiene", escena: "manos", pasos, nv, q: "Me lavo las manos", fin: "¡Manos limpias!" };
  };
  const DUCHA = (nv, grande) => {
    const pasos = [
      P("tocar", null, "ducha", "Abre la ducha: tócala.", { n: "Abrimos la ducha. Revisa que el agua no queme.", t: "Abre la ducha y prueba la temperatura con la mano antes de entrar." }, { estado: "agua" }),
      P("arrastrar", "champu", "cabello", "Pon champú en el cabello.", { n: "El champú limpia el cabello.", t: "El champú quita la grasa y la suciedad del cabello y del cuero cabelludo." }, { donde: "Ponlo en el cabello." }),
      P("frotar", null, "cabello", "Frota el cabello con las manos.", { n: "¡Mucha espuma! El cabello queda limpio.", t: "Masajea con las yemas de los dedos, no con las uñas." }, { espuma: true, veces: 4 })
    ];
    if (nv >= 2) pasos.push(
      P("arrastrar", "jabon", "cuerpo", "Pon jabón en el cuerpo.", { n: "El jabón limpia todo el cuerpo.", t: "Lava todo el cuerpo: cuello, axilas, partes íntimas y pies. Así evitas el mal olor y las infecciones." }, { donde: "Ponlo en el cuerpo." }),
      P("frotar", null, "cuerpo", "Frota el cuerpo.", { n: "¡Limpio y oloroso!", t: "Frota sin apuro. La piel limpia se mantiene sana." }, { espuma: true, veces: 4 }));
    pasos.push(P("tocar", null, "agua", "Enjuágate: toca el agua.", { n: "El agua se lleva toda la espuma.", t: "Enjuaga bien: el jabón que queda puede irritar la piel." }, { estado: "enjuagado" }));
    if (nv >= 2) pasos.push(P("arrastrar", "toalla", "cuerpo", "Sécate con la toalla.", { n: "¡Limpio y fresco!", t: "Sécate bien, también entre los dedos de los pies, para evitar hongos." }, { estado: "toalla", quita: "agua", donde: "Llévala al cuerpo." }));
    if (grande) pasos.push(P("arrastrar", "desodorante", "axila", "Usa desodorante en las axilas.", { n: "El desodorante evita el mal olor.", t: "Desde la adolescencia sudamos más. El desodorante en las axilas, después del baño, evita el mal olor durante el día." }, { estado: "brillante", donde: "Ponlo en la axila, debajo del brazo." }));
    return { tipo: "higiene", escena: "ducha", pasos, nv, q: "Me baño", fin: "¡Limpio y fresco!" };
  };
  const PEINARSE = (nv) => ({ tipo: "higiene", escena: "peinarse", nv, q: "Me peino", fin: "¡Qué bien peinado!", pasos: [
    P("arrastrar", "peine", "cabello", "Lleva el peine al cabello.", { n: "El peine desenreda el cabello.", t: "Usa tu propio peine. No se comparte, así se evitan los piojos." }, { donde: "Llévalo al cabello." }),
    P("frotar", "peine", "cabello", "Peina: mueve el peine por el cabello.", { n: "¡Listo! Peinarse ayuda a verse bien.", t: "Peinarte desenreda el cabello y te ayuda a verte ordenado para salir, estudiar o trabajar." }, { quita: "pelo-mal", estado: "brillante", veces: 4 })
  ] });

  A.BANCOS.aseo = (g) => g === "ninos"
    ? [DIENTES(1), MANOS(1), DUCHA(1), PEINARSE(1), DIENTES(2), MANOS(2), DUCHA(2), DIENTES(3), MANOS(3), DUCHA(3)]
    : [DIENTES(2), MANOS(2), DUCHA(2, true), PEINARSE(2), DIENTES(3), MANOS(3), DUCHA(3, true)];
})();

/* ---- Viaje por mi cuerpo: sistemas con silueta, nombres y líneas (en orden, cada vez más difícil) ---- */
(function () {
  "use strict";
  const A = window.A;
  const S = (sistema, chip, organos, nv, guia, q, fin, extra) => Object.assign({ tipo: "sistema", modo: "colocar", sistema, chip, organos, nv, guia, q, fin }, extra || {});
  const R = (ruta, chip, organos, nv) => ({ tipo: "sistema", modo: "recorrido", ruta, chip, organos, nv, q: ruta === "comida" ? "¿Por dónde pasa la comida? Toca los órganos en orden." : "¿Por dónde entra el aire? Toca en orden." });
  const DIG_N = ["boca", "esofago", "estomago", "intestino_delgado"];
  const DIG_N2 = ["boca", "esofago", "estomago", "higado", "intestino_delgado", "intestino_grueso"];
  const DIG = ["boca", "esofago", "estomago", "higado", "vesicula", "pancreas", "intestino_delgado", "intestino_grueso"];
  const RESP = ["nariz", "traquea", "pulmones", "diafragma"];
  A.BANCOS.sistemas = (g) => g === "ninos" ? [
    S("digestivo", "🍎 Sistema digestivo", DIG_N, 1, true, "¿Adónde va la comida? Arrastra cada órgano a su nombre.", "¡Armaste el camino de la comida!"),
    R("comida", "🍎 El viaje de la comida", ["boca", "esofago", "estomago", "intestino_delgado", "intestino_grueso"], 1),
    S("respiratorio", "💨 Sistema respiratorio", ["nariz", "traquea", "pulmones"], 2, true, "¿Por dónde respiramos? Pon cada órgano en su lugar.", "¡Ya sabes cómo respiras!"),
    R("aire", "💨 El viaje del aire", ["nariz", "traquea", "pulmones"], 2),
    S("circulatorio", "❤️ Corazón y sangre", ["corazon", "arterias", "venas"], 2, true, "Pon el corazón y los caminos de la sangre.", "¡Tu corazón late fuerte!"),
    S("nervioso", "🧠 Cerebro y nervios", ["cerebro", "medula", "nervios"], 3, true, "Pon el cerebro y sus mensajeros.", "¡Qué buena memoria!"),
    S("digestivo", "🍎 Sistema digestivo", DIG_N2, 3, false, "Sin ayudas: pon cada órgano dentro del cuerpo.", "¡Eres un experto del cuerpo!")
  ] : [
    S("digestivo", "Sistema digestivo", DIG, 1, true, "Sistema digestivo: arrastra cada órgano a su nombre.", "Completaste el sistema digestivo."),
    R("comida", "El recorrido de la comida", ["boca", "esofago", "estomago", "intestino_delgado", "intestino_grueso"], 1),
    S("respiratorio", "Sistema respiratorio", RESP, 2, true, "Sistema respiratorio: coloca cada órgano.", "Completaste el sistema respiratorio."),
    R("aire", "El recorrido del aire", ["nariz", "traquea", "pulmones"], 2),
    S("circulatorio", "Sistema circulatorio", ["corazon", "arterias", "venas"], 2, true, "Sistema circulatorio: corazón, arterias y venas.", "Completaste el sistema circulatorio."),
    S("nervioso", "Sistema nervioso", ["cerebro", "medula", "nervios"], 2, true, "Sistema nervioso: coloca cada parte.", "Completaste el sistema nervioso."),
    S("urinario", "Sistema urinario", ["rinones", "vejiga"], 3, true, "Sistema urinario: riñones y vejiga.", "Completaste el sistema urinario."),
    S("respiratorio", "Sistema respiratorio", RESP, 3, false, "Sin líneas de ayuda: pon cada órgano en el cuerpo.", "Lo hiciste sin ayuda."),
    S("digestivo", "Sistema digestivo", DIG, 3, false, "Sin líneas de ayuda: pon los 8 órganos en el cuerpo.", "Dominas el sistema digestivo.")
  ];
})();

/* ---- Explora la Tierra 3D (adolescentes): misiones en orden, cada vez más difíciles ---- */
(function () {
  "use strict";
  const A = window.A;
  A.BANCOS.tierra = () => [
    { tipo: "tierra", mision: "continentes", nv: 1, cuantos: 3, q: "Misión 1: gira el planeta y encuentra los continentes." },
    { tipo: "tierra", mision: "capas", nv: 1, guia: true, q: "Misión 2: abre la Tierra y pon el nombre de cada capa." },
    { tipo: "tierra", mision: "diaNoche", nv: 2, q: "Misión 3: gira la Tierra para que en el Perú sea de día o de noche." },
    { tipo: "tierra", mision: "oceanos", nv: 2, cuantos: 4, q: "Misión 4: encuentra los océanos." },
    { tipo: "tierra", mision: "continentes", nv: 2, cuantos: 6, q: "Misión 5: encuentra todos los continentes." },
    { tipo: "tierra", mision: "capas", nv: 3, guia: false, q: "Misión 6: capas de la Tierra, sin ayuda." },
    { tipo: "tierra", mision: "oceanos", nv: 3, cuantos: 5, sinAyuda: true, q: "Misión 7: los cinco océanos, sin ayuda." },
    { tipo: "tierra", mision: "continentes", nv: 3, cuantos: 7, sinAyuda: true, q: "Misión final: los siete continentes, sin ayuda." }
  ];
})();

/* ---- Calle 3D: 3 niveles. Cada usuario hace misiones distintas que no se repiten ---- */
(function () {
  "use strict";
  const A = window.A;
  A.BANCOS.calle3d = () => [1, 2, 3].flatMap((nv) => Array.from({ length: 12 }, (_, i) => ({
    tipo: "calle3d", nv, clave: "c3-" + nv + "-" + i,
    q: ["", "Cruza la calle con el semáforo y llega a tu destino.", "Hay dos cruces: uno con semáforo y otro sin semáforo. Llega a tu destino.", "Una avenida grande con mucho tráfico. Cruza con cuidado."][nv]
  })));
})();
