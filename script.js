const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

// Edita aqui los capitulos de la linea del tiempo.
const timelineChapters = [
  {
    title: "Cuando empezamos a hablar",
    text: "No sé en qué momento una conversación dejó de ser solo una conversación. Solo sé que, de pronto, hablar contigo empezó a sentirse como abrir una ventana en un día pesado."
  },
  {
    title: "Cuando una plática se volvió refugio",
    text: "Había días en los que el mundo sonaba demasiado fuerte, y aun así, una respuesta tuya hacía que todo bajara el volumen."
  },
  {
    title: "Cuando una galleta se volvió recuerdo",
    text: "A veces los recuerdos más bonitos no llegan con fuegos enormes. A veces llegan con una galleta, una risa y la certeza de que algo pequeño también puede quedarse."
  },
  {
    title: "Cuando quise hacerte sentir especial",
    text: "No quería impresionarte con algo perfecto. Quería que, al menos por un ratito, sintieras que alguien se había detenido a pensarte con cuidado."
  },
  {
    title: "Cuando tus historias empezaron a importarme",
    text: "Me di cuenta de que me importaba lo que te emocionaba, lo que te cansaba, lo que te daba risa y hasta aquello que contabas sin darte cuenta de lo bonito que sonaba."
  },
  {
    title: "Cuando aprendí a escucharte sin invadirte",
    text: "Aprendí que querer también es guardar silencio a tiempo, estar cerca sin empujar, y dejar una luz prendida sin exigir que alguien entre."
  },
  {
    title: "Cuando entendí que quererte también era respetar tus tiempos",
    text: "No todo lo bonito tiene que correr. Algunas cosas se cuidan mejor cuando se les permite respirar, crecer y encontrar su ritmo."
  },
  {
    title: "Cuando extrañé nuestras pláticas",
    text: "Extrañé esa forma tan tuya de aparecer en mis días. No como ruido, sino como una presencia suave que yo ya había aprendido a esperar."
  },
  {
    title: "Nueve meses después",
    text: "Nueve meses después, volví al primer detalle que quise hacerte: una página. Pero esta vez la hice mejor, con más calma, más historia, más poesía y más corazón."
  }
];

// Edita aqui los recuerdos y los textos que se abren al dar clic.
const memories = [
  ["La galleta", "Porque algunas cosas pequeñas se vuelven enormes cuando vienen de una persona que empieza a importarte."],
  ["El pastel", "Un pedacito dulce, una excusa sencilla y una memoria que se quedó pegada como cinta en el borde de esta carta."],
  ["Las pláticas largas", "Esas conversaciones que no necesitaban ser perfectas para sentirse como un lugar cómodo donde quedarse un rato."],
  ["Minecraft", "Un mundo de bloques también puede guardar cosas suaves: risas, compañía y la ternura de construir algo sin prisa."],
  ["Los lirios", "Flores que parecen decir lo que a veces cuesta: cuidado, luz, paciencia y una belleza que no necesita gritar."],
  ["Las veces que hablar contigo me dio tranquilidad", "No siempre lo dije, pero hubo momentos en los que hablar contigo hizo que mi día se sintiera menos pesado."],
  ["Las cosas que me contabas con emoción", "Me gustaba escuchar cómo el mundo se encendía un poquito cuando hablabas de algo que querías."],
  ["Las veces que sentí que eras hogar", "No hogar como una promesa, sino como esa calma rara de sentir que una persona puede hacer menos frío el día."]
];

// Edita aqui las frases del jardin de lirios.
const lilyMessages = [
  "Lirio 1: gracias por dejarme conocerte sin prisa, como quien aprende a cuidar una flor desde la raíz.",
  "Lirio 2: gracias por confiarme pedacitos de tu mundo; los guardo como flores entre las hojas de una carta.",
  "Lirio 3: gracias por hacer que escucharte se sintiera bonito, como quedarse en silencio viendo algo precioso.",
  "Lirio 4: gracias por estos nueve meses, por lo suave, por lo difícil y por todo lo que aun así floreció.",
  "Lirio 5: gracias por existir de esa forma tan tuya, entre ternura, risa, mirada bonita y un caos que también me encanta.",
  "Lirio 6: gracias por ser una historia que mi corazón no quiso escribir a medias; contigo siempre quise poner más cuidado."
];

// Cambia estas rutas si reemplazas las fotos dentro de assets/photos.
const photos = [
  ["assets/photos/naye-01-hibiscus.jpg", "lirios y rosa pastel"],
  ["assets/photos/naye-02-cafe.jpg", "cafe con plantas"],
  ["assets/photos/naye-03-smile.jpg", "sonrisa suave"],
  ["assets/photos/naye-04-selfie.jpg", "luz de selfie"],
  ["assets/photos/naye-05-store-mirror.jpg", "espejo entre sandalias"],
  ["assets/photos/naye-06-garden-red.jpg", "jardin y sueter rojo"],
  ["assets/photos/naye-07-metro.jpg", "camino en metro"],
  ["assets/photos/naye-08-profile-field.jpg", "perfil bajo el cielo"],
  ["assets/photos/naye-09-snake.jpg", "bichito en las manos"],
  ["assets/photos/naye-10-outdoor-selfie.jpg", "sol y pasto"],
  ["assets/photos/naye-11-forest-close.jpg", "luz entre hojas"],
  ["assets/photos/naye-12-beach-smile.jpg", "sonrisa frente al mar"],
  ["assets/photos/naye-13-beach-waves.jpg", "olas"],
  ["assets/photos/naye-14-ocean-hat.jpg", "mar abierto"],
  ["assets/photos/naye-15-zoo-red.jpg", "rojo y jirafas"],
  ["assets/photos/naye-16-mirror-white.jpg", "espejo claro"],
  ["assets/photos/naye-17-cat.jpg", "gato y casa"],
  ["assets/photos/naye-18-fitting-room.jpg", "probador"],
  ["assets/photos/naye-19-clipboard-forest-close.jpg", "otra hoja guardada"],
  ["assets/photos/naye-20-fitting-room-side.jpg", "vestido azul"],
  ["assets/photos/naye-21-portrait.jpg", "retrato"],
  ["assets/photos/naye-22-school-mirror.jpg", "espejo de escuela"],
  ["assets/photos/naye-23-lab-coat.jpg", "bata blanca"],
  ["assets/photos/naye-24-classroom-selfie.jpg", "mirada en clase"],
  ["assets/photos/naye-25-garden-costume.jpg", "jardin de fantasia"],
  ["assets/photos/naye-26-alice-costume.jpg", "azul de cuento"]
];

const finalLilyLetter = `Ya no puedo seguir guardándolo.

Llevaba semanas esperando tus vacaciones con muchísimas ganas. No por un plan en específico, sino porque imaginaba que por fin íbamos a tener tiempo para nosotros, para platicar, salir, reírnos y hacerte sentir lo especial que eres para mí, sin prisas y sin que el mundo estuviera encima de nosotros.

Pero con todo lo de Javi… ya no sé qué hacer.

Porque me di cuenta de que ya me cansé de esconder lo que siento.

Ya me cansé de fingir que no estoy completamente enamorado de ti.

Ya me cansé de actuar como si no me muriera de ganas de abrazarte, de decirte lo mucho que me gustas, de hacerte saber todos los días lo increíble que eres.

Estoy loco por ti.

Me fascinas.

Estoy perdido por ti.

Y entre más te conozco, más cosas encuentro para admirarte. Me encanta tu forma de ver el mundo, cómo te preocupas por los demás, cómo hablas de las cosas que te apasionan, tu sonrisa, tu forma de hacerme sentir en paz, hasta esos pequeños detalles que probablemente tú ni notas y que para mí significan muchísimo.

Intenté convencerme de que podía guardar todo esto y seguir como si nada. Intenté ponerle otros nombres a lo que siento. Me repetí muchas veces que era mejor callarlo.

Pero ya no quiero seguir mintiéndome.

No quiero seguir fingiendo que mi corazón no se acelera cuando apareces, que no espero tus mensajes, que no me hace ilusión compartir tiempo contigo, que no eres la primera persona en la que pienso cuando me pasa algo bueno o malo.

No te estoy diciendo esto para presionarte, ni para que dejes de conocer a alguien, ni para hacerte sentir responsable de lo que siento.

Te lo digo porque creo que ya no sería justo conmigo seguir escondiéndolo.

Y porque, si algún día tenía que ser completamente honesto contigo, tenía que ser ahora.

Te quiero muchísimo, Naye.

Perdón.

Perdón porque este nunca fue el momento en el que imaginé decirte todo esto.

Yo estaba esperando tus vacaciones. Quería respetar el tiempo que me pediste cuando pasó lo de Oscar. Después pasó lo de tu abuelita y pensé: “tampoco es el momento”. Cada vez había algo más importante que mis sentimientos, y para mí estaba bien, porque lo único que quería era cuidarte y respetar tus tiempos.

Pero la vida siguió avanzando y entendí que tal vez ese momento perfecto nunca iba a llegar.

La aparición de Javi no hizo que me enamorara de ti; de eso hace mucho tiempo. Lo único que hizo fue darme cuenta de que ya no podía seguir fingiendo que esto no existía.

No espero que correspondas lo que siento.

No espero que cambies tus planes.

Ni siquiera espero una respuesta.

Solo necesitaba dejar de ocultarlo, dejar de negarlo y ser completamente honesto contigo.

Porque ya me cansé de hacer como si cada suspiro no llevara tu nombre.

Ya me cansé de fingir que no eres la persona en la que pienso al despertar y la ultima cosa que pienso antes de dormir.

Y porque, aunque intenté convencerme de que podía seguir guardándolo, mi corazón siempre terminaba regresando al mismo lugar.

A ti.

Eso era todo.

Solo necesitaba que lo supieras.

Y de verdad, si algún día lees esto, quiero que sepas que no lo escribí esperando cambiar tu decisión ni esperando que sintieras lo mismo por mí.

Lo escribí porque ya no quería seguir siendo deshonesto conmigo ni contigo.

Si algún día decides quererme de la misma manera, no puedo negar que sería una de las mayores alegrías de mi vida.

Y si no pasa, seguiré agradeciendo haber tenido el valor de decirte la verdad.

Porque lo único con lo que ya no podía vivir era con seguir fingiendo que mi corazón no te pertenecía desde hace mucho tiempo.`;

// Edita aqui las cartas escondidas que aparecen al tocar decoraciones.
const secretLetters = {
  ladybug: "Hay detalles pequeños que caminan despacio por la memoria y aun así llegan lejos.",
  lily: "Si alguna vez no supe decirlo bien, que lo digan los lirios: gracias por existir de una forma tan tuya.",
  star: "Hay personas que no llegan para quedarse en una etiqueta. Llegan para enseñarte que incluso el cariño más difícil puede tener algo de luz.",
  ink: "Lo que la tinta mancha también lo vuelve verdadero: hubo cosas que sentí con miedo, pero las sentí con el corazón despierto.",
  corner: "En las esquinas de una carta siempre queda lo que no cupo en el centro: una ternura guardada, una disculpa suave, una gratitud enorme.",
  sticker: "Este espacio es para esos personajes bonitos que también parecen guardar algo de infancia, risa y cuidado.",
  "final-lily": finalLilyLetter
};

// Edita aqui las cartitas visibles y los textos diferentes por pagina.
const pageSecretLetters = {
  cover: "Primera cartita: esta página empieza con tu nombre porque así se sienten algunas historias, como si todo alrededor hiciera espacio para una persona.",
  intro: "Cartita de inicio: llegaste sin hacer ruido, pero te fuiste quedando en partes de mí que no sabían que necesitaban luz.",
  "first-detail": "Cartita del primer detalle: si alguna vez hice algo torpe, fue porque no sabía dónde poner tanta ternura sin que se me notara demasiado.",
  timeline: "Cartita de nueve meses: no todo fue perfecto, pero hasta lo difícil encontró una forma de enseñarme a cuidarte mejor.",
  nace: "Cartita de escucha: contigo me nació preguntar, mirar más despacio y aprender incluso de lo pequeño.",
  memories: "Cartita de recuerdos: hay cosas simples que se vuelven importantes solo porque pasaron cerca de ti.",
  garden: "Cartita del jardín: cada lirio guarda una forma distinta de decir gracias sin hacer demasiado ruido.",
  album: "Cartita del álbum: cada una de estas fotos hace que me enamore más de ti, te he visto de diferentes maneras y en todas me encantas.",
  deck: "Cartita del mazo: hice cien cartas porque una sola no alcanzaba para guardar todo lo bonito que pienso cuando pienso en ti.",
  crossword: `No lo elegí porque sí.

¿Te acuerdas del crucigrama de Diversidad Metabólica? Ese en el que, claramente, me pasaste las respuestas. 💛

Supongo que esta página es mi forma de devolverte un poquito de eso. Solo que, en lugar de respuestas, aquí escondí recuerdos.

Cada detalle, cada color, cada flor, cada guiño… está aquí por algo. Todos forman parte de nuestra historia y de los momentos que hemos compartido.

Si encuentras referencias que solo tú y yo entendemos, entonces la misión está cumplida.

Gracias por ser una de las personas más importantes que han llegado a mi vida.

Te amo. 🌸`,
  closing: "Cartita final: oficialmente somos papás; ya duramos lo mismo que un embarazo. Vamos por ese aniversario. Te amo."
};

const sections = ["cover", "intro", "first-detail", "timeline", "nace", "memories", "garden", "album", "deck", "crossword", "closing"];

function lilySvgMarkup() {
  return `
    <svg class="lily-svg" viewBox="0 0 150 190" aria-hidden="true" focusable="false">
      <path class="lily-leaf lily-leaf-left" d="M66 138 C28 120 16 92 28 78 C54 88 70 111 66 138Z"/>
      <path class="lily-leaf lily-leaf-right" d="M82 144 C122 130 139 102 129 87 C99 94 81 116 82 144Z"/>
      <path class="lily-stem-svg" d="M73 184 C76 140 77 105 75 75"/>
      <path class="lily-petal lily-petal-back-left" d="M73 82 C35 62 25 25 42 13 C67 31 78 55 73 82Z"/>
      <path class="lily-petal lily-petal-back-right" d="M76 82 C112 58 124 24 108 11 C83 27 72 54 76 82Z"/>
      <path class="lily-petal lily-petal-top" d="M74 78 C61 44 68 12 82 4 C95 25 91 58 74 78Z"/>
      <path class="lily-petal lily-petal-front-left" d="M72 84 C36 87 14 113 19 133 C48 133 68 111 72 84Z"/>
      <path class="lily-petal lily-petal-front-right" d="M78 84 C115 86 137 110 132 131 C103 133 82 111 78 84Z"/>
      <path class="lily-petal lily-petal-front" d="M75 83 C57 106 55 139 72 154 C91 136 92 105 75 83Z"/>
      <path class="lily-vein" d="M74 80 C64 58 63 35 81 7"/>
      <path class="lily-vein" d="M72 83 C53 66 42 42 42 15"/>
      <path class="lily-vein" d="M77 83 C96 64 105 38 108 13"/>
      <path class="lily-vein" d="M73 86 C51 94 34 111 20 131"/>
      <path class="lily-vein" d="M78 86 C101 94 119 110 132 129"/>
      <g class="lily-stamens">
        <path d="M75 84 C69 68 65 55 60 43"/>
        <path d="M76 84 C77 66 78 52 80 39"/>
        <path d="M77 84 C86 68 92 55 99 43"/>
        <ellipse cx="59" cy="40" rx="4" ry="8" transform="rotate(-18 59 40)"/>
        <ellipse cx="81" cy="36" rx="4" ry="8" transform="rotate(4 81 36)"/>
        <ellipse cx="101" cy="41" rx="4" ry="8" transform="rotate(22 101 41)"/>
      </g>
    </svg>
  `;
}

function unlockChapter(id) {
  const chapter = document.getElementById(id);
  if (!chapter) return;
  chapter.classList.add("is-visible");
  if (id === "closing") {
    $("#finalLoveNote").hidden = false;
  }
  window.requestAnimationFrame(() => {
    chapter.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function bindUniversalPress(element, handler) {
  if (!element) return;
  let lastRun = 0;

  const run = (event) => {
    const now = Date.now();
    if (now - lastRun < 260) return;
    lastRun = now;
    handler(event);
  };

  element.addEventListener("pointerup", run);
  element.addEventListener("touchend", run, { passive: true });
  element.addEventListener("click", run);
}

function setupChapterButtons() {
  $$("[data-next]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = button.dataset.next;
      if (next === "intro") {
        document.body.classList.add("letter-opened");
      }
      unlockChapter(next);
    });
  });
}

function setupPageDecorations() {
  $$(".chapter").forEach((chapter) => {
    const inner = $(".chapter-inner", chapter);
    if (!inner) return;

    const card = document.createElement("button");
    card.className = "page-secret-card secret-trigger";
    card.type = "button";
    card.dataset.secret = "page-card";
    card.dataset.chapterSecret = chapter.id;
    card.innerHTML = "<span>Cartita guardada</span>";
    inner.appendChild(card);

    const isFinalLily = chapter.id === "closing";
    const lily = document.createElement(isFinalLily ? "button" : "div");
    lily.className = isFinalLily ? "page-lily final-page-lily secret-trigger" : "page-lily";
    if (isFinalLily) {
      lily.type = "button";
      lily.dataset.secret = "final-lily";
      lily.setAttribute("aria-label", "Abrir el último lirio");
    } else {
      lily.setAttribute("aria-hidden", "true");
    }
    lily.innerHTML = lilySvgMarkup();
    inner.appendChild(lily);
  });
}

function setupTimeline() {
  const list = $("#timelineList");
  const continueButton = $("#timelineContinue");

  timelineChapters.forEach((chapter, index) => {
    const card = document.createElement("button");
    card.className = "timeline-card";
    card.type = "button";
    card.dataset.index = String(index);
    card.setAttribute("aria-disabled", index === 0 ? "false" : "true");
    card.innerHTML = `
      <span class="timeline-number">${index + 1}</span>
      <span>
        <h3>${chapter.title}</h3>
        <p>${chapter.text}</p>
      </span>
    `;
    card.addEventListener("click", () => {
      if (card.getAttribute("aria-disabled") === "true") return;
      card.classList.add("is-open");
      const next = list.querySelector(`[data-index="${index + 1}"]`);
      if (next) next.setAttribute("aria-disabled", "false");
      const allOpen = $$(".timeline-card", list).every((item) => item.classList.contains("is-open"));
      if (allOpen) {
        continueButton.disabled = false;
        continueButton.classList.remove("soft-locked");
      }
    });
    list.appendChild(card);
  });
}

function setupMemories() {
  const grid = $("#memoryGrid");
  memories.forEach(([title, text]) => {
    const card = document.createElement("button");
    card.className = "memory-card";
    card.type = "button";
    card.innerHTML = `<h3>${title}</h3><p>${text}</p>`;
    card.addEventListener("click", () => card.classList.toggle("is-open"));
    grid.appendChild(card);
  });
}

function setupGarden() {
  const garden = $("#lilyGarden");
  const note = $("#gardenNote");
  lilyMessages.forEach((message, index) => {
    const lily = document.createElement("button");
    lily.className = "lily-button";
    lily.type = "button";
    lily.innerHTML = `${lilySvgMarkup()}<span>Lirio ${index + 1}</span>`;
    lily.addEventListener("click", (event) => {
      event.stopPropagation();
      note.textContent = message;
      $$(".lily-button", garden).forEach((item) => item.classList.remove("is-open"));
      lily.classList.add("is-open");
    });
    garden.appendChild(lily);
  });
}

function setupAlbum() {
  const strip = $("#photoStrip");
  const featured = $("#featuredPhoto");
  const featuredImg = $("img", featured);
  const featuredCaption = $("figcaption", featured);

  photos.forEach(([src, caption], index) => {
    const button = document.createElement("button");
    button.className = "photo-thumb";
    button.type = "button";
    button.innerHTML = `<img src="${src}" alt="${caption}" loading="lazy">`;
    button.addEventListener("click", () => {
      featuredImg.src = src;
      featuredImg.alt = caption;
      featuredCaption.textContent = caption;
      $$(".photo-thumb", strip).forEach((thumb) => thumb.classList.remove("is-active"));
      button.classList.add("is-active");
    });
    if (index === 11) button.classList.add("is-active");
    strip.appendChild(button);
  });
}

const nayeDeckStorageKey = "naye-integrated-deck-opened";
const nayeRarityClasses = ["common", "uncommon", "rare", "epic", "mythic"];
const nayeSuitByLetter = {
  N: { symbol: "\u2665", color: "red", name: "corazon" },
  A: { symbol: "\u2666", color: "red", name: "diamante" },
  Y: { symbol: "\u2663", color: "black", name: "trebol" },
  E: { symbol: "\u2660", color: "black", name: "pica" }
};

function escapeMarkup(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getNayeDeckCards() {
  const data = $("#nayeDeckCardsData");
  if (!data) return [];

  try {
    return JSON.parse(data.textContent || "[]")
      .slice()
      .sort((a, b) => a.number - b.number);
  } catch (error) {
    return [];
  }
}

function readNayeDeckProgress() {
  try {
    const raw = localStorage.getItem(nayeDeckStorageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(parsed.filter((number) => Number.isInteger(number)));
  } catch (error) {
    return new Set();
  }
}

function writeNayeDeckProgress(opened) {
  try {
    localStorage.setItem(nayeDeckStorageKey, JSON.stringify([...opened]));
  } catch (error) {
    // El mazo sigue funcionando aunque el navegador no permita guardar progreso.
  }
}

function getNextNayeCard(cards, opened) {
  return cards.find((card) => !opened.has(card.number)) || cards[cards.length - 1];
}

function renderNayeCard(container, card) {
  if (!container || !card) return;

  const rarityClass = nayeRarityClasses.includes(card.rarityClass) ? card.rarityClass : "common";
  const number = String(card.number).padStart(3, "0");
  const suit = nayeSuitByLetter[card.letter] || nayeSuitByLetter.N;

  container.classList.remove("is-empty");
  container.innerHTML = `
    <div class="naye-poker-card ${rarityClass} suit-${suit.color}" data-card="${card.number}" data-suit="${suit.name}">
      <div class="naye-card-corner top">
        <span class="naye-card-rank">
          <b>${escapeMarkup(card.letter)}</b>
          <em>${escapeMarkup(suit.symbol)}</em>
        </span>
        <small>${number}</small>
      </div>
      <div class="naye-card-body">
        <span class="naye-card-rarity ${rarityClass}">${escapeMarkup(card.rarityIcon)} ${escapeMarkup(card.rarity)}</span>
        <span class="naye-card-watermark">${escapeMarkup(suit.symbol)}</span>
        <p class="naye-card-category">${escapeMarkup(card.category)}</p>
        <h3>${escapeMarkup(card.title)}</h3>
        <p>${escapeMarkup(card.message)}</p>
      </div>
      <div class="naye-card-corner bottom">
        <span class="naye-card-rank">
          <b>${escapeMarkup(card.letter)}</b>
          <em>${escapeMarkup(suit.symbol)}</em>
        </span>
        <small>Carta ${number}</small>
      </div>
    </div>
  `;

  container.classList.remove("is-dealing");
  void container.offsetWidth;
  container.classList.add("is-dealing");
}

function setupNayeDeck() {
  const cards = getNayeDeckCards();
  const album = $("#nayeCardAlbum");
  const activeCard = $("#nayeActiveCard");
  const pile = $("#nayeDeckPile");
  const count = $("#nayeDeckCount");
  const progress = $("#nayeDeckProgress");

  if (!cards.length || !album || !activeCard || !pile || !count || !progress) {
    return;
  }

  const opened = readNayeDeckProgress();

  function updateProgress() {
    const openedCount = cards.filter((card) => opened.has(card.number)).length;
    progress.textContent = `${openedCount} de ${cards.length} cartas guardadas`;
    count.textContent = String(Math.max(cards.length - openedCount, 0));
  }

  function markOpened(card) {
    const wasClosed = !opened.has(card.number);
    opened.add(card.number);
    writeNayeDeckProgress(opened);
    updateProgress();

    const slot = album.querySelector(`[data-card="${card.number}"]`);
    if (!slot) return;
    slot.classList.add("is-open");
    slot.setAttribute("aria-label", `Carta ${card.number} abierta: ${card.title}`);

    if (wasClosed) {
      slot.classList.add("is-new");
      window.setTimeout(() => slot.classList.remove("is-new"), 520);
    }
  }

  function drawCard() {
    const card = getNextNayeCard(cards, opened);
    if (!card) return;
    pile.classList.add("is-pressing");
    window.setTimeout(() => pile.classList.remove("is-pressing"), 240);
    renderNayeCard(activeCard, card);
    markOpened(card);
  }

  album.innerHTML = "";
  cards.forEach((card) => {
    const suit = nayeSuitByLetter[card.letter] || nayeSuitByLetter.N;
    const slot = document.createElement("button");
    slot.className = `naye-album-slot suit-${suit.color}`;
    slot.type = "button";
    slot.dataset.card = String(card.number);
    slot.setAttribute("aria-label", `Carta ${card.number} cerrada`);
    slot.innerHTML = `
      <span class="naye-album-letter">
        <b>${escapeMarkup(card.letter)}</b>
        <em>${escapeMarkup(suit.symbol)}</em>
      </span>
      <span class="naye-album-number">${String(card.number).padStart(3, "0")}</span>
    `;

    if (opened.has(card.number)) {
      slot.classList.add("is-open");
      slot.setAttribute("aria-label", `Carta ${card.number} abierta: ${card.title}`);
    }

    bindUniversalPress(slot, () => {
      if (!opened.has(card.number)) return;
      renderNayeCard(activeCard, card);
    });

    album.appendChild(slot);
  });

  bindUniversalPress(pile, drawCard);
  updateProgress();
}

function setupSecrets() {
  const modal = $("#secretModal");
  const text = $("#secretText");
  const close = $("#closeSecret");

  function getCurrentChapterId() {
    const visible = $$(".chapter.is-visible");
    return visible.length ? visible[visible.length - 1].id : "cover";
  }

  function openSecret(trigger) {
    const key = trigger.dataset.secret;
    const chapterId = trigger.dataset.chapterSecret || trigger.closest(".chapter")?.id || getCurrentChapterId();
    text.textContent = key === "page-card"
      ? pageSecretLetters[chapterId]
      : secretLetters[key] || pageSecretLetters[chapterId] || secretLetters.sticker;
    modal.hidden = false;
  }

  $$(".secret-trigger").forEach((trigger) => {
    bindUniversalPress(trigger, (event) => {
      event.stopPropagation();
      openSecret(trigger);
    });
  });

  close.addEventListener("click", () => {
    modal.hidden = true;
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.hidden = true;
  });
}

function setupSaveButton() {
  const button = $("#saveLetter");
  const message = $("#savedMessage");
  const finalLoveNote = $("#finalLoveNote");
  button.addEventListener("click", () => {
    const savedAt = new Date().toLocaleString("es-MX", { dateStyle: "medium", timeStyle: "short" });
    localStorage.setItem("naye-letter-saved", savedAt);
    message.textContent = `Carta guardada en este navegador: ${savedAt}.`;
    finalLoveNote.hidden = false;
  });

  const savedAt = localStorage.getItem("naye-letter-saved");
  if (savedAt) {
    message.textContent = `Carta guardada en este navegador: ${savedAt}.`;
    finalLoveNote.hidden = false;
  }
}

// Música opcional: usa un archivo local si existe y, si no, genera notas suaves.
function setupMusic() {
  const button = $("#musicToggle");
  const song = new Audio("assets/audio/amor-de-mis-amores.wav");
  song.loop = true;
  song.preload = "auto";
  song.volume = 0.55;

  let audioContext = null;
  let masterGain = null;
  let timer = null;
  let isPlaying = false;
  let usingSong = false;

  const notes = [261.63, 329.63, 392, 493.88, 523.25, 392, 349.23, 293.66];

  function playBell(frequency, delay) {
    const now = audioContext.currentTime + delay;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);
    oscillator.connect(gain);
    gain.connect(masterGain);
    oscillator.start(now);
    oscillator.stop(now + 2.5);
  }

  function loop() {
    notes.forEach((note, index) => playBell(note, index * 0.72));
    timer = window.setTimeout(loop, 6800);
  }

  function startGeneratedMusic() {
    if (!audioContext) {
      audioContext = new AudioContext();
      masterGain = audioContext.createGain();
      masterGain.gain.value = 0.25;
      masterGain.connect(audioContext.destination);
    }

    if (audioContext.state === "suspended") {
      audioContext.resume().catch(() => {});
    }

    loop();
  }

  function stopGeneratedMusic() {
    window.clearTimeout(timer);
    timer = null;
  }

  function waitForSongToStart() {
    let playPromise;

    try {
      song.muted = false;
      playPromise = song.play();
    } catch (error) {
      return Promise.resolve(false);
    }

    if (!playPromise || typeof playPromise.then !== "function") {
      return Promise.resolve(true);
    }

    return playPromise.then(() => true).catch(() => false);
  }

  async function startMusic() {
    const songStarted = await waitForSongToStart();
    if (songStarted) {
      usingSong = true;
      return;
    }

    song.pause();
    try {
      song.currentTime = 0;
    } catch (error) {
      // El archivo puede no existir todavia; en ese caso usamos el respaldo.
    }
    usingSong = false;
    startGeneratedMusic();
  }

  function stopMusic() {
    song.pause();
    try {
      song.currentTime = 0;
    } catch (error) {
      // No hay nada que reiniciar si la cancion local no cargo.
    }
    stopGeneratedMusic();
  }

  bindUniversalPress(button, async () => {
    isPlaying = !isPlaying;
    button.setAttribute("aria-pressed", String(isPlaying));

    if (isPlaying) {
      button.textContent = "Cargando canción...";
      try {
        await startMusic();
      } catch (error) {
        usingSong = false;
      }
      button.textContent = usingSong ? "Amor de mis amores" : "Música encendida";
    } else {
      stopMusic();
      button.textContent = "Música apagada";
    }
  });
}

// Edita aqui el crucigrama: respuesta, pista, direccion, fila, columna y letras ocultas.
const crosswordWords = [
  { id: 1, answer: "TRECE", clue: "Número siguiente al doce.", direction: "across", row: 1, col: 7 },
  { id: 2, answer: "VEINTE", clue: "Número que sigue al diecinueve.", direction: "across", row: 22, col: 0 },
  { id: 3, answer: "NATA", clue: "Capa superior de la leche hervida.", direction: "across", row: 20, col: 10 },
  {
    id: 4,
    answer: "SERVILLETA",
    clue: "Utensilio para limpiarse las manos y boca.",
    direction: "across",
    row: 8,
    col: 8,
    hiddenLetters: [
      { index: 8, message: "horizontal", order: 0 },
      { index: 7, message: "horizontal", order: 1 },
      { index: 5, message: "horizontal", order: 13 },
      { index: 9, message: "horizontal", order: 15 }
    ]
  },
  { id: 5, answer: "ESPOSA", clue: "Mujer unida en matrimonio.", direction: "across", row: 5, col: 14 },
  { id: 6, answer: "TE", clue: "Infusión de hojas secas.", direction: "across", row: 5, col: 10, hiddenLetters: [{ index: 1, message: "horizontal", order: 4 }] },
  { id: 7, answer: "DESPACHO", clue: "Oficina de trabajo.", direction: "across", row: 1, col: 13 },
  { id: 8, answer: "TENIS", clue: "Deporte de raqueta.", direction: "across", row: 15, col: 2 },
  {
    id: 9,
    answer: "INMIGRACION",
    clue: "Movimiento de personas a otro país.",
    direction: "across",
    row: 10,
    col: 7,
    hiddenLetters: [
      { index: 0, message: "horizontal", order: 3 },
      { index: 1, message: "horizontal", order: 5 },
      { index: 9, message: "horizontal", order: 7 },
      { index: 7, message: "horizontal", order: 8 },
      { index: 10, message: "horizontal", order: 10 },
      { index: 6, message: "horizontal", order: 12 },
      { index: 2, message: "horizontal", order: 14 }
    ]
  },
  { id: 10, answer: "ESTE", clue: "Punto cardinal.", direction: "across", row: 18, col: 5 },
  {
    id: 11,
    answer: "ZANAHORIA",
    clue: "Hortaliza anaranjada.",
    direction: "across",
    row: 3,
    col: 9,
    hiddenLetters: [
      { index: 4, message: "vertical", order: 6 },
      { index: 5, message: "horizontal", order: 9 }
    ]
  },
  { id: 12, answer: "TIO", clue: "Hermano de uno de los padres.", direction: "across", row: 18, col: 1 },
  { id: 13, answer: "SANDALIA", clue: "Calzado abierto.", direction: "across", row: 16, col: 9, hiddenLetters: [{ index: 0, message: "horizontal", order: 6 }] },
  { id: 14, answer: "PELEA", clue: "Combate o pelea.", direction: "across", row: 12, col: 4, hiddenLetters: [{ index: 0, message: "horizontal", order: 2 }] },
  { id: 15, answer: "TENIS", clue: "Deporte de raqueta.", direction: "down", row: 7, col: 15 },
  { id: 16, answer: "VIERNES", clue: "Quinto día de la semana.", direction: "down", row: 15, col: 15 },
  {
    id: 17,
    answer: "INMIGRACION",
    clue: "Movimiento de personas a otro país.",
    direction: "down",
    row: 10,
    col: 10,
    hiddenLetters: [
      { index: 5, message: "vertical", order: 1 },
      { index: 2, message: "vertical", order: 4 },
      { index: 0, message: "vertical", order: 5 },
      { index: 3, message: "vertical", order: 7 },
      { index: 9, message: "vertical", order: 10 },
      { index: 8, message: "vertical", order: 12 },
      { index: 6, message: "vertical", order: 13 },
      { index: 7, message: "horizontal", order: 11 }
    ]
  },
  { id: 18, answer: "ESTE", clue: "Punto cardinal.", direction: "down", row: 18, col: 12 },
  { id: 19, answer: "ZANAHORIA", clue: "Hortaliza anaranjada.", direction: "down", row: 0, col: 17 },
  { id: 20, answer: "TIO", clue: "Hermano de uno de los padres.", direction: "down", row: 1, col: 7 },
  { id: 21, answer: "SANDALIA", clue: "Calzado abierto.", direction: "down", row: 8, col: 8, hiddenLetters: [{ index: 0, message: "vertical", order: 3 }] },
  { id: 22, answer: "PELEA", clue: "Combate o pelea.", direction: "down", row: 6, col: 13 },
  { id: 23, answer: "TRECE", clue: "Número siguiente al doce.", direction: "down", row: 18, col: 1 },
  { id: 24, answer: "VEINTE", clue: "Número que sigue al diecinueve.", direction: "down", row: 0, col: 11 },
  { id: 25, answer: "NATA", clue: "Capa superior de la leche hervida.", direction: "down", row: 16, col: 7 },
  {
    id: 26,
    answer: "SERVILLETA",
    clue: "Utensilio para limpiarse las manos y boca.",
    direction: "down",
    row: 11,
    col: 5,
    hiddenLetters: [
      { index: 1, message: "vertical", order: 0 },
      { index: 0, message: "vertical", order: 8 },
      { index: 2, message: "vertical", order: 11 }
    ]
  },
  { id: 27, answer: "ESPOSA", clue: "Mujer unida en matrimonio.", direction: "down", row: 15, col: 3 },
  {
    id: 28,
    answer: "TE",
    clue: "Infusión de hojas secas.",
    direction: "down",
    row: 7,
    col: 9,
    hiddenLetters: [
      { index: 1, message: "vertical", order: 2 },
      { index: 0, message: "vertical", order: 9 }
    ]
  }
];

// Cambia estos mensajes si quieres otras frases escondidas.
const hiddenMessageTargets = {
  vertical: "Ni la distancia ni el tiempo podrá con nosotros",
  horizontal: "Soy tan fácil contigo, te lo confieso, el hombre más fácil que ha pisado el planeta, me miras y soy tuyo"
};

let crosswordState = null;
let activeWord = null;
let activeDirection = "across";

function cellKey(row, col) {
  return `${row},${col}`;
}

function normalizeAnswer(answer) {
  return answer.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
}

function getWordCells(word) {
  return [...word.answer].map((letter, index) => ({
    letter,
    index,
    row: word.row + (word.direction === "down" ? index : 0),
    col: word.col + (word.direction === "across" ? index : 0)
  }));
}

function validateCrossword(words) {
  const grid = new Map();
  const errors = [];

  words.forEach((word) => {
    word.answer = normalizeAnswer(word.answer);
    const cells = getWordCells(word);

    cells.forEach((cell) => {
      const key = cellKey(cell.row, cell.col);
      const current = grid.get(key);
      if (current && current.letter !== cell.letter) {
        errors.push(`Cruce incorrecto en ${key}: ${current.letter} vs ${cell.letter} (${word.answer}).`);
      }
      const next = current || {
        row: cell.row,
        col: cell.col,
        letter: cell.letter,
        words: [],
        starts: [],
        hidden: {}
      };
      next.words.push({ id: word.id, direction: word.direction, index: cell.index });
      if (cell.index === 0) next.starts.push(word.id);
      grid.set(key, next);
    });

    (word.hiddenLetters || []).forEach((hidden) => {
      if (hidden.index < 0 || hidden.index >= word.answer.length) {
        errors.push(`Letra oculta fuera de rango en ${word.answer}, índice ${hidden.index}.`);
        return;
      }
      const hiddenCell = cells[hidden.index];
      const key = cellKey(hiddenCell.row, hiddenCell.col);
      const current = grid.get(key);
      current.hidden[hidden.message] = hidden.order;
    });
  });

  words.forEach((word) => {
    const before = word.direction === "across"
      ? cellKey(word.row, word.col - 1)
      : cellKey(word.row - 1, word.col);
    const after = word.direction === "across"
      ? cellKey(word.row, word.col + word.answer.length)
      : cellKey(word.row + word.answer.length, word.col);

    if (grid.has(before)) errors.push(`La palabra ${word.answer} toca otra celda antes de empezar.`);
    if (grid.has(after)) errors.push(`La palabra ${word.answer} toca otra celda después de terminar.`);

    getWordCells(word).forEach((cell) => {
      const keyA = word.direction === "across" ? cellKey(cell.row - 1, cell.col) : cellKey(cell.row, cell.col - 1);
      const keyB = word.direction === "across" ? cellKey(cell.row + 1, cell.col) : cellKey(cell.row, cell.col + 1);
      const current = grid.get(cellKey(cell.row, cell.col));
      if (!current.words.some((entry) => entry.direction !== word.direction)) {
        if (grid.has(keyA) || grid.has(keyB)) {
          errors.push(`La palabra ${word.answer} tiene letras pegadas sin cruce real cerca de ${cell.row},${cell.col}.`);
        }
      }
    });
  });

  const starts = [...new Set(words.map((word) => cellKey(word.row, word.col)))]
    .map((key) => {
      const [row, col] = key.split(",").map(Number);
      return { key, row, col };
    })
    .sort((a, b) => a.row - b.row || a.col - b.col);
  const startNumbers = new Map();
  starts.forEach((start, index) => startNumbers.set(start.key, index + 1));
  words.forEach((word) => {
    word.number = startNumbers.get(cellKey(word.row, word.col));
  });

  if (errors.length) {
    console.warn("Revisa las coordenadas del crucigrama:");
    errors.forEach((error) => console.warn(error));
  } else {
    console.info("Crucigrama validado: todas las palabras caben y cruzan correctamente.");
  }

  const rows = Math.max(...[...grid.values()].map((cell) => cell.row)) + 1;
  const cols = Math.max(...[...grid.values()].map((cell) => cell.col)) + 1;
  return { grid, rows, cols, errors };
}

function setupHiddenSlots() {
  Object.entries(hiddenMessageTargets).forEach(([message, target]) => {
    const container = $(`#${message}Message`);
    container.innerHTML = "";
    const phrase = document.createElement("p");
    phrase.className = "hidden-phrase";
    phrase.dataset.target = target;
    phrase.textContent = maskHiddenPhrase(target);
    container.appendChild(phrase);
  });
}

function maskHiddenPhrase(phrase) {
  return phrase
    .split(" ")
    .map((word) => word.replace(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, "•"))
    .join(" ");
}

function setupCrossword() {
  crosswordState = validateCrossword(crosswordWords);
  setupHiddenSlots();
  renderCrosswordBoard();
  renderClues();
  activeWord = crosswordWords.find((word) => word.direction === "across");

  $("#checkCrossword").addEventListener("click", checkCrossword);
  $("#hintCrossword").addEventListener("click", revealLetter);
  $("#resetCrossword").addEventListener("click", resetCrossword);
}

function renderCrosswordBoard() {
  const board = $("#crosswordBoard");
  board.style.setProperty("--cols", crosswordState.cols);
  board.innerHTML = "";

  for (let row = 0; row < crosswordState.rows; row += 1) {
    for (let col = 0; col < crosswordState.cols; col += 1) {
      const key = cellKey(row, col);
      const cell = crosswordState.grid.get(key);
      const div = document.createElement("div");
      div.className = "crossword-cell";

      if (!cell) {
        div.classList.add("block");
        board.appendChild(div);
        continue;
      }

      Object.keys(cell.hidden).forEach((message) => div.classList.add(`hidden-message-${message}`));

      const starts = crosswordWords.filter((word) => word.row === row && word.col === col);
      if (starts.length) {
        const label = document.createElement("span");
        label.className = "cell-label";
        label.textContent = starts[0].number;
        div.appendChild(label);
      }

      const input = document.createElement("input");
      input.maxLength = 1;
      input.autocomplete = "off";
      input.inputMode = "text";
      input.setAttribute("aria-label", `Fila ${row + 1}, columna ${col + 1}`);
      input.dataset.row = String(row);
      input.dataset.col = String(col);
      input.dataset.answer = cell.letter;
      input.addEventListener("input", handleCellInput);
      input.addEventListener("focus", () => setActiveWordFromCell(row, col));
      input.addEventListener("keydown", handleCellKeydown);
      div.appendChild(input);
      board.appendChild(div);
    }
  }
}

function renderClues() {
  const across = $("#acrossClues");
  const down = $("#downClues");
  across.innerHTML = "";
  down.innerHTML = "";

  crosswordWords.forEach((word) => {
    const item = document.createElement("li");
    item.value = word.number;
    item.dataset.wordId = String(word.id);
    item.textContent = word.clue;
    item.addEventListener("click", () => focusWord(word));
    (word.direction === "across" ? across : down).appendChild(item);
  });
}

function setActiveWordFromCell(row, col) {
  const cell = crosswordState.grid.get(cellKey(row, col));
  if (!cell) return;
  const matching = cell.words.find((entry) => entry.direction === activeDirection) || cell.words[0];
  activeWord = crosswordWords.find((word) => word.id === matching.id);
  activeDirection = activeWord.direction;
  updateActiveClue();
}

function focusWord(word) {
  activeWord = word;
  activeDirection = word.direction;
  updateActiveClue();
  const firstEmpty = getWordCells(word).find((cell) => {
    const input = getInputAt(cell.row, cell.col);
    return input && !input.value;
  }) || getWordCells(word)[0];
  getInputAt(firstEmpty.row, firstEmpty.col)?.focus();
}

function updateActiveClue() {
  $$(".clue-panel li").forEach((item) => {
    item.classList.toggle("is-active", Number(item.dataset.wordId) === activeWord?.id);
  });
}

function getInputAt(row, col) {
  return $(`.crossword-cell input[data-row="${row}"][data-col="${col}"]`);
}

function handleCellInput(event) {
  const input = event.target;
  input.value = normalizeAnswer(input.value).slice(0, 1);
  input.closest(".crossword-cell").classList.remove("correct", "incorrect");
  updateHiddenMessages();

  if (input.value && activeWord) {
    moveWithinActiveWord(input, 1);
  }
}

function handleCellKeydown(event) {
  const input = event.target;
  const row = Number(input.dataset.row);
  const col = Number(input.dataset.col);

  if (event.key === "ArrowRight") {
    event.preventDefault();
    activeDirection = "across";
    focusNearest(row, col + 1, 0, 1);
  }
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    activeDirection = "across";
    focusNearest(row, col - 1, 0, -1);
  }
  if (event.key === "ArrowDown") {
    event.preventDefault();
    activeDirection = "down";
    focusNearest(row + 1, col, 1, 0);
  }
  if (event.key === "ArrowUp") {
    event.preventDefault();
    activeDirection = "down";
    focusNearest(row - 1, col, -1, 0);
  }
  if (event.key === "Backspace" && !input.value) {
    moveWithinActiveWord(input, -1);
  }
}

function focusNearest(row, col, rowStep, colStep) {
  let next = getInputAt(row, col);
  while (!next && row >= 0 && col >= 0 && row < crosswordState.rows && col < crosswordState.cols) {
    row += rowStep;
    col += colStep;
    next = getInputAt(row, col);
  }
  next?.focus();
}

function moveWithinActiveWord(input, delta) {
  const row = Number(input.dataset.row);
  const col = Number(input.dataset.col);
  const cells = getWordCells(activeWord || {});
  const currentIndex = cells.findIndex((cell) => cell.row === row && cell.col === col);
  const next = cells[currentIndex + delta];
  if (next) getInputAt(next.row, next.col)?.focus();
}

function checkCrossword() {
  let correct = 0;
  let filled = 0;
  const inputs = $$(".crossword-cell input");

  inputs.forEach((input) => {
    const cell = input.closest(".crossword-cell");
    const value = normalizeAnswer(input.value);
    cell.classList.remove("correct", "incorrect");
    if (!value) return;
    filled += 1;
    if (value === input.dataset.answer) {
      correct += 1;
      cell.classList.add("correct");
    } else {
      cell.classList.add("incorrect");
    }
  });

  const status = $("#crosswordStatus");
  if (correct === inputs.length) {
    status.textContent = "Todo está correcto.";
  } else {
    status.textContent = `${correct} de ${inputs.length} letras correctas. Sigue con calma.`;
  }
  updateHiddenMessages();
}

function findRevealTarget(word) {
  return getWordCells(word).find((cell) => {
    const input = getInputAt(cell.row, cell.col);
    return input && normalizeAnswer(input.value) !== input.dataset.answer;
  });
}

function revealLetter() {
  const preferred = activeWord && findRevealTarget(activeWord) ? activeWord : null;
  const candidate = preferred || crosswordWords.find((word) => {
    return getWordCells(word).some((cell) => {
      const input = getInputAt(cell.row, cell.col);
      return !input.value || normalizeAnswer(input.value) !== input.dataset.answer;
    });
  }) || crosswordWords[0];

  focusWord(candidate);
  const target = findRevealTarget(candidate);
  if (!target) {
    $("#crosswordStatus").textContent = "Esta palabra ya está completa.";
    updateHiddenMessages();
    return;
  }

  const input = getInputAt(target.row, target.col);
  input.value = target.letter;
  input.closest(".crossword-cell").classList.remove("incorrect");
  input.closest(".crossword-cell").classList.add("correct");
  input.focus();
  updateHiddenMessages();
  $("#crosswordStatus").textContent = `Te regalé una letra de la pista ${candidate.number}: ${candidate.clue}`;
}

function resetCrossword() {
  $$(".crossword-cell input").forEach((input) => {
    input.value = "";
    input.closest(".crossword-cell").classList.remove("correct", "incorrect");
  });
  $("#crosswordStatus").textContent = "";
  $("#solvedNote").classList.remove("is-visible");
  setupHiddenSlots();
  focusWord(crosswordWords[0]);
}

function updateHiddenMessages() {
  const complete = $$(".crossword-cell input").every((input) => normalizeAnswer(input.value) === input.dataset.answer);
  Object.entries(hiddenMessageTargets).forEach(([message, target]) => {
    const phrase = $(`#${message}Message .hidden-phrase`);
    if (!phrase) return;
    phrase.textContent = complete ? target : maskHiddenPhrase(target);
    phrase.classList.toggle("is-revealed", complete);
  });

  if (complete) {
    $("#solvedNote").classList.add("is-visible");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupChapterButtons();
  setupPageDecorations();
  setupTimeline();
  setupMemories();
  setupGarden();
  setupAlbum();
  setupNayeDeck();
  setupSecrets();
  setupSaveButton();
  setupMusic();
  setupCrossword();
});
