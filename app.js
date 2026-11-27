/* ============================================================================
   CONFIGURACIÓN CENTRAL DE CONTENIDOS Y MULTIMEDIA
   ============================================================================ */
const ARCHIVE_DATA = {
  audioFiles: {
    portada: "",
    lluvia: "",
    ausencia: "",
    otro: "",
    cierre: ""
  },

  portada: {
    meta: "EXPEDIENTE 04 // RECONSTRUCCIÓN",
    title: "Una historia ajena",
    subtitle: "Reconstrucción fragmentaria de una vida a partir de quienes esperaron, se marcharon o dejaron algo atrás.",
    note: ""
  },

  lluvia: {
    lead: "Antes de la universidad bastaron unas tardes de conversación, partidos de fútbol y series de anime para sellar una amistad breve pero persistente.",
    prose: [
      "Quienes los vieron juntos en aquellos años coinciden en que compartieron poco tiempo, pero construyeron una cercanía inmediata. Después vinieron años de distancia: carreras distintas, ciudades distintas y silencios prolongados.",
      "Antonio estudió arquitectura. Cuando decidió regresar a Bogotá para iniciar una nueva etapa, retomaron el contacto. El protagonista organizó una reunión en su casa para recibirlo.",
      "Esa noche llovía sobre la ciudad. Durante el trayecto hacia su casa sufrió un accidente automovilístico que lo dejó inconsciente durante casi dos años."
    ],
    photos: [
      {
        code: "01",
        title: "Cancha de barrio",
        hint: "",
        imageUrl: "imgfoto-01.jpg",
        detail: "Fotografía previa al ingreso a la universidad. Conservada entre las pertenencias familiares."
      },
      {
        code: "02",
        title: "Antes de la distancia",
        hint: "",
        imageUrl: "imgfoto-02.jpg",
        detail: "Último registro previo a que sus caminos se separaran durante varios años."
      },
      {
        code: "03",
        title: "Objetos anteriores",
        hint: "",
        imageUrl: "imgfoto-03.jpg",
        detail: "Pertenencias previas al accidente, sin relación alguna con la arquitectura."
      }
    ],
    facebookMessages: [
      { sender: "Antonio", side: "left", time: "21:14", text: "Ya compré el tiquete. En dos semanas vuelvo a Bogotá a empezar de cero." },
      { sender: "Protagonista", side: "right", time: "21:18", text: "Por fin. Cuando llegues armamos algo en la casa para recibirte." },
      { sender: "Antonio", side: "left", time: "21:20", text: "Hecho. Llevo años pensando en montar mi propia empresa allá." },
      { sender: "Protagonista", side: "right", time: "21:23", text: "Avísame el viernes cuando aterrices. Paso por unas cosas y nos vemos en la noche." },
      { sender: "Antonio", side: "left", time: "Viernes, 18:42", text: "Ya voy saliendo para tu casa. Está lloviendo durísimo, ten cuidado en la vía." }
    ],
    fbNote: "Última conversación registrada.",
    highway: {
      imageUrl: "imgcarretera-lluvia.jpg",
      title: "Noche del accidente",
      desc: "Asfalto húmedo durante el trayecto hacia la casa."
    }
  },

  ausencia: {
    lead: "Durante casi dos años, la vida del protagonista transcurrió inmóvil mientras afuera las personas cercanas cambiaban de lugar.",
    prose: [
      "El tiempo en una habitación de hospital se mide en turnos y presencias que se sostienen o se retiran. Cada testigo experimentó esa ausencia según lo que pudo acompañar.",
      "Su padre permaneció junto a él. Su novia dejó de visitarlo con el paso de los meses. Antonio regresó a Bogotá, inició su empresa de arquitectura y comenzó a visitarlo con frecuencia."
    ],
    timeline: [
      {
        date: "MES 01",
        label: "Ingreso",
        title: "Primeras semanas tras el accidente",
        body: "Permanece inconsciente. Su padre se instala junto a la cama; su novia acude de manera constante al inicio."
      },
      {
        date: "MES 05",
        label: "La empresa",
        title: "Regreso definitivo de Antonio a Bogotá",
        body: "Antonio abre su empresa de arquitectura y comienza a pasar por el hospital entre reuniones y jornadas de trabajo."
      },
      {
        date: "MES 11",
        label: "Distancia",
        title: "Ausencia en el registro",
        body: "Las visitas de su novia disminuyen hasta detenerse por completo."
      },
      {
        date: "MES 18",
        label: "Inversión",
        title: "Señales y deterioro",
        body: "El protagonista comienza a mostrar leves señales de recuperación. Al mismo tiempo, Antonio empieza a deteriorarse físicamente."
      },
      {
        date: "MES 23",
        label: "El día",
        title: "Despertar y muerte",
        body: "El día en que el protagonista despierta, Antonio muere."
      }
    ],
    testimonies: [
      {
        author: "El padre",
        role: "El hospital",
        quote: "“Yo me quedaba ahí porque no sabía hacer otra cosa. Antonio venía seguido cuando salía de su oficina; a veces se sentaba en silencio y otras veces le hablaba de los edificios que estaba diseñando.”",
        context: ""
      },
      {
        author: "La novia",
        role: "Distancia",
        quote: "“Al comienzo iba todos los días esperando que abriera los ojos. Después entendí que la espera no tenía fecha y dejé de volver.”",
        context: ""
      },
      {
        author: "Antonio",
        role: "Notas reconstruidas",
        quote: "“Le contaba cómo iba la empresa, los planos que estábamos corrigiendo y los lugares que recorría en Bogotá. Sentía que alguien debía seguir contándole cómo seguía la ciudad.”",
        context: ""
      }
    ],
    visits: [
      { period: "Meses 1 - 6", pct: 45, note: "Visitas quincenales // Inicio de empresa" },
      { period: "Meses 7 - 12", pct: 75, note: "Visitas semanales // Consolidación" },
      { period: "Meses 13 - 18", pct: 95, note: "Visitas frecuentes // Inicio de desgaste" },
      { period: "Meses 19 - 23", pct: 60, note: "Deterioro físico // Muerte al despertar" }
    ],
    docs: [
      {
        code: "DOC-09",
        title: "Registro de ingresos",
        hint: "",
        imageUrl: "imghospital-registro.jpg",
        detail: "Hojas de control con firmas repetidas del padre y de Antonio."
      },
      {
        code: "DOC-14",
        title: "Pasillo de hospitalización",
        hint: "",
        imageUrl: "imghospital-pasillo.jpg",
        detail: "Ala de cuidados intermedios durante el segundo año."
      }
    ]
  },

  otro: {
    lead: "Tras despertar y comenzar su recuperación, quienes lo rodeaban empezaron a notar conocimientos, recuerdos y habilidades que parecían pertenecer a Antonio.",
    prose: [
      "Al recuperarse, el protagonista no volvió exactamente al mismo punto previo al accidente. Su padre y la hermana de Antonio comenzaron a observar detalles difíciles de explicar.",
      "Reconocía lugares que nunca había visitado, interpretaba planos arquitectónicos sin haberlos estudiado y terminó involucrándose en la empresa que su amigo había dejado en marcha."
    ],
    testimonies: [
      {
        author: "Hermana de Antonio",
        role: "El estudio",
        quote: "“Entró a la oficina como si ya hubiera trabajado allí años. Se detuvo frente a los planos de un proyecto inconcluso y señaló un problema de estructura con las mismas palabras que usaba mi hermano.”",
        context: ""
      },
      {
        author: "El padre",
        role: "El regreso a casa",
        quote: "“Antes del accidente no sabía distinguir un plano de un mapa. Ahora pasa horas revisando medidas y comenta calles de la ciudad en las que jamás estuvo.”",
        context: ""
      }
    ],
    blueprints: [
      {
        label: "ZONA A // ORIENTACIÓN",
        title: "Observación sobre luz natural",
        desc: "Indicó que la fachada recibiría poca luz en la tarde, coincidiendo con una anotación previa de Antonio."
      },
      {
        label: "ZONA B // ESTRUCTURA",
        title: "Lectura espontánea de planos",
        desc: "Interpretó escalas y ejes estructurales frente al equipo del estudio sin formación previa."
      },
      {
        label: "ZONA C // CONTINUIDAD",
        title: "Vinculación con la empresa",
        desc: "A partir de estos proyectos, asumió un rol activo en la continuidad de la empresa de Antonio."
      }
    ],
    objects: [
      {
        tag: "01",
        name: "Escalímetro metálico",
        note: "Lo tomó por la escala exacta sin comprobar la numeración, un hábito cotidiano de Antonio."
      },
      {
        tag: "02",
        name: "Llaves del estudio",
        note: "Identificó la llave del archivo principal en su primera visita a la oficina."
      },
      {
        tag: "03",
        name: "Libreta de obra",
        note: "Reconoció el nombre de un cliente al ver un boceto sin título en las últimas páginas."
      }
    ],
    places: [
      {
        code: "BOGOTÁ",
        title: "Esquina cercana a la empresa",
        hint: "",
        imageUrl: "imglugar-cafe.jpg",
        detail: "Reconoció un café inaugurado mientras él aún permanecía inconsciente en el hospital."
      },
      {
        code: "PROYECTO",
        title: "Terreno de obra pendiente",
        hint: "",
        imageUrl: "imglugar-lote.jpg",
        detail: "Describió el desnivel del lote antes de llegar al sitio."
      }
    ]
  },

  cierre: {
    prose: [
      "Ninguno de los documentos reunidos confirma si el protagonista recibió los recuerdos de Antonio, si existió algún vínculo inexplicable entre ambos o si todo responde a las consecuencias del accidente.",
      "Queda únicamente el rastro de una vida reconstruida a través de las miradas ajenas."
    ],
    question: "Si la memoria que sostiene nuestros pasos pertenece a otra vida, ¿quién es el que continúa caminando?",
    note: ""
  }
};

/* ============================================================================
   MOTOR DE AUDIO AMBIENTAL
   ============================================================================ */
const SoundManager = (() => {
  let audioCtx = null;
  let activeNodes = [];
  let isPlaying = false;
  let currentChapter = "portada";
  const audioEl = document.getElementById("ambientAudioEl");
  const toggleBtn = document.getElementById("audioToggleBtn");
  const labelEl = document.getElementById("audioLabel");

  function stopProcedural() {
    activeNodes.forEach(node => {
      try { node.stop && node.stop(); } catch (e) {}
      try { node.disconnect && node.disconnect(); } catch (e) {}
    });
    activeNodes = [];
  }

  function createNoiseBuffer(ctx, seconds = 3) {
    const bufferSize = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = data[i];
    }
    return buffer;
  }

  function startProcedural(chapter) {
    stopProcedural();
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();

    const masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.14;
    masterGain.connect(audioCtx.destination);
    activeNodes.push(masterGain);

    if (chapter === "lluvia") {
      const src = audioCtx.createBufferSource();
      src.buffer = createNoiseBuffer(audioCtx, 4);
      src.loop = true;
      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 950;
      filter.Q.value = 0.55;
      src.connect(filter);
      filter.connect(masterGain);
      src.start();
      activeNodes.push(src, filter);
    } else if (chapter === "ausencia") {
      const osc = audioCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = 62;
      const oscGain = audioCtx.createGain();
      oscGain.gain.value = 0.08;
      const air = audioCtx.createBufferSource();
      air.buffer = createNoiseBuffer(audioCtx, 3);
      air.loop = true;
      const lowpass = audioCtx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 260;
      osc.connect(oscGain);
      oscGain.connect(masterGain);
      air.connect(lowpass);
      lowpass.connect(masterGain);
      osc.start();
      air.start();
      activeNodes.push(osc, oscGain, air, lowpass);
    } else {
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      osc1.frequency.value = 110;
      osc2.frequency.value = 164.8;
      const g = audioCtx.createGain();
      g.gain.value = 0.05;
      osc1.connect(g);
      osc2.connect(g);
      g.connect(masterGain);
      osc1.start();
      osc2.start();
      activeNodes.push(osc1, osc2, g);
    }
  }

  function playCurrent() {
    const file = ARCHIVE_DATA.audioFiles[currentChapter];
    if (file) {
      stopProcedural();
      if (audioEl.getAttribute("src") !== file) audioEl.src = file;
      audioEl.volume = 0.45;
      audioEl.play().catch(() => {});
    } else {
      audioEl.pause();
      startProcedural(currentChapter);
    }
    isPlaying = true;
    toggleBtn.classList.add("playing");
    labelEl.textContent = "Audio: Activo";
  }

  function pause() {
    audioEl.pause();
    stopProcedural();
    isPlaying = false;
    toggleBtn.classList.remove("playing");
    labelEl.textContent = "Audio: Pausa";
  }

  toggleBtn.addEventListener("click", () => (isPlaying ? pause() : playCurrent()));

  return {
    setChapter(chapter) {
      currentChapter = chapter;
      if (isPlaying) playCurrent();
    }
  };
})();

/* ============================================================================
   RENDERIZADO E INTERACTIVIDAD
   ============================================================================ */
function createMediaHTML(item) {
  if (item.imageUrl) {
    return `<img src="${item.imageUrl}" alt="${item.title || ""}" onerror="this.style.display='none'">`;
  }
  return `<div class="photo-placeholder"></div>`;
}

function createPhotoCard(item) {
  const btn = document.createElement("button");
  btn.className = "photo-card";
  btn.innerHTML = `
    <div class="photo-frame">${createMediaHTML(item)}</div>
    ${(item.code || item.title || item.hint) ? `
      <div class="photo-caption">
        ${item.code ? `<span class="code">${item.code}</span>` : ""}
        ${item.title ? `<span class="title">${item.title}</span>` : ""}
        ${item.hint ? `<span class="hint">${item.hint}</span>` : ""}
      </div>
    ` : ""}
  `;
  btn.addEventListener("click", () => openModal(item));
  return btn;
}

function openModal(item) {
  const codeEl = document.getElementById("modal-code");
  const titleEl = document.getElementById("modal-title");
  const descEl = document.getElementById("modal-desc");

  codeEl.textContent = item.code || "";
  codeEl.style.display = item.code ? "block" : "none";

  document.getElementById("modal-media").innerHTML = createMediaHTML(item);

  titleEl.textContent = item.title || "";
  titleEl.style.display = item.title ? "block" : "none";

  descEl.textContent = item.detail || "";
  descEl.style.display = item.detail ? "block" : "none";

  document.getElementById("archiveModal").classList.add("open");
}

function closeModal() {
  document.getElementById("archiveModal").classList.remove("open");
}

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("archiveModal").addEventListener("click", e => {
  if (e.target.id === "archiveModal") closeModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

function setupTestimonies(tabsId, panelId, list) {
  const tabsEl = document.getElementById(tabsId);
  const panelEl = document.getElementById(panelId);

  function renderPanel(idx) {
    const t = list[idx];
    panelEl.innerHTML = `
      <span class="archive-meta">${t.author}${t.role ? ` — ${t.role}` : ""}</span>
      <p class="testimony-quote">${t.quote}</p>
      ${t.context ? `<p class="testimony-context">${t.context}</p>` : ""}
    `;
  }

  list.forEach((t, idx) => {
    const btn = document.createElement("button");
    btn.className = `tab-btn ${idx === 0 ? "active" : ""}`;
    btn.textContent = t.author;
    btn.addEventListener("click", () => {
      tabsEl.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderPanel(idx);
    });
    tabsEl.appendChild(btn);
  });

  renderPanel(0);
}

function renderAll() {
  document.getElementById("cover-meta").textContent = ARCHIVE_DATA.portada.meta;
  document.getElementById("cover-title").textContent = ARCHIVE_DATA.portada.title;
  document.getElementById("cover-subtitle").textContent = ARCHIVE_DATA.portada.subtitle;
  const coverNoteEl = document.getElementById("cover-note");
  coverNoteEl.textContent = ARCHIVE_DATA.portada.note || "";
  coverNoteEl.style.display = ARCHIVE_DATA.portada.note ? "block" : "none";

  document.getElementById("lluvia-lead").textContent = ARCHIVE_DATA.lluvia.lead;
  document.getElementById("lluvia-prose").innerHTML = ARCHIVE_DATA.lluvia.prose.map(p => `<p>${p}</p>`).join("");

  const lluviaPhotosEl = document.getElementById("lluvia-photos");
  ARCHIVE_DATA.lluvia.photos.forEach(item => lluviaPhotosEl.appendChild(createPhotoCard(item)));

  const fbMessagesEl = document.getElementById("fb-messages");
  const fbCounterEl = document.getElementById("fb-counter");
  const fbNextBtn = document.getElementById("fb-next-btn");
  document.getElementById("fb-archivist-note").textContent = ARCHIVE_DATA.lluvia.fbNote;

  ARCHIVE_DATA.lluvia.facebookMessages.forEach((msg, idx) => {
    const div = document.createElement("div");
    div.className = `fb-msg ${msg.side} ${idx === 0 ? "shown" : ""}`;
    div.innerHTML = `<span class="sender">${msg.sender}</span><div>${msg.text}</div><span class="time">${msg.time}</span>`;
    fbMessagesEl.appendChild(div);
  });

  let fbRevealed = 1;
  const totalFb = ARCHIVE_DATA.lluvia.facebookMessages.length;
  fbCounterEl.textContent = `1 de ${totalFb} mensajes`;

  fbNextBtn.addEventListener("click", () => {
    const nodes = fbMessagesEl.querySelectorAll(".fb-msg");
    if (fbRevealed < totalFb) {
      nodes[fbRevealed].classList.add("shown");
      fbRevealed++;
      fbCounterEl.textContent = `${fbRevealed} de ${totalFb} mensajes`;
      if (fbRevealed === totalFb) fbNextBtn.textContent = "Reiniciar conversación";
    } else {
      nodes.forEach((n, i) => n.classList.toggle("shown", i === 0));
      fbRevealed = 1;
      fbCounterEl.textContent = `1 de ${totalFb} mensajes`;
      fbNextBtn.textContent = "Revelar siguiente mensaje";
    }
  });

  const highwayBanner = document.getElementById("lluvia-highway");
  if (ARCHIVE_DATA.lluvia.highway.imageUrl) {
    const img = document.createElement("img");
    img.src = ARCHIVE_DATA.lluvia.highway.imageUrl;
    img.alt = "Carretera nocturna bajo la lluvia";
    img.onerror = function() { this.style.display = "none"; };
    highwayBanner.prepend(img);
  }
  document.getElementById("highway-title").textContent = ARCHIVE_DATA.lluvia.highway.title;
  document.getElementById("highway-desc").textContent = ARCHIVE_DATA.lluvia.highway.desc;

  document.getElementById("ausencia-lead").textContent = ARCHIVE_DATA.ausencia.lead;
  document.getElementById("ausencia-prose").innerHTML = ARCHIVE_DATA.ausencia.prose.map(p => `<p>${p}</p>`).join("");

  const timelineNodesEl = document.getElementById("ausencia-timeline-nodes");
  const timelineDetailEl = document.getElementById("ausencia-timeline-detail");

  function renderTimelineDetail(index) {
    const item = ARCHIVE_DATA.ausencia.timeline[index];
    timelineDetailEl.innerHTML = `
      <span class="archive-meta">${item.date}</span>
      <h3 style="font-size: 1.55rem; margin-bottom: 0.6rem;">${item.title}</h3>
      <p style="color: var(--text-secondary);">${item.body}</p>
    `;
  }

  ARCHIVE_DATA.ausencia.timeline.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.className = `timeline-node ${idx === 0 ? "active" : ""}`;
    btn.innerHTML = `<span class="date">${item.date}</span><span class="label">${item.label}</span>`;
    btn.addEventListener("click", () => {
      timelineNodesEl.querySelectorAll(".timeline-node").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderTimelineDetail(idx);
    });
    timelineNodesEl.appendChild(btn);
  });
  renderTimelineDetail(0);

  setupTestimonies("ausencia-tabs", "ausencia-testimony-panel", ARCHIVE_DATA.ausencia.testimonies);

  const visitsEl = document.getElementById("antonio-visits-chart");
  ARCHIVE_DATA.ausencia.visits.forEach(v => {
    const row = document.createElement("div");
    row.className = "visit-row";
    row.innerHTML = `
      <span style="color: var(--text-primary);">${v.period}</span>
      <div class="visit-bar-wrap"><div class="visit-bar" style="width: ${v.pct}%;"></div></div>
      <span style="color: var(--text-muted);">${v.note}</span>
    `;
    visitsEl.appendChild(row);
  });

  const docsEl = document.getElementById("ausencia-docs");
  ARCHIVE_DATA.ausencia.docs.forEach(item => docsEl.appendChild(createPhotoCard(item)));

  document.getElementById("otro-lead").textContent = ARCHIVE_DATA.otro.lead;
  document.getElementById("otro-prose").innerHTML = ARCHIVE_DATA.otro.prose.map(p => `<p>${p}</p>`).join("");
  setupTestimonies("otro-tabs", "otro-testimony-panel", ARCHIVE_DATA.otro.testimonies);

  const bpInfoEl = document.getElementById("blueprint-info");
  const hotspots = document.querySelectorAll(".hotspot-btn");

  function renderBlueprintInfo(idx) {
    const bp = ARCHIVE_DATA.otro.blueprints[idx];
    bpInfoEl.innerHTML = `
      <span class="archive-meta">${bp.label}</span>
      <h3 style="font-size: 1.45rem; margin-bottom: 0.6rem;">${bp.title}</h3>
      <p style="font-size: 0.92rem; color: var(--text-secondary);">${bp.desc}</p>
    `;
  }

  hotspots.forEach(h => {
    h.addEventListener("click", () => {
      hotspots.forEach(el => el.classList.remove("active"));
      h.classList.add("active");
      renderBlueprintInfo(Number(h.dataset.bp));
    });
  });
  renderBlueprintInfo(0);

  const objGrid = document.getElementById("otro-objects-grid");
  const objDetail = document.getElementById("otro-object-detail");

  function renderObjectDetail(idx) {
    const obj = ARCHIVE_DATA.otro.objects[idx];
    objDetail.innerHTML = `
      <span class="archive-meta">${obj.tag} // ${obj.name}</span>
      <p class="testimony-context" style="color: var(--text-primary); font-size: 1rem;">${obj.note}</p>
    `;
  }

  ARCHIVE_DATA.otro.objects.forEach((obj, idx) => {
    const btn = document.createElement("button");
    btn.className = `object-card ${idx === 0 ? "active" : ""}`;
    btn.innerHTML = `<span class="tag">${obj.tag}</span><span class="obj-name">${obj.name}</span>`;
    btn.addEventListener("click", () => {
      objGrid.querySelectorAll(".object-card").forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      renderObjectDetail(idx);
    });
    objGrid.appendChild(btn);
  });
  renderObjectDetail(0);

  const placesEl = document.getElementById("otro-places");
  ARCHIVE_DATA.otro.places.forEach(item => placesEl.appendChild(createPhotoCard(item)));

  document.getElementById("cierre-prose").innerHTML = ARCHIVE_DATA.cierre.prose.map(p => `<p>${p}</p>`).join("");
  document.getElementById("cierre-question").textContent = ARCHIVE_DATA.cierre.question;
  const cierreNoteEl = document.getElementById("cierre-note");
  cierreNoteEl.textContent = ARCHIVE_DATA.cierre.note || "";
  cierreNoteEl.style.display = ARCHIVE_DATA.cierre.note ? "block" : "none";
}

/* ============================================================================
   NAVEGACIÓN ENTRE VISTAS
   ============================================================================ */
function navigateTo(viewName) {
  document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active", "visible"));
  const target = document.getElementById(`view-${viewName}`);
  if (!target) return;

  target.classList.add("active");
  requestAnimationFrame(() => target.classList.add("visible"));

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.go === viewName);
  });

  SoundManager.setChapter(viewName);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", e => {
  const trigger = e.target.closest("[data-go]");
  if (trigger) navigateTo(trigger.dataset.go);
});

renderAll();