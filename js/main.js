const ICONS = {
  home: '<path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" />',
  users: '<circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v1" />',
  droplet: '<path d="M12 2S5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13Z" />',
  share: '<circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" />',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5M12 7v5l3 2" />',
  shield: '<path d="M12 3 4 6v5c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6l-8-3Z" /><path d="M9 12h6M12 9v6" />',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />',
  sync: '<path d="M20 7h-5V2M4 17h5v5" /><path d="M5.7 8A7 7 0 0 1 18 5l2 2M18.3 16A7 7 0 0 1 6 19l-2-2" />',
  settings: '<circle cx="12" cy="12" r="3" /><path d="M19.4 15a2 2 0 0 0 .4 2.2l.1.1-2.6 2.6-.1-.1a2 2 0 0 0-2.2-.4 2 2 0 0 0-1.2 1.8V21h-3.6v-.2A2 2 0 0 0 9 19a2 2 0 0 0-2.2.4l-.1.1-2.6-2.6.1-.1a2 2 0 0 0 .4-2.2A2 2 0 0 0 2.8 13H2v-3h.8A2 2 0 0 0 4.6 8.4a2 2 0 0 0-.4-2.2l-.1-.1 2.6-2.6.1.1A2 2 0 0 0 9 4a2 2 0 0 0 1.2-1.8V2h3.6v.2A2 2 0 0 0 15 4a2 2 0 0 0 2.2-.4l.1-.1 2.6 2.6-.1.1a2 2 0 0 0-.4 2.2 2 2 0 0 0 1.8 1.6h.8v3h-.8a2 2 0 0 0-1.8 2Z" />',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />',
  gauge: '<path d="M4 17a9 9 0 1 1 16 0" /><path d="m12 13 4-4M7 17h10" />',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="M22 2 11 13" />',
  arrow: '<path d="m15 18-6-6 6-6" />',
  menu: '<path d="M4 7h16M4 12h16M4 17h16" />',
  logout: '<path d="M10 17l5-5-5-5M15 12H3M14 3h6v18h-6" />',
  wifi: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" /><circle cx="12" cy="20" r="1" />',
  offline: '<path d="m3 3 18 18M8.5 16a5 5 0 0 1 4.8-1.3M5 12.5a10 10 0 0 1 3-2M14 10.2a10 10 0 0 1 5 2.3" />',
  check: '<path d="m5 12 4 4L19 6" />',
  plus: '<path d="M12 5v14M5 12h14" />',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />',
  alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" /><path d="M12 9v4M12 17h.01" />',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3" />',
  x: '<path d="M18 6 6 18M6 6l12 12" />',
  "message-circle": '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />',
};

function icon(name, size = 20) {
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || '') + '</svg>';
}

const state = {
  mode: "web",
  profile: null,
  loggedIn: false,
  accessStep: "welcome",
  screen: "dashboard",
  trail: [],
  mobileMenu: false,
  online: true,
  toast: "",
  communityName: "Comunidad Santa Rosa",
  communityCode: "SANTA-ROSA-01",
  accessError: "",
  adminProfile: null,
  water: 12450,
  capacity: 20000,
  reserve: 2350,
  reserveCapacity: 4000,
  schoolReserve: 850,
  schoolReserveCapacity: 2000,
  schoolReserveMin: 600,
  familyConsumption: 420,
  serviceConsumption: 680,
  selectedFamily: "Familia Huamán",
  searchFamily: "",
  aiApplied: false,
  previousQuotas: null,
  showAiFormula: true,
  distCustomAmount: null,
  showNewFamilyForm: false,
  supplyRequestInProgress: false,
  lastSyncedAt: "08:00 a. m.",
  assistantOpen: false,
  families: [
    { name: "Familia Huamán", person: "Luis Huamán", members: 5, quota: 520, sector: "Sector Norte" },
    { name: "Familia Quispe", person: "Rosa Quispe", members: 4, quota: 420, sector: "Sector Centro" },
    { name: "Familia Mamani", person: "Elena Mamani", members: 6, quota: 620, sector: "Sector Sur" },
    { name: "Familia Flores", person: "Daniel Flores", members: 3, quota: 320, sector: "Sector Norte" }
  ],
  movements: [
    { id: 1, date: "18 jun 2025", type: "Distribución", detail: "Familia Huamán", amount: 520, direction: "out", status: "Sincronizado" },
    { id: 2, date: "17 jun 2025", type: "Consumo esencial", detail: "Puesto de salud", amount: 180, direction: "out", status: "Sincronizado" },
    { id: 3, date: "15 jun 2025", type: "Abastecimiento", detail: "Ingreso al reservorio", amount: 8000, direction: "in", status: "Sincronizado" }
  ],
  incidents: [
    { id: 101, date: "19 jun 2025", sector: "Sector Norte", type: "Fuga en tubería matriz", severity: "Alta", reporter: "Luis Huamán", status: "En revisión" },
    { id: 102, date: "14 jun 2025", sector: "Sector Sur", type: "Válvula con goteo", severity: "Baja", reporter: "Elena Mamani", status: "Resuelto" }
  ],
  assistantMessages: [{ role: "assistant", text: "¡Hola! Soy Asistente Aqua. Puedes preguntarme por tu turno, cuota o disponibilidad del agua." }],
  notices: [
    { id: 1, tone: "blue", title: "Nueva entrega programada", body: "La distribución del Sector Norte se realizará el viernes desde las 08:00 a. m.", date: "Hoy" },
    { id: 2, tone: "green", title: "Nivel estable del reservorio", body: "La comunidad cuenta con agua para aproximadamente los próximos días, según la proyección vigente.", date: "Hoy" }
  ],
  essentialServices: [
    { id: "salud", name: "Puesto de Salud Santa Rosa", type: "Puesto de salud" },
    { id: "colegio", name: "Colegio Santa Rosa", type: "Institución educativa" }
  ]
};

const NAVS = {
  admin: [
    ["dashboard", "Inicio", "home"],
    ["families", "Familias", "users"],
    ["supply", "Abastecimiento", "droplet"],
    ["distribution", "Distribución", "share"],
    ["history", "Historial", "history"],
    ["reserve", "Reserva esencial", "shield"],
    ["incidents", "Incidencias y fugas", "alert"],
    ["projection", "Proyección y alertas", "chart"],
    ["sync", "Sincronización", "sync"],
    ["settings", "Configuración", "settings"]
  ],
  family: [
    ["family-home", "Inicio", "home"],
    ["availability", "Disponibilidad", "droplet"],
    ["quota", "Mi cuota", "gauge"],
    ["family-consumption", "Consumo", "chart"],
    ["family-history", "Historial", "history"],
    ["notices", "Avisos", "bell"],
    ["incidents", "Reportar fuga", "alert"]
  ],
  service: [
    ["service-home", "Inicio", "home"],
    ["my-reserve", "Mi reserva", "shield"],
    ["service-consumption", "Registrar consumo", "droplet"],
    ["request", "Solicitar agua", "send"],
    ["service-history", "Historial", "history"]
  ]
};

/* === MOTOR DE INTELIGENCIA ARTIFICIAL Y CÁLCULO EQUITATIVO (HU-06 y HU-10) === */
function getAiAnalysis() {
  const totalMembers = state.families.reduce(function(acc, f) { return acc + f.members; }, 0);
  const waterPct = Math.round((state.water / state.capacity) * 100);
  const dailyConsumption = Math.max(400, totalMembers * 45);
  const daysLeft = Math.max(1, Math.floor(state.water / dailyConsumption));

  let modeLabel = "Distribución Óptima";
  let safetyFactor = 0.75;
  let advice = "El reservorio mantiene un nivel saludable (" + waterPct + "%). Se sugiere asignar el 75% del agua disponible de forma proporcional a los integrantes y conservar margen de seguridad.";

  if (waterPct <= 25 || daysLeft <= 3) {
    modeLabel = "Modo Racionamiento Crítico";
    safetyFactor = 0.50;
    advice = "Alerta hídrica: quedan aprox. " + daysLeft + " día(s) de agua (" + waterPct + "%). La IA sugiere reducir la cuota semanal al 50% del disponible y solicitar cisterna en las próximas 24 horas.";
  } else if (waterPct <= 45 || daysLeft <= 5) {
    modeLabel = "Modo Preventivo";
    safetyFactor = 0.65;
    advice = "Nivel moderado (" + waterPct + "%). Se recomienda ajustar la cuota al 65% para asegurar que alcance hasta el próximo abastecimiento.";
  }

  const distributableWater = Math.round(state.water * safetyFactor);
  const perPersonQuota = totalMembers > 0 ? Math.max(20, Math.round(distributableWater / totalMembers)) : 0;

  return {
    totalMembers: totalMembers,
    waterPct: waterPct,
    dailyConsumption: dailyConsumption,
    daysLeft: daysLeft,
    modeLabel: modeLabel,
    isCritical: waterPct <= 25 || daysLeft <= 3,
    perPersonQuota: perPersonQuota,
    distributableWater: distributableWater,
    advice: advice
  };
}

function applyAiQuotas() {
  const ai = getAiAnalysis();
  state.previousQuotas = state.families.map(function(f) { return { name: f.name, quota: f.quota }; });
  state.families.forEach(function(f) {
    f.quota = f.members * ai.perPersonQuota;
  });
  state.aiApplied = true;
  state.distCustomAmount = null;
  notify("Plan IA aplicado: cuotas recalculadas a " + ai.perPersonQuota + " L/persona");
}

function undoAiQuotas() {
  if (!state.previousQuotas) return;
  state.families.forEach(function(f) {
    const prev = state.previousQuotas.find(function(p) { return p.name === f.name; });
    if (prev) f.quota = prev.quota;
  });
  state.aiApplied = false;
  state.previousQuotas = null;
  state.distCustomAmount = null;
  notify("Cambios revertidos: se restauraron las cuotas anteriores");
}

/* === HU-31: edición y actualización del padrón familiar, con historial del cambio === */
function updateFamilyMembers(familyName, delta) {
  const fam = state.families.find(function(f) { return f.name === familyName; });
  if (!fam) return;
  const next = fam.members + delta;
  if (next < 1) return notify("Una familia debe tener al menos 1 integrante");
  const previous = fam.members;
  fam.members = next;
  const ai = getAiAnalysis();
  fam.quota = fam.members * ai.perPersonQuota;
  if (!fam.memberHistory) fam.memberHistory = [];
  fam.memberHistory.unshift({ date: "Hoy", from: previous, to: next });
  notify("Padrón actualizado (" + fam.name + ": " + fam.members + " pers.) · Cuota recalculada a " + fam.quota + " L");
}

function renderAiCopilot(context) {
  const ai = getAiAnalysis();
  const famHuaman = state.families.find(function(f) { return f.name === "Familia Huamán"; }) || state.families[0];

  if (context === "family") {
    const tip = ai.isCritical
      ? "Prioriza agua para beber y cocinar. Reutiliza el agua de lavado de alimentos para limpieza."
      : "Tu cuota actual de " + famHuaman.quota + " L equivale a " + Math.round(famHuaman.quota / 7) + " L diarios para tu hogar.";
    return '<section class="ai-card ' + (ai.isCritical ? 'is-critical' : '') + '">' +
      '<div class="ai-header">' +
        '<div class="ai-title"><span class="ai-badge">' + icon("spark", 14) + ' Guía IA Familiar</span><strong>Transparencia de tu cuota</strong></div>' +
        badge(ai.modeLabel, ai.isCritical ? "red" : "blue") +
      '</div>' +
      '<p style="margin:0; font-size:13px; color:#183b54;">Tu familia tiene <strong>' + famHuaman.members + ' integrantes</strong>. Con ' + fmt(state.water) + ' L disponibles en el reservorio, la asignación justa es de <strong>' + ai.perPersonQuota + ' L por persona</strong> (' + famHuaman.quota + ' L en total).</p>' +
      '<div class="ai-explain"><strong>Recomendación personalizada:</strong> ' + tip + '</div>' +
    '</section>';
  }

  return '<section class="ai-card ' + (ai.isCritical ? 'is-critical' : '') + '">' +
    '<div class="ai-header">' +
      '<div class="ai-title"><span class="ai-badge">' + icon("spark", 14) + ' Copiloto IA · Reparto Equitativo</span><strong>' + ai.modeLabel + '</strong></div>' +
      '<button class="text-button" onclick="state.showAiFormula=!state.showAiFormula; render()">' + (state.showAiFormula ? 'Ocultar criterio' : '¿Cómo se calcula?') + '</button>' +
    '</div>' +
    '<p style="margin:0; font-size:13px; color:#183b54;">' + ai.advice + '</p>' +
    (state.showAiFormula
      ? '<div class="ai-explain"><strong>Criterio transparente (Human-AI):</strong> ' + fmt(ai.distributableWater) + ' L asignables ÷ ' + ai.totalMembers + ' integrantes activos = <strong>' + ai.perPersonQuota + ' L/persona</strong>. Duración estimada del tanque: <strong>' + ai.daysLeft + ' días</strong> (consumo proyectado: ' + fmt(ai.dailyConsumption) + ' L/día).</div>'
      : '') +
    '<div class="ai-actions">' +
      '<button class="btn-ai" onclick="applyAiQuotas()">' + icon("spark", 15) + ' Aplicar cuotas sugeridas (' + ai.perPersonQuota + ' L/pers.)</button>' +
      (state.previousQuotas ? '<button class="btn btn-secondary" style="min-height:38px; font-size:12px;" onclick="undoAiQuotas()">Deshacer cambio</button>' : '') +
      '<button class="btn btn-secondary" style="min-height:38px; font-size:12px;" onclick="go(\'distribution\')">Ajustar manualmente →</button>' +
    '</div>' +
  '</section>';
}

function escapeAssistantText(value) {
  return String(value).replace(/[&<>"']/g, function(ch) {
    if (ch === "&") return "&" + "amp;";
    if (ch === "<") return "&" + "lt;";
    if (ch === ">") return "&" + "gt;";
    if (ch === '"') return "&" + "quot;";
    return "&" + "#39;";
  });
}

function getAssistantAnswer(question) {
  const q = question.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const ai = getAiAnalysis();
  const fam = state.families.find(function(f) { return f.name === "Familia Huamán"; }) || state.families[0];

  if (/(turno|cuando|entrega|abastecimiento.*familia|me toca)/.test(q)) {
    if (state.profile === "family") {
      return "Según el calendario de demostración de AquaComunidad, la próxima entrega de la Familia Huamán está programada para el viernes. La cuota semanal registrada es de " + fmt(fam.quota) + " L. Confirma el horario con el líder comunitario, porque este prototipo no registra una hora exacta.";
    }
    return "En el perfil familiar, la próxima entrega de la Familia Huamán figura para el viernes. La cuota semanal registrada es de " + fmt(fam.quota) + " L. No hay una hora exacta disponible en los datos del prototipo.";
  }
  if (/(reservorio|agua disponible|nivel|cuanta agua|cuanto.*agua|litros.*comunidad)/.test(q)) {
    return "El reservorio comunal registra " + fmt(state.water) + " litros de " + fmt(state.capacity) + " L de capacidad (" + ai.waterPct + "%). La duración estimada calculada por el sistema es de " + ai.daysLeft + " días, según el consumo proyectado. Última medición registrada: hoy.";
  }
  if (/(cuota|asignacion|litros.*familia|mi agua)/.test(q)) {
    return "La cuota semanal registrada para la Familia Huamán es de " + fmt(fam.quota) + " L, para " + fam.members + " integrantes. El valor por persona es aproximadamente " + fmt(Math.round(fam.quota / fam.members)) + " L por semana.";
  }
  if (/(reserva|puesto de salud|salud)/.test(q)) {
    const pct = Math.round(state.reserve / state.reserveCapacity * 100);
    return "La reserva protegida para el puesto de salud es de " + fmt(state.reserve) + " L de " + fmt(state.reserveCapacity) + " L (" + pct + "%).";
  }
  if (/(incidencia|fuga|report|problema|tuberia)/.test(q)) {
    const openIncidents = state.incidents.filter(function(item) { return item.status !== "Resuelto"; });
    return "Para reportar una fuga, ingresa a la sección «Incidencias y fugas» desde el menú. Actualmente hay " + openIncidents.length + " incidencia(s) sin resolver registradas. El asistente te orienta, pero el reporte debe confirmarse en el formulario correspondiente.";
  }
  if (/(familia|integrantes|hogares)/.test(q)) {
    return "AquaComunidad tiene " + state.families.length + " familias registradas y " + ai.totalMembers + " integrantes en el padrón comunitario.";
  }
  if (/(ayuda|que puedes|opciones|hola|buenos dias|buenas)/.test(q)) {
    return "Puedo ayudarte con estas consultas: «¿Cuánta agua hay en el reservorio?», «¿Cuál es mi cuota?», «¿Cuándo es mi próximo turno?», «¿Cuánta reserva tiene el puesto de salud?» o «¿Cómo reporto una fuga?».";
  }
  return "No encuentro información suficiente para responder esa consulta. Puedes preguntarme por el nivel del reservorio, tu cuota familiar, el próximo turno, la reserva del puesto de salud o el reporte de fugas. No voy a inventar datos que no estén registrados.";
}

function sendAssistantMessage(event) {
  if (event) event.preventDefault();
  const input = document.getElementById("assistant-input");
  if (!input || !input.value.trim()) return;
  const question = input.value.trim();
  state.assistantMessages.push({ role: "user", text: question });
  state.assistantMessages.push({ role: "assistant", text: getAssistantAnswer(question) });
  if (state.assistantMessages.length > 12) state.assistantMessages = state.assistantMessages.slice(-12);
  render();
  const box = document.getElementById("assistant-messages");
  if (box) box.scrollTop = box.scrollHeight;
}

function startAssistantVoice() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    notify("Tu navegador no admite reconocimiento de voz. Puedes escribir tu consulta.");
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = "es-PE";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onresult = function(event) {
    const input = document.getElementById("assistant-input");
    if (input) {
      input.value = event.results[0][0].transcript;
      input.focus();
    }
  };
  recognition.onerror = function() {
    notify("No se pudo reconocer la voz. Intenta nuevamente o escribe tu consulta.");
  };
  recognition.start();
  notify("Te escucho. Habla cerca del micrófono.");
}

function renderAssistant() {
  const messages = state.assistantMessages.map(function(message) {
    return '<div class="assistant-message ' + (message.role === "user" ? "user" : "bot") + '">' +
      '<span class="assistant-message-label">' + (message.role === "user" ? "Tú" : "Asistente Aqua") + '</span>' +
      '<p>' + escapeAssistantText(message.text) + '</p></div>';
  }).join("");
  return '<div class="assistant-widget">' +
    (state.assistantOpen
      ? '<section class="assistant-panel" aria-label="Asistente Aqua">' +
          '<header class="assistant-panel-head"><div class="assistant-avatar">' + icon("droplet", 20) + '</div><div><strong>Asistente Aqua</strong><small><span class="assistant-online-dot"></span> Orientación comunitaria</small></div>' +
          '<button class="assistant-close" onclick="state.assistantOpen=false; render()" aria-label="Cerrar asistente">×</button></header>' +
          '<div class="assistant-disclaimer">Respuestas basadas en los datos de demostración registrados en AquaComunidad.</div>' +
          '<div class="assistant-messages" id="assistant-messages">' + messages + '</div>' +
          '<form class="assistant-compose" onsubmit="sendAssistantMessage(event)">' +
            '<input id="assistant-input" type="text" placeholder="Escribe tu consulta..." autocomplete="off" aria-label="Escribe tu consulta" />' +
            '<button type="button" class="assistant-mic" onclick="startAssistantVoice()" title="Consultar por voz" aria-label="Consultar por voz">' + icon("mic", 18) + '</button>' +
            '<button type="submit" class="assistant-send" title="Enviar consulta" aria-label="Enviar consulta">' + icon("send", 18) + '</button>' +
          '</form>' +
        '</section>'
      : '') +
    '<button class="assistant-launcher" onclick="state.assistantOpen=!state.assistantOpen; render()" aria-label="Abrir Asistente Aqua">' +
      icon(state.assistantOpen ? "x" : "message-circle", 22) +
      (state.assistantOpen ? '' : '<span>Asistente Aqua</span>') +
    '</button>' +
  '</div>';
}

function notify(msg) {
  state.toast = msg;
  render();
  setTimeout(function() {
    state.toast = "";
    render();
  }, 3200);
}

/* === HU-12 / HU-16 / HU-39: Persistencia real offline-first (localStorage) === */
const STORAGE_KEY = "aquacomunidad_state_v1";
const PERSISTED_KEYS = [
  "loggedIn", "profile", "screen", "trail", "online",
  "communityName", "communityCode", "adminProfile", "water", "capacity", "reserve", "reserveCapacity",
  "schoolReserve", "schoolReserveCapacity", "schoolReserveMin",
  "familyConsumption", "serviceConsumption", "selectedFamily",
  "families", "movements", "incidents", "notices", "essentialServices", "supplyRequestInProgress",
  "lastSyncedAt"
];

function saveState() {
  try {
    const snapshot = {};
    PERSISTED_KEYS.forEach(function(key) { snapshot[key] = state[key]; });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch (e) {
    /* almacenamiento no disponible (modo privado, cuota excedida, etc.) */
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    PERSISTED_KEYS.forEach(function(key) {
      if (saved[key] !== undefined) state[key] = saved[key];
    });
  } catch (e) {
    /* datos corruptos o no disponibles: se continúa con el estado inicial */
  }
}

function clearPersistedState() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* no-op */ }
}

function go(next) {
  if (next !== state.screen) state.trail.push(state.screen);
  state.screen = next;
  state.mobileMenu = false;
  state.distCustomAmount = null;
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function back() {
  const prev = state.trail.pop();
  if (prev) {
    state.screen = prev;
    state.distCustomAmount = null;
    render();
  }
}

function addMovement(type, detail, amount, direction, extra) {
  const movement = {
    id: Date.now(),
    date: "Hoy",
    type: type,
    detail: detail,
    amount: amount,
    direction: direction,
    status: state.online ? "Sincronizado" : "Pendiente"
  };
  if (extra) Object.assign(movement, extra);
  state.movements.unshift(movement);
  return movement;
}

function fmt(num) {
  return Number(num).toLocaleString("es-PE");
}

function badge(text, tone) {
  tone = tone || "blue";
  return '<span class="badge badge-' + tone + '"><span class="badge-dot"></span>' + text + '</span>';
}

function progress(val, tone) {
  tone = tone || "blue";
  const pct = Math.min(100, Math.max(0, val));
  return '<div class="progress"><span class="progress-' + tone + '" style="width:' + pct + '%"></span></div>';
}

function renderMovements(list, showAllBtn) {
  let rows = '<div class="empty">No hay movimientos registrados.</div>';
  if (list.length) {
    rows = list.map(function(m) {
      const ic = m.direction === "in" ? "plus" : m.direction === "out" ? "droplet" : "send";
      const sign = m.direction === "in" ? "+" : m.direction === "out" ? "−" : "";
      const stTone = m.status === "Sincronizado" ? "green" : "amber";
      return '<div class="movement">' +
        '<span class="movement-icon ' + m.direction + '">' + icon(ic) + '</span>' +
        '<div><strong>' + m.type + '</strong><small>' + m.detail + '</small></div>' +
        '<div class="movement-date"><span>' + m.date + '</span>' + badge(m.status, stTone) + '</div>' +
        '<strong class="' + m.direction + '">' + sign + fmt(m.amount) + ' L</strong>' +
      '</div>';
    }).join("");
  }

  return '<section class="panel">' +
    '<div class="panel-heading">' +
      '<div><span class="eyebrow">Actividad</span><h2>Movimientos recientes</h2></div>' +
      (showAllBtn ? '<button class="text-button" onclick="go(\'history\')">Ver historial →</button>' : '') +
    '</div>' +
    '<div class="movement-list">' + rows + '</div>' +
  '</section>';
}

function renderAccess() {
  if (state.accessStep === "welcome") {
    return '<main class="access">' +
      '<section class="access-hero">' +
        '<div class="hero-rings"><span></span><span></span></div>' +
        '<div class="hero-content">' +
          '<div class="access-logo"><span class="brand-mark large">' + icon("droplet", 28) + '</span><strong>AquaComunidad</strong></div>' +
          '<span class="eyebrow light">Gestión comunitaria del agua</span>' +
          '<h1>El agua de nuestra comunidad, clara y al alcance de todos.</h1>' +
          '<p>Organiza el abastecimiento, la distribución equitativa con IA y el cuidado del agua de manera sencilla, incluso sin conexión.</p>' +
          '<div class="hero-stat">' + icon("shield") + '<div><strong>Información segura y compartida</strong><small>Para familias, líderes y servicios esenciales</small></div></div>' +
        '</div>' +
      '</section>' +
      '<section class="access-panel">' +
        '<div class="access-card">' +
          '<span class="eyebrow">Bienvenido</span>' +
          '<h2>Ingresa a tu comunidad</h2>' +
          '<p>Prototipo de validación para ' + state.communityName + '.</p>' +
          (state.accessError ? '<div class="alert alert-info" role="alert">' + icon("alert") + '<div><strong>' + state.accessError + '</strong></div></div>' : '') +
          '<label class="field"><span>Código de comunidad</span><input id="join-code" value="SANTA-ROSA-01" /></label>' +
          '<label class="field"><span>Clave de acceso</span><input id="join-password" type="password" value="123456" /></label>' +
          '<button class="btn btn-primary" onclick="handleJoinCommunity()">Continuar</button>' +
          '<button class="text-button" style="margin-top:10px;" onclick="state.accessStep=\'register-admin\'; state.accessError=\'\'; render()">¿Eres un nuevo administrador comunitario? Regístrate aquí</button>' +
          '<div class="offline-note">' + icon("offline", 18) + '<span>Puedes consultar y registrar información sin conexión.</span></div>' +
        '</div>' +
      '</section>' +
    '</main>';
  }

  if (state.accessStep === "register-admin") {
    return '<main class="access">' +
      '<section class="access-hero">' +
        '<div class="hero-rings"><span></span><span></span></div>' +
        '<div class="hero-content">' +
          '<div class="access-logo"><span class="brand-mark large">' + icon("droplet", 28) + '</span><strong>AquaComunidad</strong></div>' +
          '<span class="eyebrow light">Gestión comunitaria del agua</span>' +
          '<h1>Registra tu comunidad en AquaComunidad.</h1>' +
          '<p>Crea tu perfil de administrador y configura los datos básicos de tu comunidad para empezar a gestionar el agua.</p>' +
        '</div>' +
      '</section>' +
      '<section class="access-panel">' +
        '<div class="access-card">' +
          '<button class="back-link" onclick="state.accessStep=\'welcome\'; state.accessError=\'\'; render()">' + icon("arrow", 18) + ' Volver</button>' +
          '<span class="eyebrow">Nuevo administrador</span>' +
          '<h2>Registro y configuración de la comunidad</h2>' +
          (state.accessError ? '<div class="alert alert-info" role="alert">' + icon("alert") + '<div><strong>' + state.accessError + '</strong></div></div>' : '') +
          '<form class="form" onsubmit="handleRegisterAdmin(event)">' +
            '<label class="field"><span>Nombre completo</span><input id="reg-name" required /></label>' +
            '<label class="field"><span>Nombre de la comunidad</span><input id="reg-community" required /></label>' +
            '<label class="field"><span>Teléfono</span><input id="reg-phone" type="tel" required /></label>' +
            '<label class="field"><span>Contraseña</span><input id="reg-password" type="password" required /></label>' +
            '<label class="field"><span>Capacidad del reservorio (L)</span><input id="reg-capacity" type="number" min="1000" value="20000" required /></label>' +
            '<button type="submit" class="btn btn-primary">Registrarme</button>' +
          '</form>' +
        '</div>' +
      '</section>' +
    '</main>';
  }

  return '<main class="access">' +
    '<section class="access-hero">' +
      '<div class="hero-rings"><span></span><span></span></div>' +
      '<div class="hero-content">' +
        '<div class="access-logo"><span class="brand-mark large">' + icon("droplet", 28) + '</span><strong>AquaComunidad</strong></div>' +
        '<span class="eyebrow light">Gestión comunitaria del agua</span>' +
        '<h1>El agua de nuestra comunidad, clara y al alcance de todos.</h1>' +
        '<p>Selecciona un rol para evaluar las funcionalidades de la plataforma.</p>' +
      '</div>' +
    '</section>' +
    '<section class="access-panel">' +
      '<div class="access-card">' +
        '<button class="back-link" onclick="state.accessStep=\'welcome\'; render()">' + icon("arrow", 18) + ' Volver</button>' +
        '<span class="eyebrow">Selecciona tu perfil</span>' +
        '<h2>¿Cómo participas en la comunidad?</h2>' +
        '<p>Accederás a las herramientas correspondientes a tu responsabilidad.</p>' +
        '<button class="profile-option" onclick="enterProfile(\'admin\')">' +
          '<span class="option-icon">' + icon("users") + '</span>' +
          '<span><strong>Líder comunitario</strong><small>Gestionar agua, familias y distribución con IA</small></span><span>→</span>' +
        '</button>' +
        '<button class="profile-option" onclick="enterProfile(\'family\')">' +
          '<span class="option-icon">' + icon("home") + '</span>' +
          '<span><strong>Jefe de familia</strong><small>Consultar cuota, disponibilidad e historial</small></span><span>→</span>' +
        '</button>' +
        '<button class="profile-option" onclick="enterProfile(\'service\')">' +
          '<span class="option-icon">' + icon("shield") + '</span>' +
          '<span><strong>Servicio esencial</strong><small>Gestionar reserva del puesto de salud</small></span><span>→</span>' +
        '</button>' +
      '</div>' +
    '</section>' +
  '</main>';
}

function renderIncidentsScreen(isAdmin) {
  const openCount = state.incidents.filter(function(i) { return i.status !== "Resuelto"; }).length;
  const rows = state.incidents.map(function(inc) {
    const isResolved = inc.status === "Resuelto";
    const sevTone = inc.severity === "Alta" ? "red" : inc.severity === "Media" ? "amber" : "blue";
    return '<div class="table-row">' +
      '<span><strong>' + inc.type + '</strong><small>Reportado por: ' + inc.reporter + ' · ' + inc.date + '</small></span>' +
      '<span>' + inc.sector + '</span>' +
      '<span>' + badge("Prioridad " + inc.severity, sevTone) + '</span>' +
      '<span>' + badge(inc.status, isResolved ? "green" : "amber") + '</span>' +
      '<span>' + (isAdmin && !isResolved
        ? '<button onclick="resolveIncident(' + inc.id + ')">Marcar resuelto ✓</button>'
        : '<small>' + (isResolved ? 'Atendido' : 'Pendiente') + '</small>') +
      '</span>' +
    '</div>';
  }).join("");

  return '<div class="content">' +
    '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Incidencias y fugas de agua</h1><p>Reporta averías en tuberías o válvulas para evitar pérdidas en la red.</p></div></div></div>' +
    '<div class="dashboard-grid">' +
      '<section class="panel">' +
        '<div class="panel-heading"><div><span class="eyebrow">Nuevo reporte</span><h2>Registrar incidencia</h2></div></div>' +
        '<form class="form" onsubmit="handleAddIncident(event)">' +
          '<label class="field"><span>Tipo de problema</span><select id="inc-type"><option>Fuga en tubería matriz</option><option>Rotura de llave de paso</option><option>Desborde en reservorio</option><option>Baja presión en sector</option></select></label>' +
          '<label class="field"><span>Sector afectado</span><select id="inc-sector"><option>Sector Norte</option><option>Sector Centro</option><option>Sector Sur</option></select></label>' +
          '<label class="field"><span>Gravedad</span><select id="inc-severity"><option>Alta</option><option>Media</option><option>Baja</option></select></label>' +
          '<button type="submit" class="btn btn-danger">' + icon("alert", 18) + ' Reportar incidencia</button>' +
        '</form>' +
      '</section>' +
      '<section class="panel">' +
        '<div class="panel-heading"><div><span class="eyebrow">Estado de la red</span><h2>Resumen de alertas</h2></div>' + badge(openCount + ' activas', openCount > 0 ? 'red' : 'green') + '</div>' +
        '<div class="details-grid one">' +
          '<div><small>Incidencias sin resolver</small><strong>' + openCount + ' reporte(s)</strong></div>' +
          '<div><small>Tiempo medio de atención</small><strong>Menos de 24 horas</strong></div>' +
          '<div><small>Disponibilidad offline</small><strong>Los reportes se guardan sin señal</strong></div>' +
        '</div>' +
      '</section>' +
    '</div>' +
    '<section class="panel">' +
      '<div class="panel-heading"><div><span class="eyebrow">Seguimiento</span><h2>Historial de incidencias</h2></div></div>' +
      '<div class="data-table"><div class="table-row table-head"><span>Incidencia</span><span>Sector</span><span>Gravedad</span><span>Estado</span><span>Acción</span></div>' + rows + '</div>' +
    '</section>' +
  '</div>';
}

function renderScreen() {
  const ai = getAiAnalysis();
  const waterPct = ai.waterPct;
  const reservePct = Math.round((state.reserve / state.reserveCapacity) * 100);
  const days = ai.daysLeft;
  const pending = state.movements.filter(function(m) { return m.status === "Pendiente"; }).length;
  const s = state.screen;
  const famHuaman = state.families.find(function(f) { return f.name === "Familia Huamán"; }) || state.families[0];

  if (state.profile === "admin") {
    if (s === "dashboard") {
      return '<div class="content">' +
        '<div class="page-title"><div class="title-group"><div><span class="eyebrow">' + state.communityName + '</span><h1>Buenos días, ' + (state.adminProfile ? state.adminProfile.name.split(" ")[0] : "María") + '</h1><p>Estado general del sistema hídrico comunitario.</p></div></div></div>' +
        '<div class="alert alert-info">' + icon("wifi") + '<div><strong>Información comunitaria actualizada</strong><span>' + (pending ? 'Tienes ' + pending + ' registro(s) pendiente(s) de sincronizar.' : 'Todos los registros están sincronizados.') + '</span></div>' + badge(pending ? pending + ' pendiente' : 'Al día', pending ? 'amber' : 'green') + '</div>' +
        renderAiCopilot("admin") +
        '<div class="stats-grid">' +
          '<button class="stat-card stat-blue" onclick="go(\'projection\')"><span class="stat-icon">' + icon("droplet") + '</span><span class="stat-copy"><span class="stat-label">Agua disponible</span><strong>' + fmt(state.water) + ' L</strong><small>' + waterPct + '% del reservorio</small></span></button>' +
          '<button class="stat-card stat-' + (days <= 3 ? 'red' : 'green') + '" onclick="go(\'projection\')"><span class="stat-icon">' + icon("gauge") + '</span><span class="stat-copy"><span class="stat-label">Disponibilidad estimada</span><strong>' + days + ' días</strong><small>Consumo medio: ' + fmt(ai.dailyConsumption) + ' L/día</small></span></button>' +
          '<button class="stat-card stat-blue" onclick="go(\'families\')"><span class="stat-icon">' + icon("users") + '</span><span class="stat-copy"><span class="stat-label">Familias activas</span><strong>' + state.families.length + ' familias</strong><small>' + ai.totalMembers + ' integrantes en padrón</small></span></button>' +
          '<button class="stat-card stat-' + (reservePct < 35 ? 'red' : 'green') + '" onclick="go(\'reserve\')"><span class="stat-icon">' + icon("shield") + '</span><span class="stat-copy"><span class="stat-label">Reserva esencial</span><strong>' + fmt(state.reserve) + ' L</strong><small>Puesto de salud · Protegida</small></span></button>' +
        '</div>' +
        '<div class="dashboard-grid">' +
          '<section class="panel">' +
            '<div class="panel-heading"><div><span class="eyebrow">Reservorio comunal</span><h2>Nivel actual</h2></div>' + badge(waterPct <= 25 ? 'Nivel crítico' : 'Disponibilidad suficiente', waterPct <= 25 ? 'red' : 'green') + '</div>' +
            '<div class="reservoir-visual">' +
              '<div class="tank"><span style="height:' + waterPct + '%"><i></i><i></i><i></i></span><strong>' + waterPct + '%</strong></div>' +
              '<div class="reservoir-data"><strong>' + fmt(state.water) + ' <small>litros</small></strong><span>de ' + fmt(state.capacity) + ' L de capacidad</span>' + progress(waterPct, waterPct <= 25 ? 'red' : 'blue') + '<small>Última medición: hoy</small></div>' +
            '</div>' +
          '</section>' +
          '<section class="panel">' +
            '<div class="panel-heading"><div><span class="eyebrow">Acciones rápidas</span><h2>¿Qué deseas hacer?</h2></div></div>' +
            '<div class="quick-actions">' +
              '<button onclick="go(\'supply\')"><span>' + icon("plus") + '</span><div><strong>Registrar abastecimiento</strong><small>Ingresar agua al reservorio</small></div></button>' +
              '<button onclick="go(\'distribution\')"><span>' + icon("share") + '</span><div><strong>Registrar distribución</strong><small>Asignar agua con apoyo de IA</small></div></button>' +
              '<button onclick="go(\'families\')"><span>' + icon("users") + '</span><div><strong>Actualizar padrón familiar</strong><small>Editar integrantes y recalcular cuotas</small></div></button>' +
            '</div>' +
          '</section>' +
        '</div>' +
        renderMovements(state.movements.slice(0, 4), true) +
      '</div>';
    }

    if (s === "incidents") return renderIncidentsScreen(state.profile === "admin");

    if (s === "families") {
      const filtered = state.families.filter(function(f) {
        return f.name.toLowerCase().indexOf(state.searchFamily.toLowerCase()) !== -1;
      });
      const rows = filtered.map(function(f) {
        const lastChange = (f.memberHistory && f.memberHistory[0])
          ? '<small>Último cambio: ' + f.memberHistory[0].from + '→' + f.memberHistory[0].to + ' (' + f.memberHistory[0].date + ')</small>'
          : '';
        return '<div class="table-row">' +
          '<span><strong>' + f.name + '</strong><small>' + f.person + '</small></span>' +
          '<span>' + f.sector + '</span>' +
          '<span class="member-pill"><span>' +
            '<button type="button" onclick="updateFamilyMembers(\'' + f.name + '\', -1)" title="Restar integrante">−</button>' +
            '<strong>' + f.members + ' pers.</strong>' +
            '<button type="button" onclick="updateFamilyMembers(\'' + f.name + '\', 1)" title="Sumar integrante">+</button>' +
          '</span>' + lastChange + '</span>' +
          '<span><strong>' + fmt(f.quota) + ' L</strong></span>' +
          '<span><button onclick="state.selectedFamily=\'' + f.name + '\'; go(\'distribution\')">Distribuir →</button></span>' +
        '</div>';
      }).join("");

      const newFamilyPanel = state.showNewFamilyForm
        ? '<section class="panel" style="margin-bottom:20px; border-left:4px solid var(--blue);">' +
            '<form class="form" onsubmit="handleAddFamily(event)">' +
              '<h2>Registrar nueva familia</h2>' +
              '<div class="details-grid">' +
                '<label class="field"><span>Apellidos de la familia</span><input id="new-fam-name" placeholder="Ej. Rojas o Familia Rojas" required /></label>' +
                '<label class="field"><span>Jefe(a) de hogar</span><input id="new-fam-person" placeholder="Ej. Carlos Rojas" required /></label>' +
                '<label class="field"><span>Sector</span><select id="new-fam-sector"><option value="Sector Norte">Sector Norte</option><option value="Sector Centro">Sector Centro</option><option value="Sector Sur">Sector Sur</option></select></label>' +
                '<label class="field"><span>Número de integrantes</span><input id="new-fam-members" type="number" min="1" max="20" value="4" required /></label>' +
              '</div>' +
              '<div class="form-actions">' +
                '<button type="button" class="btn btn-secondary" onclick="state.showNewFamilyForm=false; render()">Cancelar</button>' +
                '<button type="submit" class="btn btn-primary">Guardar en padrón</button>' +
              '</div>' +
            '</form>' +
          '</section>'
        : '';

      return '<div class="content">' +
        '<div class="page-title">' +
          '<div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Familias de la comunidad</h1><p>Registra hogares nuevos o edita integrantes para recalcular cuotas.</p></div></div>' +
          '<button class="btn btn-primary" onclick="state.showNewFamilyForm=!state.showNewFamilyForm; render()">' + icon("plus", 18) + ' Nueva familia</button>' +
        '</div>' +
        newFamilyPanel +
        '<div class="summary-strip"><div>' + icon("users") + '<span><strong>' + state.families.length + ' familias</strong><small>en padrón activo</small></span></div><div><span><strong>' + ai.totalMembers + '</strong><small>integrantes totales</small></span></div><div><span><strong>' + ai.perPersonQuota + ' L</strong><small>sugerido por persona</small></span></div></div>' +
        '<section class="panel">' +
          '<div class="table-toolbar"><h2>Listado de familias</h2><input placeholder="Buscar familia..." value="' + state.searchFamily + '" oninput="state.searchFamily=this.value; render()" /></div>' +
          '<div class="data-table"><div class="table-row table-head"><span>Familia</span><span>Sector</span><span>Integrantes (Editar)</span><span>Cuota calculada</span><span></span></div>' + rows + '</div>' +
        '</section>' +
      '</div>';
    }

    if (s === "supply") {
      return '<div class="content narrow">' +
        '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><span class="eyebrow">Gestión de agua</span><h1>Registrar abastecimiento</h1><p>Registra el ingreso de agua al reservorio comunal.</p></div></div></div>' +
        '<div class="form-layout">' +
          '<section class="panel">' +
            '<form class="form" onsubmit="handleSupply(event)">' +
              '<div class="form-section"><span class="step">1</span><div><h2>Datos del abastecimiento</h2><p>Completa la cantidad y la fecha del ingreso.</p></div></div>' +
              '<label class="field"><span>Cantidad de agua (litros)</span><div class="input-unit"><input id="supply-amount" type="number" min="1" value="5000" required /><span>L</span></div></label>' +
              '<label class="field"><span>Fecha del abastecimiento</span><input type="date" value="2026-11-24" required /></label>' +
              '<label class="field"><span>Observación (opcional)</span><textarea placeholder="Ej. Abastecimiento programado por cisterna" rows="3"></textarea></label>' +
              '<div class="form-actions"><button type="button" class="btn btn-secondary" onclick="back()">Cancelar</button><button type="submit" class="btn btn-primary">Guardar abastecimiento</button></div>' +
            '</form>' +
          '</section>' +
          '<section class="panel review-card">' +
            '<span class="eyebrow">Resumen</span><h2>Estado actual</h2>' +
            '<div class="review-line"><span>Disponibilidad actual</span><strong>' + fmt(state.water) + ' L</strong></div>' +
            '<div class="review-line"><span>Capacidad máxima</span><strong>' + fmt(state.capacity) + ' L</strong></div>' +
            '<div class="offline-note">' + icon(state.online ? "wifi" : "offline", 18) + '<span>' + (state.online ? 'Se sincronizará inmediatamente al guardar.' : 'Modo sin conexión: se guardará localmente como pendiente.') + '</span></div>' +
          '</section>' +
        '</div>' +
      '</div>';
    }

    if (s === "distribution") {
      const fam = state.families.find(function(f) { return f.name === state.selectedFamily; }) || state.families[0];
      const suggested = fam.members * ai.perPersonQuota;
      const currentVal = state.distCustomAmount !== null ? state.distCustomAmount : suggested;
      const options = state.families.map(function(f) {
        return '<option value="' + f.name + '" ' + (f.name === fam.name ? 'selected' : '') + '>' + f.name + ' (' + f.members + ' integrantes)</option>';
      }).join("");

      return '<div class="content narrow">' +
        '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><span class="eyebrow">Distribución equitativa </span><h1>Registrar distribución</h1><p>Usa la sugerencia de la IA o ajusta con los botones rápidos.</p></div></div></div>' +
        '<div class="alert alert-info">' + icon("droplet") + '<div><strong>' + fmt(state.water) + ' L disponibles para distribuir</strong><span>La reserva del puesto de salud (' + fmt(state.reserve) + ' L) está protegida.</span></div></div>' +
        '<section class="panel">' +
          '<form class="form" onsubmit="handleDistribution(event)">' +
            '<label class="field"><span>Familia</span><select id="dist-family" onchange="state.selectedFamily=this.value; state.distCustomAmount=null; render()">' + options + '</select></label>' +
            '<div class="calculation">' +
              '<div><span>Integrantes</span><strong>' + fam.members + ' personas</strong></div>' +
              '<div><span>Sugerencia IA</span><strong>' + fmt(suggested) + ' L</strong></div>' +
              '<div><span>Factor equitativo</span><strong>' + ai.perPersonQuota + ' L / persona</strong></div>' +
            '</div>' +
            '<label class="field"><span>Cantidad a entregar (litros) — Control del usuario</span>' +
              '<div class="stepper-controls">' +
                '<button type="button" class="step-btn" onclick="adjustDistAmount(-20, ' + suggested + ')">−20 L</button>' +
                '<div class="input-unit" style="flex:1;"><input id="dist-amount" type="number" min="1" value="' + currentVal + '" oninput="state.distCustomAmount=Number(this.value)" required /><span>L</span></div>' +
                '<button type="button" class="step-btn" onclick="adjustDistAmount(20, ' + suggested + ')">+20 L</button>' +
              '</div>' +
            '</label>' +
            '<div class="form-actions">' +
              '<button type="button" class="btn btn-secondary" onclick="state.distCustomAmount=' + suggested + '; render()">Restaurar sugerencia IA</button>' +
              '<button type="submit" class="btn btn-primary">Guardar distribución</button>' +
            '</div>' +
          '</form>' +
        '</section>' +
      '</div>';
    }

    if (s === "history") {
      return '<div class="content">' +
        '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Historial de movimientos</h1><p>Todos los ingresos y salidas de agua registrados.</p></div></div></div>' +
        renderMovements(state.movements) +
      '</div>';
    }

    if (s === "reserve") {
      const schoolPct = Math.round((state.schoolReserve / state.schoolReserveCapacity) * 100);
      const schoolLow = state.schoolReserve < state.schoolReserveMin;
      const institutionOptions = state.essentialServices.map(function(svc) {
        return '<option value="' + svc.id + '">' + svc.name + ' (' + svc.type + ')</option>';
      }).join("");

      return '<div class="content">' +
        '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Reserva de servicios esenciales</h1><p>Entrega agua prioritaria a instituciones esenciales y supervisa su disponibilidad mínima.</p></div></div></div>' +
        '<div class="dashboard-grid">' +
          '<section class="panel">' +
            '<div class="panel-heading"><div><span class="eyebrow">Puesto de salud</span><h2>Reserva disponible</h2></div>' + badge(reservePct < 35 ? 'Atención' : 'Suficiente', reservePct < 35 ? 'red' : 'green') + '</div>' +
            '<div class="reserve-number"><span class="stat-icon">' + icon("shield", 28) + '</span><div><strong>' + fmt(state.reserve) + ' L</strong><span>de ' + fmt(state.reserveCapacity) + ' L reservados</span></div></div>' +
            progress(reservePct, reservePct < 35 ? 'red' : 'green') +
            '<div class="scale"><span>0 L</span><span>' + fmt(state.reserveCapacity) + ' L</span></div>' +
          '</section>' +
          '<section class="panel">' +
            '<div class="panel-heading"><div><span class="eyebrow">Colegio Santa Rosa</span><h2>Reserva escolar (monitoreo)</h2></div>' + badge(schoolLow ? 'Bajo mínimo' : 'Suficiente', schoolLow ? 'red' : 'green') + '</div>' +
            '<div class="reserve-number"><span class="stat-icon">' + icon("shield", 28) + '</span><div><strong>' + fmt(state.schoolReserve) + ' L</strong><span>de ' + fmt(state.schoolReserveCapacity) + ' L · mínimo ' + fmt(state.schoolReserveMin) + ' L</span></div></div>' +
            progress(schoolPct, schoolLow ? 'red' : 'green') +
            (schoolLow ? '<div class="alert alert-info" style="margin-top:10px;">' + icon("alert") + '<div><strong>Nivel por debajo del mínimo establecido</strong><span>Prioriza una entrega al colegio.</span></div></div>' : '') +
          '</section>' +
        '</div>' +
        '<section class="panel">' +
          '<div class="panel-heading"><div><span class="eyebrow">Asignación prioritaria</span><h2>Registrar entrega a institución esencial</h2></div></div>' +
          '<form class="form" onsubmit="handleTransferReserve(event)">' +
            '<label class="field"><span>Institución esencial</span><select id="transfer-institution">' + institutionOptions + '</select></label>' +
            '<label class="field"><span>Litros a entregar (Disponible en reservorio: ' + fmt(state.water) + ' L)</span><div class="input-unit"><input id="transfer-amount" type="number" min="1" value="500" required /><span>L</span></div></label>' +
            '<button type="submit" class="btn btn-primary">Registrar entrega</button>' +
          '</form>' +
        '</section>' +
        '<div class="dashboard-grid">' +
          '<section class="panel">' +
            '<div class="panel-heading"><div><span class="eyebrow">Comunicación</span><h2>Aviso de racionamiento</h2></div></div>' +
            '<form class="form" onsubmit="handleIssueRationingNotice(event)">' +
              '<label class="field"><span>Mensaje para la comunidad</span><textarea id="rationing-message" rows="2" required>Debido al bajo nivel del reservorio, se aplicará racionamiento temporal. Prioriza el consumo esencial.</textarea></label>' +
              '<button type="submit" class="btn btn-danger">' + icon("alert", 18) + ' Publicar aviso de racionamiento</button>' +
            '</form>' +
          '</section>' +
          '<section class="panel">' +
            '<div class="panel-heading"><div><span class="eyebrow">Mantenimiento</span><h2>Programar corte por limpieza</h2></div></div>' +
            '<form class="form" onsubmit="handleScheduleMaintenance(event)">' +
              '<label class="field"><span>Fecha del corte</span><input id="maintenance-date" type="date" value="2026-12-01" required /></label>' +
              '<label class="field"><span>Motivo / detalle</span><input id="maintenance-detail" value="Limpieza y mantenimiento del reservorio comunal" required /></label>' +
              '<button type="submit" class="btn btn-secondary">' + icon("bell", 18) + ' Publicar aviso de corte</button>' +
            '</form>' +
          '</section>' +
        '</div>' +
        renderMovements(state.movements.filter(function(m) { return m.detail.indexOf("Puesto") !== -1 || m.detail.indexOf("Colegio") !== -1 || m.type.indexOf("reserva") !== -1 || m.type.indexOf("entrega") !== -1; })) +
      '</div>';
    }

    if (s === "projection") {
      const bars = [62, 70, 58, 76, 68, 82, 72].map(function(n, i) {
        const labels = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
        return '<div><span style="height:' + n + '%"></span><small>' + labels[i] + '</small></div>';
      }).join("");

      const supplySuggestionDate = days <= 7
        ? "en los próximos " + Math.max(1, days - 2) + " día(s) (antes de agotar el reservorio)"
        : null;
      const supplyAlertPanel = supplySuggestionDate
        ? '<div class="alert ' + (state.supplyRequestInProgress ? 'alert-success' : 'alert-info') + '">' + icon(state.supplyRequestInProgress ? "check" : "alert") +
            '<div><strong>Sugerencia: solicitar el próximo abastecimiento ' + supplySuggestionDate + '</strong><span>' + (state.supplyRequestInProgress ? "Marcada como en gestión por el administrador." : "Coordina con la junta comunal con anticipación.") + '</span></div>' +
            (state.supplyRequestInProgress
              ? badge("En gestión", "green")
              : '<button class="btn btn-secondary" onclick="markSupplyRequestInProgress()">Marcar como \'en gestión\'</button>') +
          '</div>'
        : '';

      return '<div class="content">' +
        '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Proyección y alertas</h1><p>Estimación dinámica basada en disponibilidad y padrón activo.</p></div></div></div>' +
        renderAiCopilot("admin") +
        supplyAlertPanel +
        '<div class="projection-hero">' +
          '<div><span class="eyebrow">Duración estimada</span><strong>' + days + ' días</strong><span>de agua disponible al consumo de ' + fmt(ai.dailyConsumption) + ' L/día</span></div>' +
          '<div class="projection-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"></circle><circle cx="60" cy="60" r="50" style="stroke-dasharray:' + Math.min(314, waterPct * 3.14) + ' 314"></circle></svg><span>' + waterPct + '%</span></div>' +
        '</div>' +
        '<section class="panel"><div class="panel-heading"><div><h2>Consumo semanal estimado</h2></div></div><div class="bar-chart">' + bars + '</div></section>' +
      '</div>';
    }

    if (s === "sync") {
      const syncRows = state.movements.map(function(m) {
        const done = m.status === "Sincronizado";
        return '<div><span class="sync-dot ' + (done ? 'done' : 'waiting') + '">' + icon(done ? "check" : "history", 16) + '</span><div><strong>' + m.type + '</strong><small>' + m.detail + ' · ' + m.date + '</small></div>' + badge(m.status, done ? 'green' : 'amber') + '</div>';
      }).join("");

      return '<div class="content narrow">' +
        '<div class="page-title">' +
          '<div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Sincronización</h1><p>Controla los registros guardados cuando no había conexión.</p></div></div>' +
          '<button class="btn btn-primary" onclick="syncNow()" ' + ((!state.online || pending === 0) ? 'disabled' : '') + '>' + icon("sync", 18) + ' Sincronizar ahora</button>' +
        '</div>' +
        '<section class="panel sync-status">' +
          '<span class="sync-illustration ' + (state.online ? 'online' : 'offline') + '">' + icon(state.online ? "wifi" : "offline", 34) + '</span>' +
          '<div>' + badge(state.online ? 'Con conexión' : 'Sin conexión', state.online ? 'green' : 'amber') +
            '<h2>' + (state.online ? 'Conexión activa' : 'Trabajando sin conexión') + '</h2>' +
            '<p>' + (state.online ? 'Los registros pendientes pueden sincronizarse ahora.' : 'Tus registros están guardados en este dispositivo y se enviarán al volver la señal.') + '</p>' +
          '</div>' +
        '</section>' +
        '<section class="panel"><div class="panel-heading"><h2>Estado de registros (' + pending + ' pendientes)</h2></div><div class="sync-list">' + syncRows + '</div></section>' +
      '</div>';
    }

    const servicesRows = state.essentialServices.map(function(svc) {
    return '<div class="table-row"><span><strong>' + svc.name + '</strong><small>' + svc.type + '</small></span></div>';
  }).join("");

  return '<div class="content narrow">' +
      '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Configuración</h1><p>Parámetros generales de la comunidad.</p></div></div></div>' +
      '<section class="panel"><form class="form" onsubmit="handleSaveSettings(event)">' +
        '<h2>Datos de la comunidad</h2>' +
        '<label class="field"><span>Nombre de la comunidad</span><input id="cfg-name" value="' + state.communityName + '" required /></label>' +
        '<label class="field"><span>Capacidad del reservorio (L)</span><input id="cfg-capacity" type="number" min="1000" value="' + state.capacity + '" required /></label>' +
        '<label class="field checkbox-field"><input id="cfg-confirm-capacity" type="checkbox" required /><span>Confirmo que deseo sobrescribir la capacidad física registrada del reservorio (' + fmt(state.capacity) + ' L).</span></label>' +
        '<button type="submit" class="btn btn-primary">Guardar cambios</button>' +
      '</form></section>' +
      '<section class="panel"><form class="form" onsubmit="handleUpdateReserveConfig(event)">' +
        '<h2>Reserva prioritaria para servicios esenciales</h2>' +
        '<p>Define la cantidad mínima que debe permanecer reservada para cada institución esencial.</p>' +
        '<div class="details-grid">' +
          '<label class="field"><span>Capacidad de reserva · Puesto de salud (L)</span><input id="cfg-reserve-capacity" type="number" min="1" value="' + state.reserveCapacity + '" required /></label>' +
          '<label class="field"><span>Capacidad de reserva · Colegio (L)</span><input id="cfg-school-capacity" type="number" min="1" value="' + state.schoolReserveCapacity + '" required /></label>' +
          '<label class="field"><span>Mínimo reservado · Colegio (L)</span><input id="cfg-school-min" type="number" min="0" value="' + state.schoolReserveMin + '" required /></label>' +
        '</div>' +
        '<button type="submit" class="btn btn-primary">Actualizar reservas</button>' +
      '</form></section>' +
      '<section class="panel">' +
        '<h2>Servicios esenciales registrados</h2>' +
        '<div class="data-table">' + servicesRows + '</div>' +
        '<form class="form" onsubmit="handleAddEssentialService(event)" style="margin-top:14px;">' +
          '<div class="details-grid">' +
            '<label class="field"><span>Nombre de la institución</span><input id="new-svc-name" placeholder="Ej. Comedor Popular Santa Rosa" required /></label>' +
            '<label class="field"><span>Tipo</span><input id="new-svc-type" placeholder="Ej. Comedor popular" required /></label>' +
          '</div>' +
          '<button type="submit" class="btn btn-secondary">' + icon("plus", 18) + ' Definir nuevo servicio esencial</button>' +
        '</form>' +
      '</section>' +
    '</div>';
  }

  if (state.profile === "family") {
    if (s === "family-home") {
      return '<div class="content">' +
        '<div class="page-title"><div class="title-group"><div><span class="eyebrow">Familia Huamán · ' + famHuaman.members + ' integrantes</span><h1>Hola, Luis</h1><p>Consulta el agua disponible para tu familia y comunidad.</p></div></div></div>' +
        '<div class="alert alert-success">' + icon("check") + '<div><strong>Tu próxima entrega está programada</strong><span>Viernes · Cuota semanal asignada: ' + fmt(famHuaman.quota) + ' L</span></div>' + badge("Confirmada", "green") + '</div>' +
        '<div class="alert alert-info">' + icon(state.online ? "wifi" : "offline") + '<div><strong>' + (state.online ? "Información actualizada" : "Mostrando la última información sincronizada") + '</strong><span>Última sincronización: ' + state.lastSyncedAt + '</span></div></div>' +
        renderAiCopilot("family") +
        '<div class="stats-grid">' +
          '<button class="stat-card stat-blue" onclick="go(\'availability\')"><span class="stat-icon">' + icon("droplet") + '</span><span class="stat-copy"><span class="stat-label">Agua comunitaria</span><strong>' + fmt(state.water) + ' L</strong><small>' + waterPct + '% disponible</small></span></button>' +
          '<button class="stat-card stat-green" onclick="go(\'quota\')"><span class="stat-icon">' + icon("gauge") + '</span><span class="stat-copy"><span class="stat-label">Mi cuota</span><strong>' + fmt(famHuaman.quota) + ' L</strong><small>Para ' + famHuaman.members + ' integrantes</small></span></button>' +
          '<button class="stat-card stat-blue" onclick="go(\'availability\')"><span class="stat-icon">' + icon("chart") + '</span><span class="stat-copy"><span class="stat-label">Duración estimada</span><strong>' + days + ' días</strong><small>Al consumo actual</small></span></button>' +
          '<button class="stat-card stat-blue" onclick="go(\'family-consumption\')"><span class="stat-icon">' + icon("history") + '</span><span class="stat-copy"><span class="stat-label">Consumo familiar</span><strong>' + fmt(state.familyConsumption) + ' L</strong><small>En esta semana</small></span></button>' +
        '</div>' +
        '<div class="dashboard-grid">' +
          '<section class="panel">' +
            '<div class="panel-heading"><div><span class="eyebrow">Disponibilidad comunal</span><h2>Nivel del reservorio</h2></div>' + badge(waterPct <= 25 ? "Nivel bajo" : "Suficiente", waterPct <= 25 ? "red" : "green") + '</div>' +
            '<div class="family-gauge"><div><strong>' + waterPct + '%</strong><span>disponible</span></div>' + progress(waterPct, waterPct <= 25 ? "red" : "blue") + '<p>El agua alcanzará aproximadamente <strong>' + days + ' días</strong>.</p></div>' +
          '</section>' +
          '<section class="panel">' +
            '<div class="panel-heading"><div><span class="eyebrow">Avisos</span><h2>Información importante</h2></div><button class="text-button" onclick="go(\'notices\')">Ver todos →</button></div>' +
            (state.notices.length
              ? '<div class="notice"><span class="notice-icon">' + icon("bell") + '</span><div><strong>' + state.notices[0].title + '</strong><p>' + state.notices[0].body + '</p><small>' + state.communityName + '</small></div></div>'
              : '<div class="empty">No hay avisos recientes.</div>') +
          '</section>' +
        '</div>' +
        renderMovements(state.movements.filter(function(m) { return m.detail.indexOf("Huamán") !== -1; })) +
      '</div>';
    }

    if (s === "incidents") return renderIncidentsScreen(state.profile === "admin");

    if (s === "availability") {
      return '<div class="content narrow">' +
        '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Disponibilidad de agua</h1><p>Estado actual del reservorio de la comunidad.</p></div></div></div>' +
        '<div class="projection-hero">' +
          '<div><span class="eyebrow">Reservorio comunal</span><strong>' + fmt(state.water) + ' L</strong><span>de ' + fmt(state.capacity) + ' litros</span>' + progress(waterPct) + '</div>' +
          '<div class="projection-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"></circle><circle cx="60" cy="60" r="50" style="stroke-dasharray:' + (waterPct * 3.14) + ' 314"></circle></svg><span>' + waterPct + '%</span></div>' +
        '</div>' +
      '</div>';
    }

    if (s === "quota") {
      return '<div class="content narrow">' +
        '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Mi cuota de agua</h1><p>Asignación transparente calculada según las personas de tu hogar.</p></div></div></div>' +
        renderAiCopilot("family") +
        '<section class="panel quota-card"><span class="quota-icon">' + icon("droplet", 32) + '</span><span>Cuota semanal asignada</span><strong>' + fmt(famHuaman.quota) + ' L</strong>' + badge("Disponible para entrega", "green") + progress(100, "green") + '</section>' +
        '<section class="panel"><div class="details-grid">' +
          '<div><small>Familia</small><strong>Familia Huamán</strong></div>' +
          '<div><small>Integrantes</small><strong>' + famHuaman.members + ' personas</strong></div>' +
          '<div><small>Asignación por persona</small><strong>' + Math.round(famHuaman.quota / famHuaman.members) + ' L / semana</strong></div>' +
          '<div><small>Estado</small>' + badge("Confirmada", "green") + '</div>' +
        '</div></section>' +
      '</div>';
    }

    if (s === "family-consumption") {
      return '<div class="content narrow">' +
        '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Consumo familiar</h1><p>Registra el consumo diario de tu hogar para controlar tu cuota.</p></div></div></div>' +
        '<div class="stats-grid three">' +
          '<div class="stat-card stat-blue"><span class="stat-icon">' + icon("droplet") + '</span><span class="stat-copy"><span class="stat-label">Consumo semanal</span><strong>' + fmt(state.familyConsumption) + ' L</strong><small>De ' + fmt(famHuaman.quota) + ' L asignados</small></span></div>' +
          '<div class="stat-card stat-green"><span class="stat-icon">' + icon("gauge") + '</span><span class="stat-copy"><span class="stat-label">Restante estimado</span><strong>' + fmt(Math.max(0, famHuaman.quota - state.familyConsumption)) + ' L</strong><small>De la cuota semanal</small></span></div>' +
          '<div class="stat-card stat-blue"><span class="stat-icon">' + icon("users") + '</span><span class="stat-copy"><span class="stat-label">Integrantes</span><strong>' + famHuaman.members + '</strong><small>Personas en el hogar</small></span></div>' +
        '</div>' +
        '<section class="panel"><form class="form" onsubmit="handleFamilyConsumption(event)">' +
          '<h2>Registrar consumo de hoy</h2>' +
          '<label class="field"><span>Cantidad consumida (litros)</span><div class="input-unit"><input id="fam-cons-amount" type="number" min="1" value="80" required /><span>L</span></div></label>' +
          '<button type="submit" class="btn btn-primary">Guardar consumo</button>' +
        '</form></section>' +
      '</div>';
    }

    if (s === "family-history") {
      return '<div class="content">' +
        '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Historial de mi familia</h1><p>Entregas y consumos registrados para la Familia Huamán.</p></div></div></div>' +
        renderMovements(state.movements.filter(function(m) { return m.detail.indexOf("Huamán") !== -1; })) +
      '</div>';
    }

    const noticeRows = state.notices.length
      ? state.notices.map(function(n) {
          return '<div class="notice"><span class="notice-icon ' + (n.tone === "green" ? "green" : "") + '">' + icon(n.tone === "green" ? "check" : n.tone === "red" ? "alert" : "bell") + '</span><div>' + badge(n.date, n.tone) + '<strong>' + n.title + '</strong><p>' + n.body + '</p></div></div>';
        }).join("")
      : '<div class="empty">No hay avisos comunitarios registrados.</div>';

    return '<div class="content narrow">' +
      '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Avisos comunitarios</h1><p>Comunicados sobre turnos, racionamiento y mantenimiento.</p></div></div></div>' +
      '<section class="panel" aria-label="Lista de avisos comunitarios">' + noticeRows + '</section>' +
    '</div>';
  }

  const status = reservePct < 30 ? "red" : reservePct < 55 ? "amber" : "green";
  const statusText = status === "red" ? "Reserva baja" : status === "amber" ? "Atención" : "Suficiente";

  if (s === "service-home") {
    return '<div class="content">' +
      '<div class="page-title"><div class="title-group"><div><span class="eyebrow">Puesto de Salud Santa Rosa</span><h1>Panel del servicio esencial</h1><p>Monitorea la reserva prioritaria para la atención de la comunidad.</p></div></div></div>' +
      '<div class="stats-grid">' +
        '<button class="stat-card stat-' + status + '" onclick="go(\'my-reserve\')"><span class="stat-icon">' + icon("shield") + '</span><span class="stat-copy"><span class="stat-label">Mi reserva</span><strong>' + fmt(state.reserve) + ' L</strong><small>' + reservePct + '% disponible</small></span></button>' +
        '<button class="stat-card stat-' + status + '"><span class="stat-icon">' + icon("check") + '</span><span class="stat-copy"><span class="stat-label">Estado</span><strong>' + statusText + '</strong><small>Reserva prioritaria</small></span></button>' +
        '<button class="stat-card stat-blue"><span class="stat-icon">' + icon("gauge") + '</span><span class="stat-copy"><span class="stat-label">Duración estimada</span><strong>' + Math.floor(state.reserve / 160) + ' días</strong><small>Consumo medio: 160 L/día</small></span></button>' +
        '<button class="stat-card stat-blue" onclick="go(\'service-consumption\')"><span class="stat-icon">' + icon("chart") + '</span><span class="stat-copy"><span class="stat-label">Consumo semanal</span><strong>' + fmt(state.serviceConsumption) + ' L</strong><small>Atención e higiene</small></span></button>' +
      '</div>' +
      '<div class="dashboard-grid">' +
        '<section class="panel">' +
          '<div class="panel-heading"><div><span class="eyebrow">Reserva protegida</span><h2>Nivel actual</h2></div>' + badge(statusText, status) + '</div>' +
          '<div class="reserve-number"><span class="stat-icon">' + icon("shield", 28) + '</span><div><strong>' + fmt(state.reserve) + ' L</strong><span>de ' + fmt(state.reserveCapacity) + ' L de capacidad</span></div></div>' +
          progress(reservePct, status) +
        '</section>' +
        '<section class="panel">' +
          '<div class="panel-heading"><div><span class="eyebrow">Acciones</span><h2>Gestión del servicio</h2></div></div>' +
          '<div class="quick-actions">' +
            '<button onclick="go(\'service-consumption\')"><span>' + icon("droplet") + '</span><div><strong>Registrar consumo</strong><small>Actualizar la reserva disponible</small></div></button>' +
            '<button onclick="go(\'request\')"><span>' + icon("send") + '</span><div><strong>Solicitar abastecimiento</strong><small>Informar una necesidad prioritaria</small></div></button>' +
          '</div>' +
        '</section>' +
      '</div>' +
      renderMovements(state.movements.filter(function(m) { return m.detail.indexOf("Puesto") !== -1; })) +
    '</div>';
  }

  if (s === "my-reserve") {
    return '<div class="content narrow">' +
      '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Mi reserva</h1><p>Agua protegida para el puesto de salud.</p></div></div></div>' +
      '<div class="projection-hero">' +
        '<div><span class="eyebrow">Reserva disponible</span><strong>' + fmt(state.reserve) + ' L</strong><span>de ' + fmt(state.reserveCapacity) + ' litros protegidos</span>' + progress(reservePct, status) + '</div>' +
        '<div class="projection-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"></circle><circle cx="60" cy="60" r="50" style="stroke-dasharray:' + (reservePct * 3.14) + ' 314"></circle></svg><span>' + reservePct + '%</span></div>' +
      '</div>' +
    '</div>';
  }

  if (s === "service-consumption") {
    return '<div class="content narrow">' +
      '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><span class="eyebrow">Puesto de salud</span><h1>Registrar consumo</h1><p>Actualiza la reserva indicando el uso realizado.</p></div></div></div>' +
      '<div class="alert alert-info">' + icon("shield") + '<div><strong>Reserva actual: ' + fmt(state.reserve) + ' L</strong><span>' + reservePct + '% de la capacidad protegida.</span></div></div>' +
      '<section class="panel"><form class="form" onsubmit="handleServiceConsumption(event)">' +
        '<label class="field"><span>Cantidad consumida (litros)</span><div class="input-unit"><input id="srv-cons-amount" type="number" min="1" value="120" required /><span>L</span></div></label>' +
        '<label class="field"><span>Motivo del consumo</span><select id="srv-cons-reason"><option>Atención de pacientes</option><option>Higiene</option><option>Limpieza</option></select></label>' +
        '<div class="form-actions"><button type="button" class="btn btn-secondary" onclick="back()">Cancelar</button><button type="submit" class="btn btn-primary">Guardar consumo</button></div>' +
      '</form></section>' +
    '</div>';
  }

  if (s === "request") {
    return '<div class="content narrow">' +
      '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><span class="eyebrow">Abastecimiento prioritario</span><h1>Solicitar abastecimiento</h1><p>Informa al líder comunitario la necesidad del puesto de salud.</p></div></div></div>' +
      '<section class="panel"><form class="form" onsubmit="handleRequestSupply(event)">' +
        '<label class="field"><span>Cantidad solicitada (litros)</span><div class="input-unit"><input id="req-amount" type="number" min="1" value="1500" required /><span>L</span></div></label>' +
        '<label class="field"><span>Motivo de la solicitud</span><textarea id="req-reason" rows="3">Garantizar la atención de pacientes</textarea></label>' +
        '<label class="field"><span>Prioridad</span><select><option>Alta</option><option>Normal</option></select></label>' +
        '<div class="form-actions"><button type="button" class="btn btn-secondary" onclick="back()">Cancelar</button><button type="submit" class="btn btn-danger">' + icon("send", 18) + ' Solicitar abastecimiento</button></div>' +
      '</form></section>' +
    '</div>';
  }

  const pendingRequests = state.movements.filter(function(m) { return m.pendingReceipt; });
  const pendingPanel = pendingRequests.length
    ? '<section class="panel" style="margin-bottom:20px; border-left:4px solid var(--amber, var(--red));">' +
        '<div class="panel-heading"><div><span class="eyebrow">Abastecimientos solicitados</span><h2>Confirmar recepción</h2></div></div>' +
        '<div class="data-table">' +
          pendingRequests.map(function(m) {
            return '<div class="table-row">' +
              '<span><strong>' + fmt(m.amount) + ' L</strong><small>' + m.detail + ' · ' + m.date + '</small></span>' +
              '<span>' + badge(m.requestStatus || "Solicitado", "amber") + '</span>' +
              '<span><button class="btn btn-primary" onclick="confirmSupplyReceipt(' + m.id + ')">Marcar como recibido</button></span>' +
            '</div>';
          }).join("") +
        '</div>' +
      '</section>'
    : '';

  return '<div class="content">' +
    '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver a la pantalla anterior">' + icon("arrow") + '</button><div><h1>Historial del puesto de salud</h1><p>Consumos y solicitudes de abastecimiento.</p></div></div></div>' +
    pendingPanel +
    renderMovements(state.movements.filter(function(m) { return m.detail.indexOf("Puesto") !== -1; })) +
  '</div>';
}

function adjustDistAmount(delta, baseSuggested) {
  const current = state.distCustomAmount !== null ? state.distCustomAmount : baseSuggested;
  state.distCustomAmount = Math.max(10, current + delta);
  render();
}

function enterProfile(p) {
  state.profile = p;
  state.loggedIn = true;
  state.trail = [];
  state.screen = p === "admin" ? "dashboard" : p === "family" ? "family-home" : "service-home";
  render();
}

/* === HU-34: validación real del código de comunidad === */
function handleJoinCommunity() {
  const code = document.getElementById("join-code").value.trim();
  const password = document.getElementById("join-password").value.trim();

  if (!code || !password) {
    state.accessError = "Completa el código de comunidad y la clave de acceso.";
    return render();
  }
  if (code.toUpperCase() !== state.communityCode.toUpperCase()) {
    state.accessError = "El código de comunidad ingresado no es válido. Verifica con tu administrador.";
    return render();
  }

  state.accessError = "";
  state.accessStep = "profiles";
  render();
}

/* === HU-01: registro real de administrador y configuración de la comunidad === */
function handleRegisterAdmin(e) {
  if (e) e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const community = document.getElementById("reg-community").value.trim();
  const phone = document.getElementById("reg-phone").value.trim();
  const password = document.getElementById("reg-password").value.trim();
  const capacity = Number(document.getElementById("reg-capacity").value);

  if (!name || !community || !phone || !password) {
    state.accessError = "Completa nombre completo, comunidad, teléfono y contraseña para continuar.";
    return render();
  }
  if (!capacity || capacity < 1000) {
    state.accessError = "Ingresa una capacidad de reservorio válida (mínimo 1,000 L).";
    return render();
  }

  state.adminProfile = { name: name, community: community, phone: phone };
  state.communityName = community;
  state.capacity = capacity;
  state.accessError = "";
  notify("Cuenta de administrador y comunidad creadas correctamente");
  enterProfile("admin");
}

function toggleOnline() {
  state.online = !state.online;
  if (state.online) {
    state.movements.forEach(function(m) { m.status = "Sincronizado"; });
    state.lastSyncedAt = new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });
    notify("Conexión recuperada · Registros sincronizados");
  } else {
    notify("Modo sin conexión activado");
  }
  render();
}

function syncNow() {
  if (!state.online) return;
  state.movements.forEach(function(m) { m.status = "Sincronizado"; });
  state.lastSyncedAt = new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });
  notify("Todos los registros están sincronizados");
  render();
}

function handleSupply(e) {
  e.preventDefault();
  const val = Number(document.getElementById("supply-amount").value);
  if (val <= 0) return notify("Ingresa una cantidad válida");
  state.water = Math.min(state.capacity, state.water + val);
  addMovement("Abastecimiento", "Ingreso al reservorio", val, "in");
  state.supplyRequestInProgress = false;
  notify(state.online ? "Abastecimiento registrado · Sugerencia IA actualizada" : "Guardado localmente · Pendiente de sincronizar");
  go("dashboard");
}

function handleDistribution(e) {
  e.preventDefault();
  const fam = document.getElementById("dist-family").value;
  const val = Number(document.getElementById("dist-amount").value);
  if (val > state.water) return notify("La cantidad supera el agua disponible");
  state.water -= val;
  state.distCustomAmount = null;
  addMovement("Distribución", fam, val, "out");
  notify(state.online ? "Distribución registrada correctamente" : "Guardado localmente · Pendiente de sincronizar");
  go("dashboard");
}

function handleAddFamily(e) {
  if (e) e.preventDefault();

  const nameInput = document.getElementById("new-fam-name");
  const personInput = document.getElementById("new-fam-person");
  const sectorInput = document.getElementById("new-fam-sector");
  const membersInput = document.getElementById("new-fam-members");

  if (!nameInput || !personInput) return;

  let rawName = nameInput.value.trim();
  const person = personInput.value.trim();
  const sector = sectorInput ? sectorInput.value : "Sector Norte";
  const members = Math.max(1, Number(membersInput ? membersInput.value : 1));

  if (!rawName || !person) {
    return notify("Completa el nombre de la familia y del jefe de hogar");
  }

  const finalName = rawName.toLowerCase().startsWith("familia ")
    ? rawName
    : "Familia " + rawName;

  const ai = getAiAnalysis();
  const initialQuota = members * ai.perPersonQuota;

  state.families.unshift({
    name: finalName,
    person: person,
    members: members,
    quota: initialQuota,
    sector: sector
  });

  state.searchFamily = "";
  state.showNewFamilyForm = false;

  notify("Familia agregada (" + finalName + ") · Cuota: " + initialQuota + " L");
  render();
}

function handleTransferReserve(e) {
  if (e) e.preventDefault();
  const institutionId = document.getElementById("transfer-institution").value;
  const val = Number(document.getElementById("transfer-amount").value);
  if (val <= 0 || val > state.water) return notify("Monto inválido o supera el agua disponible en el reservorio");

  const institution = state.essentialServices.find(function(s) { return s.id === institutionId; });
  const institutionName = institution ? institution.name : "Institución esencial";

  if (institutionId === "colegio") {
    if (state.schoolReserve + val > state.schoolReserveCapacity) return notify("Supera la capacidad máxima de la reserva escolar (" + fmt(state.schoolReserveCapacity) + " L)");
    state.water -= val;
    state.schoolReserve += val;
  } else {
    if (state.reserve + val > state.reserveCapacity) return notify("Supera la capacidad máxima de la reserva (" + fmt(state.reserveCapacity) + " L)");
    state.water -= val;
    state.reserve += val;
  }

  addMovement("Entrega a institución esencial", institutionName + " · Prioridad esencial", val, "out");
  notify("Se registró la entrega de " + fmt(val) + " L a " + institutionName);
  render();
}

function handleIssueRationingNotice(e) {
  if (e) e.preventDefault();
  const message = document.getElementById("rationing-message").value.trim();
  if (!message) return notify("Escribe un mensaje para la comunidad");
  state.notices.unshift({ id: Date.now(), tone: "red", title: "Aviso de racionamiento", body: message, date: "Hoy" });
  notify("Aviso de racionamiento publicado a la comunidad");
  render();
}

function handleScheduleMaintenance(e) {
  if (e) e.preventDefault();
  const date = document.getElementById("maintenance-date").value;
  const detail = document.getElementById("maintenance-detail").value.trim();
  if (!date || !detail) return notify("Completa la fecha y el motivo del corte");
  state.notices.unshift({ id: Date.now(), tone: "blue", title: "Corte programado por limpieza del reservorio", body: detail + ". Fecha programada: " + date + ".", date: "Hoy" });
  notify("Aviso de corte por limpieza publicado");
  render();
}

function handleAddIncident(e) {
  if (e) e.preventDefault();
  const type = document.getElementById("inc-type").value;
  const sector = document.getElementById("inc-sector").value;
  const severity = document.getElementById("inc-severity").value;
  const reporter = state.profile === "admin" ? "María Condori (Líder)" : "Luis Huamán";

  state.incidents.unshift({
    id: Date.now(),
    date: "Hoy",
    sector: sector,
    type: type,
    severity: severity,
    reporter: reporter,
    status: "En revisión"
  });
  notify(state.online ? "Incidencia reportada al comité" : "Reporte guardado localmente · Pendiente de sincronizar");
  render();
}

function resolveIncident(id) {
  const inc = state.incidents.find(function(i) { return i.id === id; });
  if (inc) {
    inc.status = "Resuelto";
    notify("Incidencia marcada como resuelta");
    render();
  }
}

function handleFamilyConsumption(e) {
  e.preventDefault();
  const val = Number(document.getElementById("fam-cons-amount").value);
  state.familyConsumption += val;
  addMovement("Consumo familiar", "Familia Huamán", val, "neutral");
  notify(state.online ? "Consumo familiar registrado" : "Guardado localmente · Pendiente de sincronizar");
  go("family-home");
}

function handleServiceConsumption(e) {
  e.preventDefault();
  const val = Number(document.getElementById("srv-cons-amount").value);
  const reason = document.getElementById("srv-cons-reason").value;
  if (val > state.reserve) return notify("La cantidad supera la reserva disponible");
  state.reserve -= val;
  state.serviceConsumption += val;
  addMovement("Consumo esencial", "Puesto de salud · " + reason, val, "out");
  notify(state.online ? "Consumo registrado correctamente" : "Guardado localmente · Pendiente de sincronizar");
  go("service-home");
}

function handleRequestSupply(e) {
  e.preventDefault();
  const val = Number(document.getElementById("req-amount").value);
  const reason = document.getElementById("req-reason").value;
  addMovement("Solicitud de abastecimiento", "Puesto de salud · " + reason, val, "neutral", { pendingReceipt: true, requestStatus: "Solicitado" });
  notify(state.online ? "Solicitud enviada correctamente" : "Solicitud guardada · Pendiente de sincronizar");
  go("service-history");
}

/* === HU-48: confirmación de recepción de un abastecimiento solicitado === */
function confirmSupplyReceipt(id) {
  const m = state.movements.find(function(mv) { return mv.id === id; });
  if (!m || !m.pendingReceipt) return;
  state.reserve = Math.min(state.reserveCapacity, state.reserve + m.amount);
  m.pendingReceipt = false;
  m.requestStatus = "Recibido";
  m.receivedDate = "Hoy";
  notify("Recepción confirmada · Reserva actualizada con " + fmt(m.amount) + " L");
  render();
}

function handleSaveSettings(e) {
  e.preventDefault();
  const newName = document.getElementById("cfg-name").value.trim();
  const newCap = Number(document.getElementById("cfg-capacity").value);
  if (!newName || newCap < 1000) return notify("Ingresa un nombre válido y capacidad mínima de 1,000 L");
  state.communityName = newName;
  state.capacity = newCap;
  if (state.water > state.capacity) state.water = state.capacity;
  notify("Configuración guardada correctamente");
  render();
}

/* === HU-08: configuración de reserva prioritaria para servicios esenciales === */
function handleUpdateReserveConfig(e) {
  if (e) e.preventDefault();
  const reserveCap = Number(document.getElementById("cfg-reserve-capacity").value);
  const schoolCap = Number(document.getElementById("cfg-school-capacity").value);
  const schoolMin = Number(document.getElementById("cfg-school-min").value);
  if (!reserveCap || reserveCap < 1 || !schoolCap || schoolCap < 1 || schoolMin < 0) {
    return notify("Ingresa valores válidos para las reservas esenciales");
  }
  state.reserveCapacity = reserveCap;
  state.schoolReserveCapacity = schoolCap;
  state.schoolReserveMin = schoolMin;
  if (state.reserve > state.reserveCapacity) state.reserve = state.reserveCapacity;
  if (state.schoolReserve > state.schoolReserveCapacity) state.schoolReserve = state.schoolReserveCapacity;
  notify("Reservas de servicios esenciales actualizadas");
  render();
}

/* === HU-11: marcar la solicitud de abastecimiento como "en gestión" === */
function markSupplyRequestInProgress() {
  state.supplyRequestInProgress = true;
  notify("Solicitud de abastecimiento marcada como 'en gestión'");
  render();
}

function handleAddEssentialService(e) {
  if (e) e.preventDefault();
  const name = document.getElementById("new-svc-name").value.trim();
  const type = document.getElementById("new-svc-type").value.trim();
  if (!name || !type) return notify("Completa el nombre y el tipo del nuevo servicio esencial");
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || ("servicio-" + Date.now());
  state.essentialServices.push({ id: id, name: name, type: type });
  notify("Servicio esencial \"" + name + "\" definido correctamente");
  render();
}

function render() {
  const adminName = state.adminProfile ? state.adminProfile.name : "María Condori";
  const adminInitials = adminName.split(" ").filter(Boolean).slice(0, 2).map(function(w) { return w[0]; }).join("").toUpperCase() || "MC";
  const profiles = {
    admin: { initials: adminInitials, name: adminName, role: "Líder comunitario" },
    family: { initials: "LH", name: "Luis Huamán", role: "Jefe de familia" },
    service: { initials: "PS", name: "Puesto de Salud", role: "Servicio esencial" }
  };
  const profileInfo = profiles[state.profile];
  const navItems = state.profile ? NAVS[state.profile] : [];

  let mainBody = "";
  if (!state.loggedIn) {
    mainBody = renderAccess();
  } else {
    const navButtons = navItems.map(function(item) {
      return '<button class="' + (state.screen === item[0] ? 'active' : '') + '" onclick="go(\'' + item[0] + '\')"' + (state.screen === item[0] ? ' aria-current="page"' : '') + '>' + icon(item[2]) + '<span>' + item[1] + '</span></button>';
    }).join("");

    mainBody = '<div class="product-shell">' +
      '<aside class="sidebar ' + (state.mobileMenu ? 'open' : '') + '">' +
        '<div class="brand"><span class="brand-mark">' + icon("droplet") + '</span><div><strong>AquaComunidad</strong><small>Agua que nos une</small></div></div>' +
        '<div class="profile-chip"><span class="avatar">' + profileInfo.initials + '</span><div><strong>' + profileInfo.name + '</strong><small>' + profileInfo.role + '</small></div></div>' +
        '<nav aria-label="Navegación principal">' + navButtons + '</nav>' +
        '<button class="logout" onclick="state.loggedIn=false; state.profile=null; state.accessStep=\'welcome\'; render()">' + icon("logout") + '<span>Cerrar sesión</span></button>' +
      '</aside>' +
      (state.mobileMenu ? '<button class="scrim" onclick="state.mobileMenu=false; render()" aria-label="Cerrar menú de navegación"></button>' : '') +
      '<main class="main">' +
        '<div class="mobile-header">' +
          '<button onclick="state.mobileMenu=true; render()" aria-label="Abrir menú de navegación" aria-expanded="' + (state.mobileMenu ? "true" : "false") + '">' + icon("menu") + '</button>' +
          '<strong>AquaComunidad</strong>' +
          '<span class="status-orb ' + (state.online ? 'green' : 'amber') + '"></span>' +
        '</div>' +
        renderScreen() +
      '</main>' +
    '</div>';
  }

  document.getElementById("root").innerHTML =
    '<div class="app ' + (state.mode === "mobile" ? "forced-mobile" : "") + '">' +
      '<header class="prototype-bar">' +
        '<div class="brand-mini"><span class="brand-mark">' + icon("droplet", 17) + '</span><span>AquaComunidad</span></div>' +
        '<div class="mode-switch">' +
          '<button class="' + (state.mode === "web" ? "active" : "") + '" onclick="state.mode=\'web\'; render()">WEB</button>' +
          '<button class="' + (state.mode === "mobile" ? "active" : "") + '" onclick="state.mode=\'mobile\'; render()">MOBILE</button>' +
        '</div>' +
        '<div class="connection ' + (state.online ? "is-online" : "is-offline") + '">' +
          icon(state.online ? "wifi" : "offline", 17) +
          '<span>' + (state.online ? "Con conexión" : "Sin conexión") + '</span>' +
          '<button onclick="toggleOnline()" title="Cambiar estado de conexión" aria-label="Cambiar estado de conexión (' + (state.online ? "conectado" : "sin conexión") + ')" aria-pressed="' + (state.online ? "true" : "false") + '"><span></span></button>' +
        '</div>' +
      '</header>' +
      mainBody +
      (state.loggedIn ? renderAssistant() : '') +
      (state.toast ? '<div class="toast"><span>' + icon("check", 18) + '</span>' + state.toast + '</div>' : '') +
    '</div>';

  saveState();
}

loadState();
render();