/*
  24 DÍAS PARA TI — CONTENIDO EDITABLE
  Cambia title, category, message y signoff.
  Para añadir archivos, coloca imágenes/audios en la carpeta assets/
  y escribe, por ejemplo: image: "assets/recuerdo-03.jpg"
  o audio: "assets/audio-07.mp3"
  Para un enlace externo: link: "https://..."
*/
const CALENDAR_YEAR = 2026;
const STORAGE_KEY = "24-dias-para-ti-opened-v1";
const PREVIEW_MODE = new URLSearchParams(window.location.search).get("preview") === "1";

const surprises = [
  { title: "Bienvenida a nuestro diciembre", category: "EL COMIENZO DE ALGO BONITO", type: "letter", art: "🎄", message: "Quería que este diciembre tuviera algo diferente para ti.\n\nAsí que preparé 24 pequeñas sorpresas. Algunas son recuerdos, otras son palabras y otras son planes que quiero compartir contigo.\n\nNo importa qué tan grande o pequeño sea cada detalle; lo importante es que, detrás de cada uno, hay un pedacito de mí pensando en ti.", signoff: "Que comience nuestra pequeña magia. ♡" },
  { title: "Una de mis cosas favoritas de ti", category: "UN DETALLE QUE ADORO", type: "note", art: "✨", message: "Me encanta esa forma tan tuya de hacer especiales hasta los momentos más sencillos. A veces no necesitas hacer nada extraordinario: simplemente ser tú ya es suficiente para cambiarme el día.", signoff: "Nunca dejes de ser tú. ♡" },
  { title: "Un recuerdo para guardar", category: "UN PEDACITO DE NOSOTROS", type: "photo", art: "📷", message: "Hay momentos que quisiera poner en pausa para poder volver a ellos cuando los extrañe. Este es uno de esos.\n\nAquí irá una fotografía especial y la historia que hay detrás de ella.", image: "", signoff: "Ojalá vengan muchos recuerdos más." },
  { title: "Una canción para ti", category: "PONLE PLAY A ESTE DÍA", type: "music", art: "♫", message: "Hay canciones que, sin proponérselo, terminan teniendo nombre y apellido. Esta es una de ellas.\n\nEscúchala pensando en nosotros.", audio: "", link: "", signoff: "Esta canción tiene un pedacito de ti." },
  { title: "Cinco razones para sonreír", category: "CINCO PEQUEÑAS CERTEZAS", type: "note", art: "♡", message: "1. Tu manera de sonreír.\n2. La forma en que haces que todo se sienta más bonito.\n3. Tus ocurrencias inesperadas.\n4. Lo especial que eres incluso sin darte cuenta.\n5. Que seas tú, simplemente tú.", signoff: "Y podría seguir escribiendo…" },
  { title: "Un recuerdo que quiero repetir", category: "VOLVERÍA A ELEGIR ESE MOMENTO", type: "photo", art: "❄", message: "Hay días que se quedan guardados de una manera distinta. Este es uno de ellos.\n\nAquí pondré una foto de ese momento y te contaré por qué me gustaría vivirlo otra vez.", image: "", signoff: "Que la vida nos regale más días así." },
  { title: "Un mensaje en mi voz", category: "UN RATITO CERCA, AUNQUE SEA EN AUDIO", type: "audio", art: "🎧", message: "Hoy no quería escribirte. Quería que pudieras escucharme.\n\nAquí encontrarás un audio preparado especialmente para ti.", audio: "", signoff: "Dale play cuando tengas un momento." },
  { title: "Vale por muchos abrazos", category: "CUPÓN CANJEABLE", type: "coupon", art: "🎟", message: "Este cupón es válido por:\n\nUN ABRAZO LARGO, SIN PRISA Y SIN FECHA DE VENCIMIENTO.\n\nCondiciones: se puede reclamar cuando quieras. No tiene límite de uso y no necesita explicación.", signoff: "Canjeable conmigo. ♡" },
  { title: "Una pequeña historia", category: "ÉRASE UNA VEZ… NOSOTROS", type: "letter", art: "📜", message: "A veces pienso que las historias más bonitas no empiezan con grandes acontecimientos, sino con pequeños momentos que, sin saberlo, terminan significándolo todo.\n\nMe gusta la historia que estamos escribiendo, a nuestro ritmo, con nuestras risas, conversaciones y momentos inesperados.", signoff: "Y todavía quedan muchas páginas." },
  { title: "Una playlist para acompañarte", category: "UN POQUITO DE MÚSICA", type: "music", art: "♫", message: "Preparé una pequeña selección de canciones para que te acompañen, te hagan sonreír y, quizá, te recuerden a mí.\n\nAquí irá el enlace a nuestra playlist.", link: "", signoff: "Escúchala cuando quieras sentirme cerquita." },
  { title: "Tenemos una cita pendiente", category: "INVITACIÓN OFICIAL", type: "ticket", art: "🎬", message: "Se te invita oficialmente a una cita conmigo.\n\nDestino: por descubrir.\nAcompañante: yo, por supuesto.\nPlan: pasar un rato bonito contigo.\nFecha: la que acordemos.\n\nEste boleto no se vence.", signoff: "Aceptas bajo tu propio riesgo: puede haber muchos besos." },
  { title: "Doce cosas que quiero vivir contigo", category: "UNA LISTA PARA EL FUTURO", type: "letter", art: "12", message: "Quiero compartir contigo planes grandes y pequeños: conocer lugares nuevos, probar comidas, ver películas, caminar sin afán, celebrar logros, descubrir canciones, cocinar algo juntos, reír hasta tarde, tomar fotografías, aprender cosas, acompañarnos en días difíciles y seguir construyendo recuerdos.\n\nNo tienen que pasar todas pronto. Me gusta la idea de vivirlas pieza a pieza.", signoff: "Sin prisa, pero con muchas ganas." },
  { title: "Una foto, mil palabras", category: "OTRO INSTANTE FAVORITO", type: "photo", art: "♡", message: "Esta imagen guarda algo que las palabras no siempre alcanzan a explicar.\n\nAquí irá otra fotografía especial, acompañada de una pequeña dedicatoria.", image: "", signoff: "Qué bonito coincidir contigo." },
  { title: "Vale por un masaje", category: "CUPÓN CANJEABLE", type: "coupon", art: "🎟", message: "Este cupón te da derecho a un masaje relajante, sin mirar el reloj y con atención exclusiva.\n\nTú eliges el día. Yo pongo las manos y las ganas de consentirte.", signoff: "Válido cuando lo necesites. ♡" },
  { title: "Para un día difícil", category: "ABRE ESTO CUANDO LO NECESITES", type: "letter", art: "💌", message: "Si hoy el día pesa un poquito más, quiero recordarte algo: no tienes que poder con todo al mismo tiempo.\n\nRespira. Date permiso de descansar. No olvides lo valiosa, capaz y maravillosa que eres.\n\nOjalá pudiera darte un abrazo ahora mismo. Mientras tanto, guarda estas palabras para cuando las necesites.", signoff: "Estoy de tu lado. ♡" },
  { title: "Nuestro lado divertido", category: "UNA SONRISA PARA HOY", type: "photo", art: "☃", message: "No todo tiene que ser poesía y romanticismo. También quiero guardar nuestras ocurrencias, chistes y momentos en los que terminamos riéndonos por cualquier cosa.\n\nAquí irá una foto o recuerdo divertido.", image: "", signoff: "Contigo también me encanta hacer el ridículo." },
  { title: "Una promesa para el futuro", category: "DESPACITO, PIEZA A PIEZA", type: "letter", art: "⭐", message: "No puedo prometer que todos los días serán perfectos. Sí puedo prometer que quiero seguir construyendo momentos bonitos contigo, escucharte, aprender, cuidar lo que compartimos y celebrar cada pequeño paso.\n\nComo esas cosas que se arman con paciencia, quiero que lo nuestro se construya despacio, pieza a pieza.", signoff: "Lo bonito también se construye. ♡" },
  { title: "Una cita sorpresa", category: "TU PRÓXIMO PLAN", type: "ticket", art: "🎁", message: "Tengo un plan para nosotros.\n\nLa misión: arreglarnos, salir y disfrutar una experiencia diferente.\n\nEl lugar y la fecha los coordinaremos juntos. Tú solo trae tus ganas de pasarla bonito.", signoff: "La invitación corre por mi cuenta." },
  { title: "Una canción que me recuerda a ti", category: "ESTA TAMBIÉN ES TUYA", type: "music", art: "♫", message: "Hay melodías que se convierten en recuerdos. Esta canción me hace pensar en ti por una razón muy sencilla: me recuerda lo bonito que es tenerte en mi vida.", audio: "", link: "", signoff: "Ojalá te guste tanto como a mí." },
  { title: "Un pequeño regalo", category: "ALGO PARA TI", type: "gift", art: "🎀", message: "Hoy hay una sorpresa un poquito diferente.\n\nAquí puedes descubrir una pista sobre un regalo físico o encontrar las instrucciones para recogerlo.", image: "", link: "", signoff: "Porque verte sonreír también es un regalo." },
  { title: "Nuestros próximos planes", category: "COSAS QUE AÚN NOS ESPERAN", type: "note", art: "🌟", message: "Quiero que tengamos una lista de planes por cumplir: un lugar por conocer, una comida por probar, una película por ver, una foto por tomar y muchos momentos por inventar.\n\nPodemos ir tachándolos juntos, uno por uno.", signoff: "El futuro también puede ser una aventura." },
  { title: "Una invitación especial", category: "RESERVA ESTE MOMENTO", type: "ticket", art: "✉", message: "Esta es una invitación para compartir un momento especial conmigo.\n\nNo necesitas preparar nada. Solo reservar un espacio para nosotros y dejarte sorprender.", signoff: "Tengo muchas ganas de ese día." },
  { title: "Lo que significas para mí", category: "CASI LLEGAMOS A NAVIDAD", type: "letter", art: "❤️", message: "Quiero que sepas que tu presencia hace que muchos días tengan algo especial. Me gusta conocerte, descubrir nuevas cosas de ti y encontrar motivos para agradecer que nuestros caminos se hayan cruzado.\n\nNo siempre encuentro las palabras exactas, pero hoy quería intentarlo: eres alguien muy importante para mí.", signoff: "Gracias por ser parte de mis días." },
  { title: "Feliz Navidad, mi persona bonita", category: "NUESTRA ÚLTIMA VENTANITA", type: "final", art: "🎄", message: "Llegaste al día 24. ❤️\n\nDurante estos días abriste pequeñas ventanas que guardaban palabras, recuerdos, canciones y planes. Pero si algo quiero que te lleves de todo esto es que cada detalle fue preparado pensando en ti.\n\nGracias por permitirme compartir contigo un poquito de esta magia. Ojalá esta sea solo una de muchas navidades en las que podamos crear recuerdos, cumplir planes y seguir construyendo algo bonito, despacio y pieza a pieza.\n\nFeliz Navidad, Angela. Te quiero.", signoff: "Con todo mi cariño. ♡", image: "" }
];

const grid = document.getElementById("calendar-grid");
const modal = document.getElementById("surprise-modal");
const opened = new Set(readOpened());
let activeDay = null;

function readOpened() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function saveOpened() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened]));
}
function todayDay() {
  const now = new Date();
  if (now.getFullYear() !== CALENDAR_YEAR || now.getMonth() !== 11) return now.getFullYear() > CALENDAR_YEAR || (now.getFullYear() === CALENDAR_YEAR && now.getMonth() > 11) ? 24 : 0;
  return now.getDate();
}
function canOpen(day) { return PREVIEW_MODE || day <= todayDay(); }
function artFor(item, day) { return item.art || (day % 2 ? "✦" : "♡"); }

function renderCalendar() {
  grid.innerHTML = "";
  surprises.forEach((item, index) => {
    const day = index + 1;
    const isOpened = opened.has(day);
    const isLocked = !canOpen(day) && !isOpened;
    const button = document.createElement("button");
    button.className = `door${isOpened ? " opened" : ""}${isLocked ? " locked" : ""}`;
    button.type = "button";
    button.disabled = isLocked;
    button.setAttribute("aria-label", isLocked ? `Día ${day}, todavía cerrado` : `Abrir día ${day}: ${item.title}`);
    const number = String(day).padStart(2, "0");
    if (isOpened) {
      button.innerHTML = `<span class="door-number">${number}</span><span class="opened-preview">${escapeHtml(item.title)}</span><span class="door-label">Descubierto ♡</span>`;
    } else {
      button.innerHTML = `<span class="door-number">${number}</span><span class="door-art">${artFor(item, day)}</span><span class="door-label">${isLocked ? "Espera un poquito" : "Abrir sorpresa"}</span>`;
    }
    button.addEventListener("click", () => openSurprise(day));
    grid.appendChild(button);
  });
  updateProgress();
}
function updateProgress() {
  const count = opened.size;
  const percent = Math.round(count / 24 * 100);
  document.getElementById("progress-label").textContent = `${count} de 24 sorpresas`;
  document.getElementById("progress-percent").textContent = `${percent}%`;
  document.getElementById("progress-fill").style.width = `${percent}%`;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[ch]));
}
function renderMedia(item) {
  const slot = document.getElementById("media-slot");
  slot.innerHTML = "";
  if (item.image) {
    const img = document.createElement("img");
    img.src = item.image; img.alt = "Recuerdo especial"; slot.appendChild(img);
  }
  if (item.audio) {
    const audio = document.createElement("audio");
    audio.controls = true; audio.preload = "none"; audio.src = item.audio; slot.appendChild(audio);
  }
  if (item.link) {
    const a = document.createElement("a");
    a.href = item.link; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.textContent = item.type === "music" ? "Escuchar la playlist ↗" : "Abrir mi sorpresa ↗";
    slot.appendChild(a);
  }
  if (!item.image && !item.audio && !item.link && ["photo", "music", "audio", "gift"].includes(item.type)) {
    const placeholder = document.createElement("div");
    placeholder.className = "media-placeholder";
    const prompts = {
      photo: "Aquí añadiremos la fotografía elegida y ese pequeño recuerdo que la acompaña.",
      music: "Aquí añadiremos el enlace de la canción o playlist.",
      audio: "Aquí añadiremos tu grabación de voz.",
      gift: "Aquí añadiremos la pista, imagen o detalle del regalo."
    };
    placeholder.textContent = prompts[item.type];
    slot.appendChild(placeholder);
  }
}
function openSurprise(day) {
  if (!canOpen(day)) {
    showToast(`Esta ventanita se abre el ${day} de diciembre. ♡`);
    return;
  }
  activeDay = day;
  const item = surprises[day - 1];
  document.getElementById("modal-day").textContent = `DÍA ${String(day).padStart(2, "0")}`;
  document.getElementById("surprise-category").textContent = item.category || "UNA SORPRESA PARA TI";
  document.getElementById("surprise-title").textContent = item.title;
  document.getElementById("surprise-message").textContent = item.message;
  document.getElementById("surprise-signoff").textContent = item.signoff || "Con cariño. ♡";
  renderMedia(item);

  const stage = document.getElementById("reveal-stage");
  stage.classList.remove("reveal-scroll", "reveal-gift");
  // Alternate the two main reveals: odd days = scroll, even days = gift.
  const useScroll = day % 2 === 1;
  void stage.offsetWidth;
  stage.classList.add(useScroll ? "reveal-scroll" : "reveal-gift");

  modal.classList.add("visible");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (!opened.has(day)) {
    opened.add(day);
    saveOpened();
    renderCalendar();
  }
}
function closeModal() {
  modal.classList.remove("visible");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeDay = null;
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

document.getElementById("modal-close").addEventListener("click", closeModal);
document.getElementById("modal-done").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && modal.classList.contains("visible")) closeModal(); });

function makeSnow() {
  const layer = document.querySelector(".snow-layer");
  for (let i = 0; i < 24; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = i % 4 === 0 ? "✦" : "·";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.animationDuration = `${9 + Math.random() * 14}s`;
    flake.style.animationDelay = `${-Math.random() * 18}s`;
    flake.style.fontSize = `${8 + Math.random() * 10}px`;
    layer.appendChild(flake);
  }
}
if (PREVIEW_MODE) {
  const preview = document.createElement("div");
  preview.textContent = "MODO DE PREVISUALIZACIÓN · todas las puertas están habilitadas";
  preview.style.cssText = "position:sticky;top:0;z-index:30;text-align:center;background:#5b3037;color:#fff7ed;padding:7px 10px;font-size:11px;letter-spacing:.06em";
  document.body.prepend(preview);
}
makeSnow();
renderCalendar();
