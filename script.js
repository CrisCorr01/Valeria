/*
  24 DÍAS PARA TI — CONTENIDO EDITABLE
  IMPORTANTE: el día de cada sorpresa es su POSICIÓN en el arreglo `surprises` (la 1.ª es el día 1, etc.).
  Puedes editar o añadir campos (image, video, audio, link) dentro de una sorpresa sin afectar el progreso,
  pero NO reordenes, insertes ni borres sorpresas, ni cambies STORAGE_KEY o CALENDAR_YEAR.
  Cambia title, category, message y signoff.
  Para añadir archivos, coloca imágenes/audios en la carpeta assets/
  y escribe, por ejemplo: image: "assets/recuerdo-03.jpg"
  o audio: "assets/audio-07.mp3"
  Para un enlace externo: link: "https://..."
*/
const CALENDAR_YEAR = 2026;
const STORAGE_KEY = "24-dias-para-ti-opened-v1";
// Registro de aperturas en Google Sheets (ver LEEME-REGISTRO.md). Pega aquí la URL de tu Apps Script; vacío = desactivado.
const TRACKING_URL = "";
const LAYOUT_DESKTOP = [[[3,2], [2,2], [1,2]], [[1,2], [1,2], [1,2], [1,2], [1,2], [1,2]], [[1,3], [2,3], [1,3], [2,3]], [[2,2], [1,2], [1,2], [2,2]], [[1,2], [2,2], [3,2]], [[1,3], [1,3], [1,3], [3,3]]].flat(); // [columnas, filas] · 6 columnas
const LAYOUT_TABLET = [[[2,2], [1,2], [1,2]], [[1,2], [1,2], [1,2], [1,2]], [[1,2], [2,2], [1,2]], [[1,2], [1,2], [1,2], [1,2]], [[2,2], [2,2]], [[1,2], [1,2], [2,2]], [[1,2], [1,2], [1,2], [1,2]], [[4,2]]].flat();  // 4 columnas (≤760px)
const LAYOUT_PHONE = [[[2,2], [1,2]], [[1,2], [1,2], [1,2]], [[1,2], [2,2]], [[1,2], [1,2], [1,2]], [[2,2], [1,2]], [[1,2], [1,2], [1,2]], [[1,2], [2,2]], [[1,2], [1,2], [1,2]], [[2,2], [1,2]], [[1,2], [2,2]]].flat();   // 3 columnas (≤390px)
const PREVIEW_MODE = window.FORCE_PREVIEW === true || new URLSearchParams(window.location.search).get("preview") === "1";

const surprises = [
  { title: "Bienvenida a nuestro diciembre", category: "EL COMIENZO DE ALGO BONITO", type: "letter", art: "🎄", message: "Quería que este diciembre tuviera algo diferente para ti.\n\nAsí que preparé 24 pequeñas sorpresas. Algunas son recuerdos, otras son palabras y otras son planes que quiero compartir contigo.\n\nNo importa qué tan grande o pequeño sea cada detalle; lo importante es que, detrás de cada uno, hay un pedacito de mí pensando en ti.", signoff: "Que comience nuestra pequeña magia. ♡" },
  { title: "Una de mis cosas favoritas de ti", category: "UN DETALLE QUE ADORO", type: "note", art: "✨", message: "Me encanta esa forma tan tuya de hacer especiales hasta los momentos más sencillos. A veces no necesitas hacer nada extraordinario: simplemente ser tú ya es suficiente para cambiarme el día.", signoff: "Nunca dejes de ser tú. ♡" },
  { title: "Un recuerdo para guardar", category: "UN PEDACITO DE NOSOTROS", type: "photo", art: "📷", message: "Hay momentos que quisiera poner en pausa para poder volver a ellos cuando los extrañe. Este es uno de esos. Guarda este recuerdo bonito; es uno de esos instantes que merecen quedarse con nosotros.", image: "assets/foto-dia-03.jpg", signoff: "Ojalá vengan muchos recuerdos más." },
  { title: "Una canción para ti", category: "PONLE PLAY A ESTE DÍA", type: "music", art: "♫", message: "Hay canciones que, sin proponérselo, terminan teniendo nombre y apellido. Esta es una de ellas. Escúchala pensando en nosotros.", audio: "assets/solo-para-ti-camila.mp3", links: [{ label: "Abrir en Spotify ↗", url: "https://open.spotify.com/search/S%C3%B3lo%20Para%20Ti%20Camila" }], signoff: "Esta canción tiene un pedacito de ti." },
  { title: "Cinco razones para sonreír", category: "CINCO PEQUEÑAS CERTEZAS", type: "note", art: "♡", message: "1. Tu manera de sonreír.\n2. La forma en que haces que todo se sienta más bonito.\n3. Tus ocurrencias inesperadas.\n4. Lo especial que eres incluso sin darte cuenta.\n5. Que seas tú, simplemente tú.", signoff: "Y podría seguir escribiendo…" },
  { title: "Un recuerdo que quiero repetir", category: "VOLVERÍA A ELEGIR ESE MOMENTO", type: "photo", art: "❄", message: "Hay días que se quedan guardados de una manera distinta. Este es uno de ellos. Me gusta tener recuerdos así, de esos que al volver a verlos nos regalan otra vez un poquito de felicidad.", image: "assets/foto-dia-06.jpg", signoff: "Que la vida nos regale más días así." },
  { title: "Un recuerdo que sonó a música", category: "PUENTE DE BOYACÁ · FONSECA", type: "photo", art: "🎶", message: "Qué bonito fue compartir contigo aquella visita al Puente de Boyacá y encontrarnos con la música de Fonseca. Hay momentos que se vuelven especiales no solo por el lugar o por lo que sucede, sino por la persona con quien los vivimos. Quise guardar un pedacito de ese día para que podamos volver a él cuando queramos.", video: "assets/video-dia-07.mp4", audio: "assets/ven-fonseca.mp3", links: [{ label: "Abrir en Spotify ↗", url: "https://open.spotify.com/search/VEN%20Fonseca" }], signoff: "Uno de esos recuerdos que me alegra haber vivido contigo. ♡" },
  { title: "Vale por muchos abrazos", category: "CUPÓN CANJEABLE", type: "coupon", art: "🎟", message: "Este cupón es válido por:\n\nUN ABRAZO LARGO, SIN PRISA Y SIN FECHA DE VENCIMIENTO.\n\nCondiciones: se puede reclamar cuando quieras. No tiene límite de uso y no necesita explicación.", signoff: "Canjeable conmigo. ♡" },
  { title: "Una pequeña historia", category: "ÉRASE UNA VEZ… NOSOTROS", type: "letter", art: "📜", message: "A veces pienso que las historias más bonitas no empiezan con grandes acontecimientos, sino con pequeños momentos que, sin saberlo, terminan significándolo todo.\n\nMe gusta la historia que estamos escribiendo, a nuestro ritmo, con nuestras risas, conversaciones y momentos inesperados.", signoff: "Y todavía quedan muchas páginas." },
  { title: "Una playlist para acompañarte", category: "UN POQUITO DE MÚSICA", type: "music", art: "♫", message: "Preparé una pequeña selección de canciones para que te acompañen, te hagan sonreír y, quizá, te recuerden a mí. Esta es nuestra playlist: ponle play cuando quieras.", link: "https://open.spotify.com/playlist/40WVFlb8eO9GKqYqi83lMY?si=6adb5a672b234144", signoff: "Escúchala cuando quieras sentirme cerquita." },
  { title: "Tenemos una cita pendiente", category: "INVITACIÓN OFICIAL", type: "ticket", art: "🎬", message: "Se te invita oficialmente a una cita conmigo.\n\nDestino: por descubrir.\nAcompañante: yo, por supuesto.\nPlan: pasar un rato bonito contigo.\nFecha: la que acordemos.\n\nEste boleto no se vence.", signoff: "Aceptas bajo tu propio riesgo: puede haber muchos besos." },
  { title: "Doce cosas que quiero vivir contigo", category: "UNA LISTA PARA EL FUTURO", type: "letter", art: "12", message: "Quiero compartir contigo planes grandes y pequeños: conocer lugares nuevos, probar comidas, ver películas, caminar sin afán, celebrar logros, descubrir canciones, cocinar algo juntos, reír hasta tarde, tomar fotografías, aprender cosas, acompañarnos en días difíciles y seguir construyendo recuerdos.\n\nNo tienen que pasar todas pronto. Me gusta la idea de vivirlas pieza a pieza.", signoff: "Sin prisa, pero con muchas ganas." },
  { title: "Una foto, mil palabras", category: "OTRO INSTANTE FAVORITO", type: "photo", art: "♡", message: "Hay algo que me encanta de esta fotografía: estabas distraída, siendo tú, sin posar ni darte cuenta de que te estaba mirando. Quizá por eso me gusta tanto. A veces los momentos más bonitos aparecen cuando no estamos intentando crearlos.", image: "assets/foto-dia-13.jpg", signoff: "Qué bonito coincidir contigo." },
  { title: "Vale por un masaje", category: "CUPÓN CANJEABLE", type: "coupon", art: "🎟", message: "Este cupón te da derecho a un masaje relajante, sin mirar el reloj y con atención exclusiva.\n\nTú eliges el día. Yo pongo las manos y las ganas de consentirte.", signoff: "Válido cuando lo necesites. ♡" },
  { title: "Para un día difícil", category: "ABRE ESTO CUANDO LO NECESITES", type: "letter", art: "💌", message: "Si hoy el día pesa un poquito más, quiero recordarte algo: no tienes que poder con todo al mismo tiempo.\n\nRespira. Date permiso de descansar. No olvides lo valiosa, capaz y maravillosa que eres.\n\nOjalá pudiera darte un abrazo ahora mismo. Mientras tanto, guarda estas palabras para cuando las necesites.", signoff: "Estoy de tu lado. ♡" },
  { title: "Desde que llegaste", category: "UN POEMA PARA TI", type: "poem", art: "🌙", message: "No sé en qué momento sucedió,\nni en qué instante exacto cambió todo,\npero un día llegaste tú\ny, sin darte cuenta,\ncomenzaste a iluminar lugares de mí\nque ni siquiera sabía que estaban apagados.\n\nY es curioso,\nporque antes de ti también había días bonitos,\nhabía canciones, sueños y motivos para sonreír;\npero desde que apareciste,\ntodo parece tener un color distinto,\ncomo si la vida hubiera estado esperando\na que llegaras para mostrarme\nlo bonita que también podía ser.\n\nNo sé cómo explicarte lo que provocas en mí.\nA veces siento que las palabras se quedan pequeñas\ncuando intento hablar de ti,\nporque ¿cómo se le explica a alguien\nque se ha convertido en tanto\nsin siquiera proponérselo?\n\n¿Cómo te digo que me gusta tu sonrisa,\npero que me gusta todavía más\nla manera en que consigues despertar la mía?\nQue me encanta mirarte,\npero que hay algo aún más bonito\nen saber que existes,\nque estás en este mundo,\nque de alguna manera nuestros caminos coincidieron.\n\nMe gustas en lo extraordinario,\npero también en lo cotidiano.\nEn tus días buenos y en los difíciles,\nen tus risas, en tus silencios,\nen esas pequeñas cosas que quizá tú no notas,\npero que yo guardaría como tesoros\nsiempre que vinieran de ti.\n\nPorque no es solamente que me gustes.\nEs que me haces querer vivir más,\nsoñar más alto,\nser mejor persona\ny descubrir todo lo bonito que todavía nos queda por conocer.\n\nY si alguna vez me preguntaran\nqué significa para mí encontrar a alguien especial,\nprobablemente no buscaría una definición.\nSimplemente hablaría de ti.\n\nDe cómo llegaste sin hacer ruido\ny terminaste convirtiéndote en mi canción favorita.\nDe cómo, entre millones de casualidades,\nla vida me regaló la oportunidad de conocerte.\nDe cómo, sin pedirte nada,\nme has dado tanto.\n\nY quiero que sepas algo:\nno te miro pensando únicamente en el presente.\nCuando te miro, también me descubro imaginando mañanas,\ninventando planes,\npensando en lugares que quisiera conocer contigo\ny en recuerdos que todavía no existen,\npero que me encantaría construir a tu lado.\n\nNo sé qué tan largo será el camino,\nni cuántas vueltas tendrá la vida,\npero si hay algo que tengo claro\nes que, si pudiera elegir,\nte elegiría en cada una de ellas.\n\nPorque hay personas que llegan y pasan,\notras que dejan recuerdos,\ny luego estás tú,\nque llegaste para convertirte en una parte\nde todo lo que quiero.\n\nNo sé si el universo tenía algo preparado,\nsi fue suerte, casualidad o destino.\nLo único que sé es que, desde que llegaste,\nhay una parte de mí que ya no imagina el mundo igual\nsi no es con un poquito de ti en él.\n\nY quizás todavía no encuentre\nla manera perfecta de decirlo,\npero quiero que nunca tengas que preguntarte\nlo importante que eres para mí.\n\n::list::Me gustas.\nMe encantas.\nTe admiro.\nTe pienso.\nTe sueño.\n\nPero, sobre todas las cosas,\n**te amo.**\n\nY si algún día me preguntaras\nqué lugar ocupas en mi vida,\nno sabría señalarte un rincón,\nporque no eres una pequeña parte de mi mundo.\n\nEres de esas personas que hacen\nque el mundo entero valga un poquito más la pena.\n\nY qué bonito sería\nque la vida nos permitiera descubrir\nhasta dónde puede llegar\ntodo esto que siento por ti.\n\nPorque si de algo estoy seguro,\nes de que no quiero que seas\nsolamente alguien bonito que llegó a mi vida.\n\nQuiero que seas esa historia\nque algún día podamos mirar hacia atrás\ny decir, con una sonrisa:", signoff: "Qué suerte la nuestra habernos encontrado." },
  { title: "Una promesa para el futuro", category: "DESPACITO, PIEZA A PIEZA", type: "letter", art: "⭐", message: "No puedo prometer que todos los días serán perfectos. Sí puedo prometer que quiero seguir construyendo momentos bonitos contigo, escucharte, aprender, cuidar lo que compartimos y celebrar cada pequeño paso.\n\nComo esas cosas que se arman con paciencia, quiero que lo nuestro se construya despacio, pieza a pieza.", signoff: "Lo bonito también se construye. ♡" },
  { title: "Una cita sorpresa", category: "TU PRÓXIMO PLAN", type: "ticket", art: "🎁", message: "Tengo un plan para nosotros.\n\nLa misión: arreglarnos, salir y disfrutar una experiencia diferente.\n\nEl lugar y la fecha los coordinaremos juntos. Tú solo trae tus ganas de pasarla bonito.", signoff: "La invitación corre por mi cuenta." },
  { title: "Una canción que me recuerda a ti", category: "ESTA TAMBIÉN ES TUYA", type: "music", art: "♫", message: "Hay melodías que se convierten en recuerdos. Esta canción me hace pensar en ti por una razón muy sencilla: me recuerda lo bonito que es tenerte en mi vida.", audio: "assets/contigo-rio-roma.mp3", links: [{ label: "Abrir en Spotify ↗", url: "https://open.spotify.com/search/Contigo%20R%C3%ADo%20Roma" }], signoff: "Ojalá te guste tanto como a mí." },
  { title: "Un pequeño regalo", category: "ALGO PARA TI", type: "gift", art: "🎀", message: "Hoy hay una sorpresa un poquito diferente. Quise guardar aquí una imagen de este detalle, para que este día también tenga algo especial.", image: "assets/foto-dia-20.jpg", signoff: "Porque verte sonreír también es un regalo." },
  { title: "Nuestros próximos planes", category: "COSAS QUE AÚN NOS ESPERAN", type: "note", art: "🌟", message: "Quiero que tengamos una lista de planes por cumplir: un lugar por conocer, una comida por probar, una película por ver, una foto por tomar y muchos momentos por inventar.\n\nPodemos ir tachándolos juntos, uno por uno.", signoff: "El futuro también puede ser una aventura." },
  { title: "Una invitación especial", category: "RESERVA ESTE MOMENTO", type: "ticket", art: "✉", message: "Esta es una invitación para compartir un momento especial conmigo.\n\nNo necesitas preparar nada. Solo reservar un espacio para nosotros y dejarte sorprender.", signoff: "Tengo muchas ganas de ese día." },
  { title: "Lo que significas para mí", category: "CASI LLEGAMOS A NAVIDAD", type: "letter", art: "❤️", message: "Quiero que sepas que tu presencia hace que muchos días tengan algo especial. Me gusta conocerte, descubrir nuevas cosas de ti y encontrar motivos para agradecer que nuestros caminos se hayan cruzado.\n\nNo siempre encuentro las palabras exactas, pero hoy quería intentarlo: eres alguien muy importante para mí.", signoff: "Gracias por ser parte de mis días." },
  { title: "Feliz Navidad, mi persona bonita", category: "NUESTRA ÚLTIMA VENTANITA", type: "final", art: "🎄", message: "Llegaste al día 24. ❤️\n\nDurante estos días abriste pequeñas ventanas que guardaban palabras, recuerdos, canciones y planes. Cada detalle fue preparado pensando en ti.\n\nGracias por permitirme compartir contigo un poquito de esta magia. Ojalá esta sea solo una de muchas navidades en las que podamos crear recuerdos, cumplir planes y seguir construyendo algo bonito, despacio y pieza a pieza.\n\nFeliz Navidad, Angela. Te quiero.", signoff: "Con todo mi cariño. ♡", image: "assets/foto-dia-24.jpg", audio: "assets/secrets-onerepublic.mp3", links: [{ label: "Abrir en Spotify ↗", url: "https://open.spotify.com/search/Secrets%20OneRepublic" }] },
];

/* ============================================================
   SORPRESA EXTRA (oculta): aparece al tocar el corazón del pie de página, una vez abierto el día 24.
   No cuenta como día: no cambia el progreso ni el orden de las 24 puertas.
   ============================================================ */
const EXTRA_KEY = "24-dias-para-ti-extra-v1";
const EXTRA = {
  "title": "Una cosa más",
  "category": "LO QUE GUARDÉ PARA EL FINAL",
  "type": "poem",
  "art": "💗",
  "message": "Me quedó una última cosa por decirte, y la guardé aquí, donde solo la encuentra quien se fija en los detalles.\n\nEsta es nuestra primera Navidad juntos, y ojalá sea la primera de muchas.\n\n**Quiero estar contigo toda la vida.**\n\nSin prisa y sin grandes promesas. Solo con la tranquilidad de saber que, si me preguntaran con quién quiero seguir descubriendo lo bonito de los días, ya tengo la respuesta.\n\nNo tienes que contestarme nada hoy. Me basta con que lo sepas.",
  "signoff": "Con calma y con todo mi cariño."
};

/* ============================================================
   LÓGICA (no necesitas tocar nada de aquí hacia abajo)
   ============================================================ */
if (surprises.length !== 24) console.warn(`Hay ${surprises.length} sorpresas; el calendario espera exactamente 24, una por día y en orden.`);

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const grid = document.getElementById("calendar-grid");
const modal = document.getElementById("surprise-modal");
const card = modal.querySelector(".surprise-modal");
const stage = document.getElementById("reveal-stage");
const secretHeart = document.getElementById("secret-heart");
const opened = new Set(readOpened());
let activeDay = null;
let firstRender = true;
let fxTimers = [];

/* Paletas y emojis del confeti según el tipo de sorpresa */
const THEMES = {
  letter: { colors: ["#8f2633", "#e8a5a8", "#c6a15b", "#bd3f4c", "#f7d9a0"], emojis: ["💌", "♡", "✨", "🌹"] },
  note:   { colors: ["#ff7aa2", "#ffb3c7", "#c2456a", "#ffd166", "#fff"], emojis: ["🌸", "♡", "✨", "💖"] },
  photo:  { colors: ["#d9a066", "#7a2230", "#f0c96d", "#fff3dc", "#e07a5f"], emojis: ["📷", "✨", "♡", "🎞️"] },
  music:  { colors: ["#ff7ab8", "#ffd27a", "#a78bfa", "#7dd3fc", "#ffffff"], emojis: ["♫", "🎶", "✨", "🎵"] },
  coupon: { colors: ["#2f7a55", "#8fd1a6", "#f0c96d", "#fff", "#bd3f4c"], emojis: ["🎟️", "♡", "🍀", "✨"] },
  ticket: { colors: ["#f0c96d", "#2f6b52", "#fff", "#bd3f4c", "#8fd1a6"], emojis: ["🎬", "🎁", "⭐", "🍿"] },
  gift:   { colors: ["#e8576f", "#ffb3bf", "#f0c96d", "#fff", "#c9506a"], emojis: ["🎀", "🎁", "✨", "♡"] },
  poem:   { colors: ["#ffd27a", "#ffe9b3", "#b6a8ff", "#ff9eb3", "#ffffff", "#8ecbff"], emojis: ["🌙", "✨", "⭐", "♡", "💫"] },
  final:  { colors: ["#f0c96d", "#ffe9b3", "#e8576f", "#fff", "#2f7a55", "#ff9eb3"], emojis: ["🎄", "❄️", "⭐", "❤️", "🎁", "✨"] }
};

/* ---------- Motor de confeti (canvas) ---------- */
const FX = (() => {
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const mk = cls => { const c = document.createElement("canvas"); c.className = `confetti-canvas ${cls}`; c.setAttribute("aria-hidden", "true"); return c; };
  const back = { canvas: mk("confetti-back"), parts: [] };   // detrás de la tarjeta: nunca tapa el texto
  const front = { canvas: mk("confetti-front"), parts: [] }; // delante: solo explosiones cortas que se desvanecen
  modal.insertBefore(back.canvas, modal.firstChild);
  document.body.appendChild(front.canvas);
  let raf = 0, last = 0, rain = null, rainAcc = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [back, front].forEach(L => {
      L.w = window.innerWidth; L.h = window.innerHeight;
      L.canvas.width = L.w * dpr; L.canvas.height = L.h * dpr;
      L.ctx = L.ctx || L.canvas.getContext("2d");
      L.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }
  window.addEventListener("resize", resize); resize();

  function make(cfg, x, y, vx, vy) {
    const shape = Math.random() < (cfg.textShare ?? .2) ? "text" : pick(["rect", "rect", "circle", "heart", "star", "ribbon", "diamond"]);
    const p = { x, y, vx, vy, rot: rnd(0, 6.28), vr: rnd(-6, 6), size: rnd(6, 12), shape, color: pick(cfg.colors), t: 0,
      life: rnd(cfg.life[0], cfg.life[1]), g: cfg.g, drag: cfg.drag, fade: cfg.fade ?? .85, sway: cfg.sway || 0, swf: rnd(2, 5), flip: rnd(4, 9), ph: rnd(0, 6.28) };
    if (shape === "text") {
      const useNum = cfg.day && Math.random() < .5;
      p.text = useNum ? String(cfg.day) : pick(cfg.emojis || ["♡"]); p.isNum = useNum; p.size = rnd(16, 27);
    }
    return p;
  }
  function total() { return back.parts.length + front.parts.length; }
  function burst(layer, x, y, n, cfg, opts = {}) {
    if (REDUCED) return;
    const L = layer === "back" ? back : front;
    for (let i = 0; i < n && total() < 380; i++) {
      const ang = opts.full ? rnd(0, 6.283) : -Math.PI / 2 + rnd(-(opts.spread || 1.6) / 2, (opts.spread || 1.6) / 2);
      const sp = rnd(opts.speed ? opts.speed[0] : 300, opts.speed ? opts.speed[1] : 800);
      L.parts.push(make(cfg, x, y, Math.cos(ang) * sp, Math.sin(ang) * sp));
    }
    kick();
  }
  function startRain(cfg, ms, rate) {
    if (REDUCED) return;
    rain = { cfg, until: performance.now() + ms, rate }; kick();
  }
  function clear() { rain = null; back.parts.length = 0; front.parts.length = 0; wipe(); }
  function wipe() { back.ctx.clearRect(0, 0, back.w, back.h); front.ctx.clearRect(0, 0, front.w, front.h); }

  function step(L, dt) {
    const arr = L.parts;
    for (let i = arr.length - 1; i >= 0; i--) {
      const p = arr[i]; p.t += dt;
      if (p.t >= p.life || p.y > L.h + 40) { arr.splice(i, 1); continue; }
      p.vy += p.g * dt; const d = Math.max(0, 1 - p.drag * dt); p.vx *= d; p.vy *= d;
      p.x += (p.vx + Math.sin(p.t * p.swf + p.ph) * p.sway) * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
    }
  }
  function heartPath(c, s) { c.beginPath(); c.moveTo(0, s * .35); c.bezierCurveTo(-s, -s * .35, -s * .45, -s * .95, 0, -s * .4); c.bezierCurveTo(s * .45, -s * .95, s, -s * .35, 0, s * .35); c.fill(); }
  function draw(L) {
    const c = L.ctx; c.clearRect(0, 0, L.w, L.h);
    for (const p of L.parts) {
      const k = p.t / p.life, a = k > p.fade ? 1 - (k - p.fade) / (1 - p.fade) : 1, s = p.size;
      c.globalAlpha = Math.max(0, a); c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillStyle = c.strokeStyle = p.color;
      switch (p.shape) {
        case "rect": c.scale(1, Math.cos(p.t * p.flip)); c.fillRect(-s / 2, -s / 3, s, s * .66); break;
        case "circle": c.beginPath(); c.arc(0, 0, s * .4, 0, 6.283); c.fill(); break;
        case "heart": heartPath(c, s * .7); break;
        case "star": c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? s * .25 : s * .62, an = i * Math.PI / 5 - Math.PI / 2; c.lineTo(Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); c.fill(); break;
        case "ribbon": c.lineWidth = 2.4; c.beginPath(); c.moveTo(-s, 0); c.quadraticCurveTo(-s / 2, -s * .8, 0, 0); c.quadraticCurveTo(s / 2, s * .8, s, 0); c.stroke(); break;
        case "diamond": c.beginPath(); c.moveTo(0, -s * .6); c.lineTo(s * .4, 0); c.lineTo(0, s * .6); c.lineTo(-s * .4, 0); c.closePath(); c.fill(); break;
        case "text": c.font = p.isNum ? `700 ${p.size}px "Playfair Display", Georgia, serif` : `${p.size}px serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(p.text, 0, 0); break;
      }
      c.restore();
    }
    c.globalAlpha = 1;
  }
  function frame(ts) {
    const dt = Math.min(.05, (ts - last) / 1000 || .016); last = ts;
    if (rain) {
      if (ts > rain.until) rain = null;
      else { rainAcc += dt * rain.rate; while (rainAcc >= 1) { rainAcc--; if (back.parts.length < 260) back.parts.push(make(rain.cfg, rnd(0, back.w), -20, rnd(-30, 30), rnd(60, 160))); } }
    }
    step(back, dt); step(front, dt); draw(back); draw(front);
    if (total() || rain) raf = requestAnimationFrame(frame); else { raf = 0; wipe(); }
  }
  function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  return { burst, startRain, clear };
})();

function celebrate(day, theme) {
  if (REDUCED) return;
  const th = THEMES[theme] || THEMES.letter, isFinal = theme === "final";
  const r = stage.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const base = { colors: th.colors, emojis: th.emojis, day };
  // Explosión delante: corta y confinada alrededor del medallón (no llega al texto)
  FX.burst("front", cx, cy, isFinal ? 48 : 34, { ...base, textShare: .25, life: [.9, 1.3], g: 0, drag: 4.2, fade: .3 }, { full: true, speed: [170, 400] });
  // Explosión y lluvia detrás de la tarjeta
  FX.burst("back", cx, cy, isFinal ? 110 : 70, { ...base, textShare: .25, life: [2.6, 3.8], g: 700, drag: .9, sway: 8 }, { spread: 2.6, speed: [520, 1050] });
  FX.startRain({ ...base, textShare: .28, life: [5, 8], g: 120, drag: .6, sway: 26, fade: .9 }, isFinal ? 10000 : 5500, isFinal ? 95 : 55);
  if (isFinal) {
    [900, 1900, 3000, 4300].forEach(ms => fxTimers.push(setTimeout(() => {
      FX.burst("back", (.15 + Math.random() * .7) * window.innerWidth, (.12 + Math.random() * .3) * window.innerHeight, 46,
        { ...base, textShare: .12, life: [1.6, 2.4], g: 380, drag: 1.4, fade: .6 }, { full: true, speed: [180, 460] });
    }, ms)));
  }
}

/* ---------- Registro de aperturas (opcional, Google Sheets) ---------- */
const PENDING_KEY = "24-dias-para-ti-pending-log";
function readPending() { try { const d = JSON.parse(localStorage.getItem(PENDING_KEY) || "[]"); return Array.isArray(d) ? d.slice(-100) : []; } catch { return []; } }
function writePending(list) { try { localStorage.setItem(PENDING_KEY, JSON.stringify(list.slice(-100))); } catch {} }
function sendLog(entry) { // si no hay internet, queda en cola y se reintenta en la próxima visita
  return fetch(TRACKING_URL, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(entry) });
}
function flushPending() {
  const list = readPending(); if (!list.length) return;
  writePending([]);
  list.forEach(entry => sendLog(entry).catch(() => writePending([...readPending(), entry])));
}
function trackEvent(type, extra) {
  if (!TRACKING_URL || PREVIEW_MODE) return;
  const entry = { type, sentAt: new Date().toISOString(), deviceDate: new Date().toLocaleString("es-CO"), totalOpened: opened.size, openedDays: [...opened].sort((a, b) => a - b).join(","), ...extra };
  sendLog(entry).catch(() => writePending([...readPending(), entry]));
}

/* ---------- Estado y calendario ---------- */
function readOpened() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(data) ? data.filter(n => Number.isInteger(n) && n >= 1 && n <= 24) : [];
  } catch { return []; }
}
function saveOpened() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened])); }
  catch { /* modo privado o almacenamiento lleno: el progreso solo dura esta sesión */ }
}
function realTodayDay() { const n = new Date(); return n.getFullYear() === CALENDAR_YEAR && n.getMonth() === 11 ? n.getDate() : 0; }
function todayDay() {
  const now = new Date();
  if (now.getFullYear() !== CALENDAR_YEAR || now.getMonth() !== 11) return now.getFullYear() > CALENDAR_YEAR || (now.getFullYear() === CALENDAR_YEAR && now.getMonth() > 11) ? 24 : 0;
  return now.getDate();
}
function canOpen(day) { return PREVIEW_MODE || day <= todayDay(); }
function artFor(item, day) { return item.art || (day % 2 ? "✦" : "♡"); }
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[ch]));
}

function renderCalendar() {
  grid.innerHTML = "";
  const realToday = realTodayDay();
  surprises.forEach((item, index) => {
    const day = index + 1;
    const isOpened = opened.has(day);
    const isLocked = !canOpen(day) && !isOpened;
    const isToday = !PREVIEW_MODE && day === realToday && !isOpened;
    const button = document.createElement("button");
    button.className = `door c${(index * 3) % 8}${isOpened ? " opened" : ""}${isLocked ? " locked" : ""}${isToday ? " today" : ""}${firstRender ? " entering" : ""}`;
    button.type = "button";
    button.dataset.day = day;
    button.style.setProperty("--i", index);
    [["d", LAYOUT_DESKTOP], ["m", LAYOUT_TABLET], ["s", LAYOUT_PHONE]].forEach(([key, layout]) => {
      button.style.setProperty(`--c${key}`, layout[index][0]);
      button.style.setProperty(`--r${key}`, layout[index][1]);
    });
    if (isLocked) button.setAttribute("aria-disabled", "true");
    button.setAttribute("aria-label", isLocked ? `Día ${day}, todavía cerrado` : `Abrir día ${day}: ${item.title}`);
    const number = String(day).padStart(2, "0");
    const lock = isLocked ? '<span class="door-lock" aria-hidden="true">🔒</span>' : "";
    const tag = isToday ? '<span class="today-tag">HOY</span>' : "";
    if (isOpened) {
      button.innerHTML = `<span class="door-number">${number}</span><span class="opened-preview">${escapeHtml(item.title)}</span><span class="door-label">Descubierto ♡</span>`;
    } else {
      button.innerHTML = `${lock}${tag}<span class="door-number">${number}</span><span class="door-art">${artFor(item, day)}</span><span class="door-label">${isLocked ? "Espera un poquito" : "Abrir sorpresa"}</span>`;
    }
    button.addEventListener("click", ev => handleDoorClick(day, button, ev));
    grid.appendChild(button);
  });
  firstRender = false;
  updateProgress();
  updateSecretHeart();
}
function updateProgress() {
  const count = opened.size;
  const percent = Math.round(count / 24 * 100);
  document.getElementById("progress-label").textContent = count === 24 ? "¡Las 24 sorpresas! ♡" : `${count} de 24 sorpresas`;
  document.getElementById("progress-percent").textContent = `${percent}%`;
  document.getElementById("progress-fill").style.width = `${percent}%`;
}
function handleDoorClick(day, button, ev) {
  if (!canOpen(day)) {
    button.classList.remove("shake"); void button.offsetWidth; button.classList.add("shake");
    showToast(`Esta ventanita se abre el ${day} de diciembre. ♡`);
    return;
  }
  const rect = button.getBoundingClientRect();
  const x = (ev.clientX || ev.clientY) ? ev.clientX : rect.left + rect.width / 2;
  const y = (ev.clientX || ev.clientY) ? ev.clientY : rect.top + rect.height / 2;
  FX.burst("front", x, y, 14, { colors: ["#e8576f", "#f0c96d", "#fff", "#ff9eb3"], emojis: ["♡", "✦", "✨"], textShare: .45, life: [.7, 1.1], g: 200, drag: 2.2, fade: .4 }, { full: true, speed: [140, 340] });
  openSurprise(day);
}

/* ---------- Mensaje y medios ---------- */
let stanzaObserver = null;
function renderMessage(text, theme) {
  const box = document.getElementById("surprise-message");
  box.innerHTML = "";
  if (stanzaObserver) { stanzaObserver.disconnect(); stanzaObserver = null; }
  const poem = theme === "poem"; // los poemas largos muestran cada estrofa al llegar a ella
  if (poem && "IntersectionObserver" in window && !REDUCED) {
    stanzaObserver = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); stanzaObserver.unobserve(en.target); }
    }), { root: card, threshold: .2 });
  }
  const paras = [];
  String(text).split(/\n{2,}/).forEach((raw, i) => {
    let para = raw; const p = document.createElement("p");
    if (para.startsWith("::list::")) { para = para.slice(8); p.classList.add("stanza-list"); }
    para.split("**").forEach((seg, k) => { // **texto** = énfasis
      if (k % 2) { const strong = document.createElement("strong"); strong.textContent = seg; p.appendChild(strong); }
      else p.appendChild(document.createTextNode(seg));
    });
    if (poem) p.classList.add("stanza"); else p.style.setProperty("--n", 3 + i * .7);
    box.appendChild(p); paras.push(p);
  });
  if (poem) paras.forEach(p => { if (stanzaObserver) stanzaObserver.observe(p); else p.classList.add("in"); });
}
function renderMedia(item, day) {
  const slot = document.getElementById("media-slot");
  slot.innerHTML = "";
  const tilt = day % 2 ? "-2deg" : "2deg";
  const frame = (el, caption) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid"; fig.style.setProperty("--tilt", tilt);
    fig.appendChild(el);
    const cap = document.createElement("figcaption"); cap.textContent = caption || `Día ${day} ♡`; fig.appendChild(cap);
    slot.appendChild(fig);
    return fig;
  };
  if (item.image) {
    const img = document.createElement("img");
    img.alt = "Recuerdo especial"; img.decoding = "async";
    const fig = frame(img, item.caption);
    // Tolera .jpg / .jpeg / .png (y mayúsculas) para que el nombre exacto de la foto no importe
    const base = item.image.replace(/\.[A-Za-z]+$/, "");
    const tries = [".jpg", ".jpeg", ".JPG", ".JPEG", ".png", ".PNG"].map(ext => base + ext).filter(src => src !== item.image);
    img.addEventListener("error", () => {
      if (tries.length) { img.src = tries.shift(); return; }
      if (PREVIEW_MODE) {
        const missing = document.createElement("div");
        missing.className = "media-placeholder"; missing.textContent = `Falta el archivo: ${item.image}`;
        fig.replaceWith(missing);
      } else { fig.remove(); }
    });
    img.src = item.image;
  }
  if (item.video) {
    const video = document.createElement("video");
    video.loop = true; video.muted = true; video.autoplay = true; video.playsInline = true; video.controls = true; video.preload = "auto";
    video.setAttribute("playsinline", ""); video.setAttribute("aria-label", "Video de nuestro recuerdo");
    video.src = item.video;
    frame(video, item.caption);
  }
  if (item.audio) {
    const eq = document.createElement("div");
    eq.className = "eq"; eq.setAttribute("aria-hidden", "true"); eq.innerHTML = "<span></span><span></span><span></span><span></span><span></span>";
    const audio = document.createElement("audio");
    audio.controls = true; audio.preload = "auto"; audio.src = item.audio;
    audio.addEventListener("play", () => eq.classList.add("playing"));
    audio.addEventListener("pause", () => eq.classList.remove("playing"));
    audio.addEventListener("ended", () => eq.classList.remove("playing"));
    slot.appendChild(eq); slot.appendChild(audio);
  }
  const links = item.links || (item.link ? [{ label: item.type === "music" ? "Escuchar la playlist ↗" : "Abrir mi sorpresa ↗", url: item.link }] : []);
  links.forEach(entry => {
    const a = document.createElement("a");
    a.href = entry.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.textContent = entry.label || "Abrir enlace ↗"; a.className = "media-link";
    slot.appendChild(a);
  });
  if (!item.image && !item.video && !item.audio && !links.length && ["photo", "music", "audio", "gift"].includes(item.type)) {
    const placeholder = document.createElement("div");
    placeholder.className = "media-placeholder";
    const prompts = { photo: "Aquí añadiremos la fotografía elegida y ese pequeño recuerdo que la acompaña.", music: "Aquí añadiremos el enlace de la canción o playlist.", audio: "Aquí añadiremos tu grabación de voz.", gift: "Aquí añadiremos la pista, imagen o detalle del regalo." };
    placeholder.textContent = prompts[item.type]; slot.appendChild(placeholder);
  }
}

/* Música y video: arrancan al abrir el día y se apagan (con fundido) al cerrarlo */
function fadeVolume(el, to, ms, done) {
  clearInterval(el._fade);
  const from = el.volume, steps = Math.max(1, Math.round(ms / 40)); let i = 0;
  el._fade = setInterval(() => {
    i++; el.volume = Math.min(1, Math.max(0, from + (to - from) * i / steps));
    if (i >= steps) { clearInterval(el._fade); if (done) done(); }
  }, 40);
}
function startMedia() {
  const slot = document.getElementById("media-slot");
  slot.querySelectorAll("video").forEach(v => { v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); });
  const audio = slot.querySelector("audio");
  if (audio) {
    audio.volume = 0;
    const p = audio.play();
    if (p && p.then) p.then(() => fadeVolume(audio, 1, 1400)).catch(() => { audio.volume = 1; showToast("Toca ▶ para escuchar la música ♡"); });
  }
}
function stopMedia() {
  document.querySelectorAll("#media-slot video").forEach(v => { v.pause(); try { v.currentTime = 0; } catch {} });
  document.querySelectorAll("#media-slot audio").forEach(a => fadeVolume(a, 0, 450, () => { a.pause(); try { a.currentTime = 0; } catch {} }));
}

/* ---------- Modal ---------- */
function openSurprise(day, extraItem) {
  const isExtra = Boolean(extraItem);
  if (!isExtra && !canOpen(day)) { showToast(`Esta ventanita se abre el ${day} de diciembre. ♡`); return; }
  const key = isExtra ? "extra" : day;
  activeDay = key;
  const item = isExtra ? extraItem : surprises[day - 1];
  const theme = THEMES[item.theme || item.type] ? (item.theme || item.type) : "letter";
  fxTimers.forEach(clearTimeout); fxTimers = []; FX.clear();
  modal.dataset.theme = theme;
  document.getElementById("modal-day").textContent = isExtra ? "SORPRESA EXTRA" : `DÍA ${String(day).padStart(2, "0")}`;
  document.getElementById("surprise-category").textContent = item.category || "UNA SORPRESA PARA TI";
  document.getElementById("surprise-title").textContent = item.title;
  document.getElementById("stage-art").textContent = artFor(item, day);
  document.getElementById("surprise-signoff").textContent = item.signoff || "Con cariño. ♡";
  renderMessage(item.message, theme);
  renderMedia(item, isExtra ? 25 : day);

  modal.classList.add("visible");
  modal.setAttribute("aria-hidden", "false");
  card.scrollTop = 0;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").focus({ preventScroll: true });
  startMedia(); // dentro del mismo clic, para que el navegador permita el audio
  fxTimers.push(setTimeout(() => { if (activeDay === key) celebrate(isExtra ? "♡" : day, theme); }, 560)); // espera a que la tarjeta termine de entrar para centrar bien

  if (isExtra) {
    let first = true;
    try { first = localStorage.getItem(EXTRA_KEY) !== "1"; localStorage.setItem(EXTRA_KEY, "1"); } catch {}
    trackEvent("extra", { title: item.title, firstTime: first });
    return;
  }
  const firstTime = !opened.has(day);
  if (firstTime) { opened.add(day); saveOpened(); renderCalendar(); }
  trackEvent("open", { day, title: item.title, firstTime });
}
function closeModal() {
  if (!modal.classList.contains("visible")) return;
  stopMedia();
  if (stanzaObserver) { stanzaObserver.disconnect(); stanzaObserver = null; }
  fxTimers.forEach(clearTimeout); fxTimers = []; FX.clear();
  const lastDay = activeDay;
  modal.classList.remove("visible");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeDay = null;
  const doorBtn = lastDay === "extra" ? secretHeart : (lastDay && grid.querySelector(`[data-day="${lastDay}"]`));
  if (doorBtn) doorBtn.focus({ preventScroll: true });
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

document.getElementById("modal-close").addEventListener("click", closeModal);
document.getElementById("modal-done").addEventListener("click", closeModal);
document.getElementById("stage-icon").addEventListener("click", () => { if (activeDay) celebrate(activeDay === "extra" ? "♡" : activeDay, modal.dataset.theme); });
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => {
  if (!modal.classList.contains("visible")) return;
  if (event.key === "Escape") { closeModal(); return; }
  if (event.key !== "Tab") return;
  const items = [...modal.querySelectorAll("button, a[href], audio[controls], video[controls]")].filter(el => el.offsetParent !== null);
  if (!items.length) return;
  const first = items[0], last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});

/* ---------- Corazón secreto del pie de página ---------- */
function updateSecretHeart() {
  const ready = PREVIEW_MODE || opened.has(24); // se activa cuando ya abrió el día 24
  secretHeart.disabled = !ready;
  secretHeart.classList.toggle("ready", ready);
  secretHeart.setAttribute("aria-label", ready ? "Una última sorpresa" : "Corazón");
}
secretHeart.addEventListener("click", () => {
  if (secretHeart.disabled) return;
  const r = secretHeart.getBoundingClientRect();
  FX.burst("front", r.left + r.width / 2, r.top + r.height / 2, 22, { colors: ["#e8576f", "#ffd27a", "#fff", "#ff9eb3"], emojis: ["♡", "✦", "💗"], textShare: .5, life: [.8, 1.2], g: 160, drag: 2, fade: .4 }, { full: true, speed: [160, 380] });
  openSurprise(0, EXTRA);
});

/* ---------- Ambiente de fondo ---------- */
function makeSnow() {
  const layer = document.querySelector(".snow-layer");
  for (let i = 0; i < 26; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = i % 4 === 0 ? "✦" : "·";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.animationDuration = `${9 + Math.random() * 14}s`;
    flake.style.animationDelay = `${-Math.random() * 18}s`;
    flake.style.fontSize = `${8 + Math.random() * 10}px`;
    layer.appendChild(flake);
  }
  const hearts = ["♡", "♥", "❤"], tints = ["#e8a5a8", "#d6727c", "#c6a15b", "#f3b9bf"];
  for (let i = 0; i < 9; i++) {
    const h = document.createElement("span");
    h.className = "rise-heart";
    h.textContent = hearts[i % 3];
    h.style.left = `${5 + Math.random() * 90}%`;
    h.style.color = tints[i % tints.length];
    h.style.fontSize = `${12 + Math.random() * 16}px`;
    h.style.animationDuration = `${14 + Math.random() * 14}s`;
    h.style.animationDelay = `${-Math.random() * 24}s`;
    layer.appendChild(h);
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
if (TRACKING_URL && !PREVIEW_MODE) {
  flushPending();
  let synced = false; try { synced = localStorage.getItem("24-dias-para-ti-synced") === "1"; } catch {}
  if (!synced && opened.size) { trackEvent("sync", { note: "días que ya había abierto antes de activar el registro" }); try { localStorage.setItem("24-dias-para-ti-synced", "1"); } catch {} }
}
