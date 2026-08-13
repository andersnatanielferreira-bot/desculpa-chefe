/* ==========================================================================
   AUDIO SYNTHESIZER & SOUND FX (Web Audio API)
   ========================================================================== */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isPlayingMusic = false;
    this.musicTimer = null;
    this.melodyIndex = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playPop() {
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(450, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(850, this.ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  playSuccess() {
    this.init();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.09);
      gain.gain.setValueAtTime(0.18, this.ctx.currentTime + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.09 + 0.35);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + idx * 0.09);
      osc.stop(this.ctx.currentTime + idx * 0.09 + 0.35);
    });
  }

  playScannerBeep() {
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(800 + Math.random() * 400, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.06);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.06);
  }

  playCelebration() {
    this.init();
    const chord = [392.00, 493.88, 587.33, 783.99, 987.77];
    chord.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + i * 0.08);
      gain.gain.setValueAtTime(0.2, this.ctx.currentTime + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.08 + 1.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + i * 0.08);
      osc.stop(this.ctx.currentTime + i * 0.08 + 1.2);
    });
  }

  toggleRomanticBGM() {
    this.init();
    const btn = document.getElementById('musicToggleBtn');
    const icon = document.getElementById('musicIcon');
    const text = document.getElementById('musicText');

    if (this.isPlayingMusic) {
      this.isPlayingMusic = false;
      clearInterval(this.musicTimer);
      btn.classList.remove('playing');
      icon.className = 'fa-solid fa-volume-xmark';
      text.innerText = 'Tocar Música';
    } else {
      this.isPlayingMusic = true;
      btn.classList.add('playing');
      icon.className = 'fa-solid fa-music';
      text.innerText = 'Tocando Amor';
      this.startMelodyLoop();
    }
  }

  startMelodyLoop() {
    // Beautiful romantic kalimba / rhodes synth progression
    const progression = [
      [329.63, 392.00, 493.88, 659.25], // Em7
      [293.66, 369.99, 440.00, 587.33], // D
      [261.63, 329.63, 392.00, 523.25], // Cmaj7
      [293.66, 369.99, 440.00, 587.33]  // D
    ];

    let chordIdx = 0;
    const playNextNote = () => {
      if (!this.isPlayingMusic) return;
      const currentChord = progression[chordIdx];
      const noteFreq = currentChord[this.melodyIndex % currentChord.length];
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(noteFreq, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.09, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.7);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.7);

      this.melodyIndex++;
      if (this.melodyIndex % 4 === 0) {
        chordIdx = (chordIdx + 1) % progression.length;
      }
    };

    this.musicTimer = setInterval(playNextNote, 360);
  }
}

const sounds = new SoundEngine();

/* ==========================================================================
   PARTÍCULAS DE CORAÇÕES NO CANVAS
   ========================================================================== */
function initHeartCanvas() {
  const canvas = document.getElementById('heartCanvas');
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const hearts = [];
  const heartColors = ['#ff3366', '#ff758f', '#ffbe0b', '#8338ec', '#ffccd5'];

  for (let i = 0; i < 28; i++) {
    hearts.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 14 + 10,
      speedY: Math.random() * 0.8 + 0.4,
      speedX: (Math.random() - 0.5) * 0.6,
      opacity: Math.random() * 0.6 + 0.2,
      color: heartColors[Math.floor(Math.random() * heartColors.length)],
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02
    });
  }

  function drawHeart(x, y, size, color, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = color;
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(x, y + topCurveHeight);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + size, x, y + size);
    ctx.bezierCurveTo(x, y + size, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    hearts.forEach((h) => {
      h.y -= h.speedY;
      h.x += h.speedX;
      h.angle += h.spin;

      if (h.y < -30) {
        h.y = height + 20;
        h.x = Math.random() * width;
      }
      drawHeart(h.x, h.y, h.size, h.color, h.opacity);
    });
    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   DETECTOR DE BELEZA 3000
   ========================================================================== */
let isScanning = false;

function runBeautyScanner() {
  if (isScanning) return;
  isScanning = true;
  sounds.playPop();

  const scanBtn = document.getElementById('startScanBtn');
  const photoBox = document.getElementById('scannerBox');
  const statusTag = document.getElementById('scannerStatusTag');
  const verdictText = document.getElementById('scannerVerdictText');

  scanBtn.disabled = true;
  scanBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processando Algoritmo Quântico...';
  photoBox.classList.add('scanning');

  const steps = [
    'Analisando simetria perfeita dos olhos...',
    'Calculando taxa de charme irresistível...',
    'Varrendo banco de dados galáctico de deusas...',
    'Detectando níveis de fofura e elegância...',
    'AVISO: SOBRECARGA DE BELEZA DETECTADA!'
  ];

  let stepIdx = 0;
  const interval = setInterval(() => {
    if (stepIdx < steps.length) {
      statusTag.innerHTML = `<i class="fa-solid fa-radar fa-spin"></i> ${steps[stepIdx]}`;
      sounds.playScannerBeep();
      stepIdx++;
    } else {
      clearInterval(interval);
      finalizeScan();
    }
  }, 900);

  function finalizeScan() {
    photoBox.classList.remove('scanning');
    statusTag.innerHTML = '<i class="fa-solid fa-check-double text-success"></i> Análise Concluída: 100% Deusa!';
    statusTag.style.color = '#2ed573';
    
    verdictText.innerHTML = `
      "🌟 <strong>RESULTADO FINAL:</strong> Nível de beleza: <strong>1.000.000%</strong>.<br>
      A inteligência artificial concluiu que chamar você de feia viola todas as leis da física e da biologia. O namorado foi oficialmente condenado a pedir desculpas e pagar lanche!"
    `;

    sounds.playSuccess();
    triggerConfetti();

    scanBtn.disabled = false;
    scanBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Varredura Finalizada com Sucesso!';
    isScanning = false;
  }
}

/* ==========================================================================
   QUIZ DA VERDADE INQUESTIONÁVEL
   ========================================================================== */
const quizQuestions = [
  {
    question: "1. Quem é a mulher mais gata, perfeita e maravilhosa deste planeta?",
    options: [
      "A dona deste sorriso lindo (Você)",
      "A minha namorada maravilhosa",
      "A mulher que está lendo isso agora",
      "Todas as alternativas anteriores e mais um pouco ❤️"
    ],
    feedback: "Acertou em cheio! Não tem como errar quando você é a resposta certa de tudo!"
  },
  {
    question: "2. Em uma escala de 0 a 10, quão linda você fica no dia a dia?",
    options: [
      "10/10 (Perfeita)",
      "1000/10 (Deusa)",
      "Infinito/10 (Falta número na matemática)",
      "Linda até fazendo careta na chamada de vídeo ❤️"
    ],
    feedback: "Cientificamente comprovado: sua beleza não cabe em números normais!"
  },
  {
    question: "3. O que o namorado merece por ter deixado você pensar que ele te chamou de feia?",
    options: [
      "Um puxão de orelha carinhoso e um abraço",
      "Pagar o jantar/lanche que você escolher",
      "Fazer uma massagem nos seus pés",
      "Tudo isso e um beijo de reconciliação 🥺"
    ],
    feedback: "Pode cobrar tudo isso hoje mesmo que ele vai pagar com gosto!"
  },
  {
    question: "4. Você aceita o título vitalício de Mulher Mais Linda do Meu Mundo?",
    options: [
      "Com certeza, sou perfeita!",
      "Aceito e quero muito carinho",
      "Aceito se tiver chocolate junto",
      "Sim, e o namorado tem muita sorte ❤️"
    ],
    feedback: "🏆 Título concedido com louvor e registrado em cartório do amor!"
  }
];

let currentQuizIndex = 0;

function renderQuizQuestion() {
  const q = quizQuestions[currentQuizIndex];
  const qTitle = document.getElementById('quizQuestion');
  const qOptions = document.getElementById('quizOptions');
  const stepText = document.getElementById('quizStepText');
  const dots = document.querySelectorAll('#quizDots .dot');
  const feedback = document.getElementById('quizFeedback');

  feedback.style.display = 'none';
  stepText.innerText = `Pergunta ${currentQuizIndex + 1} de ${quizQuestions.length}`;

  dots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === currentQuizIndex);
  });

  qTitle.innerText = q.question;
  qOptions.innerHTML = '';

  const letters = ['A', 'B', 'C', 'D'];
  q.options.forEach((optText, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.innerHTML = `
      <span class="opt-letter">${letters[i]}</span>
      <span>${optText}</span>
    `;
    btn.onclick = () => handleQuizAnswer(btn, q.feedback);
    qOptions.appendChild(btn);
  });
}

function handleQuizAnswer(selectedBtn, feedbackMsg) {
  sounds.playSuccess();
  triggerConfetti();

  const allBtns = document.querySelectorAll('.quiz-option-btn');
  allBtns.forEach(btn => btn.disabled = true);
  selectedBtn.classList.add('selected-correct');

  const feedback = document.getElementById('quizFeedback');
  feedback.innerHTML = `<strong>✨ Resposta Perfeita!</strong> ${feedbackMsg}`;
  feedback.style.display = 'block';

  setTimeout(() => {
    currentQuizIndex++;
    if (currentQuizIndex < quizQuestions.length) {
      renderQuizQuestion();
    } else {
      showQuizResults();
    }
  }, 1600);
}

function showQuizResults() {
  document.getElementById('quizBox').classList.add('hidden');
  document.getElementById('quizResultCard').classList.remove('hidden');
  triggerHugeConfetti();
}

function restartQuiz() {
  currentQuizIndex = 0;
  document.getElementById('quizBox').classList.remove('hidden');
  document.getElementById('quizResultCard').classList.add('hidden');
  renderQuizQuestion();
}

/* ==========================================================================
   VALES-AMOR (CUPONS)
   ========================================================================== */
function claimCoupon(cardElement, couponName) {
  if (cardElement.classList.contains('claimed')) return;
  
  sounds.playSuccess();
  triggerConfetti();
  
  cardElement.classList.add('claimed');
  const btn = cardElement.querySelector('.btn-claim-coupon');
  btn.innerHTML = '<i class="fa-solid fa-check"></i> RESGATADO! ✅';

  // Floating notification
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed; bottom: 25px; right: 25px; z-index: 9999;
    background: #2ed573; color: #000; font-weight: 800;
    padding: 1rem 1.5rem; border-radius: 50px; box-shadow: 0 10px 30px rgba(0,0,0,0.4);
    animation: fadeIn 0.3s ease;
  `;
  toast.innerHTML = `🎉 "${couponName}" resgatado com sucesso! Já pode cobrar!`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

/* ==========================================================================
   CARTA INTERATIVA (ENVELOPE 3D)
   ========================================================================== */
function toggleEnvelope() {
  const envelope = document.getElementById('envelope');
  const tip = document.getElementById('envelopeTip');
  
  if (!envelope.classList.contains('open')) {
    sounds.playSuccess();
    triggerConfetti();
    envelope.classList.add('open');
    tip.innerHTML = '<i class="fa-solid fa-heart text-danger"></i> Carta aberta com todo o meu amor!';
  } else {
    envelope.classList.remove('open');
    tip.innerHTML = '<i class="fa-solid fa-hand-pointer"></i> Clique no selo de coração para abrir a carta!';
  }
}

/* ==========================================================================
   GERADOR DE ELOGIOS INSTANTÂNEOS
   ========================================================================== */
const complimentsList = [
  "Você é tão linda que até a lua deve ter inveja do seu brilho.",
  "Se o seu sorriso fosse uma fórmula mágica, curava qualquer dia ruim no mesmo segundo.",
  "Você fica deslumbrante arrumada e mais perfeita ainda confortável em casa.",
  "O seu olhar tem um poder de me hipnotizar que nenhuma ciência explica.",
  "Você é a mulher mais maravilhosa, cheirosa e charmosa deste mundo!",
  "A sua risada é o meu som favorito no universo.",
  "Não existe ângulo, momento ou dia em que você não seja uma obra de arte viva.",
  "Tenho o maior orgulho de te chamar de meu amor e minha rainha ❤️"
];

function generateNewCompliment() {
  sounds.playPop();
  const textEl = document.getElementById('complimentText');
  const randomIndex = Math.floor(Math.random() * complimentsList.length);
  textEl.style.opacity = 0;
  setTimeout(() => {
    textEl.innerText = `"${complimentsList[randomIndex]}"`;
    textEl.style.opacity = 1;
  }, 200);
}

/* ==========================================================================
   O FAMOSO BOTÃO FUJÃO DO PERDÃO
   ========================================================================== */
let dodgeCount = 0;
const dodgeMessages = [
  "Não 😤",
  "Tem certeza? 🥺",
  "Errou o clique! 😜",
  "Te dou um chocolate! 🍫",
  "Nem tente! 😂",
  "Olha minha carinha! 🥺",
  "O botão tá quebrado, clica no SIM!",
  "Por favooor! 🙏",
  "Aceita logo, meu amor! ❤️"
];

function dodgeNoButton() {
  sounds.playPop();
  const btnNo = document.getElementById('btnNo');
  const arena = document.getElementById('forgiveArena');
  
  const arenaRect = arena.getBoundingClientRect();
  const btnRect = btnNo.getBoundingClientRect();

  // Calculate safe boundaries
  const maxX = arenaRect.width - btnRect.width - 20;
  const maxY = arenaRect.height - btnRect.height - 20;

  const randomX = Math.max(10, Math.floor(Math.random() * Math.max(maxX, 120)));
  const randomY = Math.max(10, Math.floor(Math.random() * Math.max(maxY, 80)));

  btnNo.style.position = 'absolute';
  btnNo.style.left = `${randomX}px`;
  btnNo.style.top = `${randomY}px`;

  dodgeCount++;
  const msg = dodgeMessages[dodgeCount % dodgeMessages.length];
  btnNo.innerHTML = `<i class="fa-solid fa-face-flushed"></i> ${msg}`;

  // Make the YES button grow bigger
  const btnYes = document.getElementById('btnYes');
  const currentScale = 1 + Math.min(dodgeCount * 0.05, 0.3);
  btnYes.style.transform = `scale(${currentScale})`;
}

function celebrateForgiveness() {
  sounds.playCelebration();
  triggerHugeConfetti();

  const modal = document.getElementById('celebrationModal');
  modal.classList.remove('hidden');
}

function closeCelebrationModal() {
  document.getElementById('celebrationModal').classList.add('hidden');
}

function shareWhatsApp() {
  const text = encodeURIComponent("Meu amor, eu vi o site lindo que você fez pra me pedir desculpas e EU TE PERDÔO! ❤️🥰 Agora vem me dar meus beijos e pagar meu lanche!");
  window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
}

/* ==========================================================================
   GALERIA, LIGHTBOX & UPLOAD DE MÍDIAS
   ========================================================================== */
function openLightbox(src, caption) {
  sounds.playPop();
  const modal = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  img.src = src;
  cap.innerText = caption || 'Momento especial ❤️';
  modal.classList.remove('hidden');
}

function closeLightbox() {
  document.getElementById('lightboxModal').classList.add('hidden');
}

// Upload Handler for extra photos and videos
function handleFileUpload(event) {
  const files = event.target.files;
  if (!files || files.length === 0) return;

  sounds.playSuccess();
  triggerConfetti();

  const galleryGrid = document.getElementById('galleryGrid');
  const videosSection = document.getElementById('videosSection');
  const videosGrid = document.getElementById('videosGrid');

  Array.from(files).forEach((file, idx) => {
    const fileUrl = URL.createObjectURL(file);

    if (file.type.startsWith('image/')) {
      const card = document.createElement('div');
      card.className = 'gallery-item polaroid-card animate-pop';
      card.onclick = () => openLightbox(fileUrl, 'Mais um momento perfeito nosso ❤️');
      card.innerHTML = `
        <div class="tape-corner"></div>
        <div class="gallery-img-holder">
          <img src="${fileUrl}" alt="Nova foto linda" />
          <div class="zoom-indicator"><i class="fa-solid fa-magnifying-glass-plus"></i></div>
        </div>
        <div class="polaroid-text">
          <span class="tag-fofa">Mais Beleza ✨</span>
          <p>"Simplesmente deslumbrante!"</p>
        </div>
      `;
      galleryGrid.appendChild(card);
    } else if (file.type.startsWith('video/')) {
      videosSection.classList.remove('hidden');
      const vCard = document.createElement('div');
      vCard.className = 'video-card animate-pop';
      vCard.innerHTML = `
        <video src="${fileUrl}" controls playsinline></video>
        <div class="video-info">
          <h5><i class="fa-solid fa-heart text-danger"></i> Vídeo Especial do Nosso Amor</h5>
        </div>
      `;
      videosGrid.appendChild(vCard);
    }
  });
}

// Hero Heart Reaction Counter
let reactCounter = 520;
document.getElementById('heroHeartReact').addEventListener('click', function() {
  reactCounter++;
  document.getElementById('reactCount').innerText = reactCounter;
  sounds.playPop();
  triggerConfetti(0.2);
});

/* ==========================================================================
   CONFETTI EFFECTS
   ========================================================================== */
function triggerConfetti(intensity = 1) {
  if (typeof confetti === 'function') {
    confetti({
      particleCount: Math.floor(60 * intensity),
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#ff3366', '#ff758f', '#ffbe0b', '#8338ec', '#ffffff']
    });
  }
}

function triggerHugeConfetti() {
  if (typeof confetti === 'function') {
    const end = Date.now() + 2.5 * 1000;
    const interval = setInterval(() => {
      if (Date.now() > end) {
        return clearInterval(interval);
      }
      confetti({
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
        colors: ['#ff3366', '#ffbe0b', '#ff758f', '#2ed573', '#8338ec']
      });
    }, 200);
  }
}

/* ==========================================================================
   DRAG & DROP EVENTS
   ========================================================================== */
const dropzone = document.getElementById('dropzone');
['dragenter', 'dragover'].forEach(eventName => {
  dropzone.addEventListener(eventName, (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropzone.classList.add('dragover');
  });
});

['dragleave', 'drop'].forEach(eventName => {
  dropzone.addEventListener(eventName, (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropzone.classList.remove('dragover');
  });
});

dropzone.addEventListener('drop', (e) => {
  const dt = e.dataTransfer;
  const files = dt.files;
  handleFileUpload({ target: { files } });
});

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initHeartCanvas();
  renderQuizQuestion();

  document.getElementById('musicToggleBtn').addEventListener('click', () => {
    sounds.toggleRomanticBGM();
  });
});
