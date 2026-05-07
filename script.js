const questionEl = document.getElementById("question");
const stickerEl = document.getElementById("sticker");
const finalEl = document.getElementById("final");
const nextBtn = document.getElementById("nextBtn");
const surpriseBtn = document.getElementById("surpriseBtn");
const music = document.getElementById("music");

// 🎵 Evento con música (mejorado para celular)
nextBtn.addEventListener("click", async () => {
  if (music && music.paused) {
    try {
      music.volume = 0;
      await music.play();

      let vol = 0;
      const fade = setInterval(() => {
        if (vol < 1) {
          vol += 0.05;
          music.volume = vol;
        } else {
          clearInterval(fade);
        }
      }, 200);
    } catch (e) {
      console.log("El navegador bloqueó el autoplay");
    }
  }

  showStep();
});

const slides = [
  { text: "Hola, Genesis hermosa 🌸", img: "imgs/1.png" },
  { text: "Lo estás haciendo increíble 💖", img: "imgs/2.png" },
  { text: "Eres más fuerte de lo que imaginas ✨", img: "imgs/3.png" },
  { text: "Sigues brillando incluso en días difíciles 🌟", img: "imgs/4.png" },
  { text: "Mereces todo lo bonito del mundo 🧸", img: "imgs/5.png" },
  { text: "Aquí estaré para ti siempre 🖤", img: "imgs/1.png" }
];

let currentStep = 0;

function showStep() {
  if (currentStep < slides.length) {
    const slide = slides[currentStep];
    questionEl.textContent = slide.text;
    stickerEl.src = slide.img;
    stickerEl.classList.remove("hidden");
    currentStep++;
  } else {
    questionEl.classList.add("hidden");
    stickerEl.classList.add("hidden");
    finalEl.classList.remove("hidden");
    nextBtn.style.display = "none";

    // 💖 momento emocional (baja música)
    if (music) {
      music.volume = 0.3;
    }
  }
}

showStep();

// 💘 Botón sorpresa (seguro)
if (surpriseBtn) {
  surpriseBtn.addEventListener("click", () => {
    alert("💖 Te quiero mucho Genesis 💖");
  });
}

// 💌 ABRIR CARTA + EFECTO
const envelope = document.getElementById("envelope");
const openLetterBtn = document.getElementById("openLetterBtn");

if (openLetterBtn && envelope) {
  openLetterBtn.addEventListener("click", () => {
    envelope.classList.toggle("open");

    // 💥 más corazones al abrir
    createHearts(20);
  });
}

// 💖 Corazones
function createHearts(amount) {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 5 + Math.random() * 5 + "s";
    heart.style.animationDelay = Math.random() * 5 + "s";
    fragment.appendChild(heart);
  }

  document.body.appendChild(fragment);
}

createHearts(40);