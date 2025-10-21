// === DRUM SOUNDS ===
const drumSounds = {
  A: "sounds/kick.wav",
  S: "sounds/Snare.wav",
  D: "sounds/hihat.wav",
  F: "sounds/tom1.wav",
  G: "sounds/tom2.wav",
  H: "sounds/crash.wav",
  J: "sounds/ride.wav",
  K: "sounds/dj.wav"
};

// === SELECTORS ===
const pads = document.querySelectorAll(".pad");
const bpmSlider = document.getElementById("bpm");
const bpmValue = document.getElementById("bpmValue");
const metronomeToggle = document.getElementById("metronomeToggle");

// === PLAY SOUND FUNCTION ===
function playSound(key) {
  const audioSrc = drumSounds[key.toUpperCase()];
  if (!audioSrc) return;

  const audio = new Audio(audioSrc);
  audio.currentTime = 0;
  audio.play();

  // Add playing class for animation
  const pad = document.querySelector(`.pad[data-key="${key.toUpperCase()}"]`);
  if (pad) {
    pad.classList.add("playing");
    setTimeout(() => pad.classList.remove("playing"), 150);
  }
}

// === CLICK EVENT FOR PADS ===
pads.forEach(pad => {
  pad.addEventListener("click", () => {
    const key = pad.dataset.key;
    playSound(key);
  });
});

// === KEYDOWN EVENT ===
window.addEventListener("keydown", (e) => {
  const key = e.key.toUpperCase();
  if (drumSounds[key]) {
    playSound(key);
  }
});

// === BPM SLIDER UPDATE ===
let bpm = parseInt(bpmSlider.value);
bpmValue.textContent = bpm;

bpmSlider.addEventListener("input", () => {
  bpm = parseInt(bpmSlider.value);
  bpmValue.textContent = bpm;

  // If metronome is running, restart with new BPM
  if (metronomeRunning) {
    stopMetronome();
    startMetronome();
  }
});

// === METRONOME ===
let metronomeInterval;
let metronomeRunning = false;

function startMetronome() {
  const interval = (60 / bpm) * 1000; 
  metronomeInterval = setInterval(() => {
    playClick();
  }, interval);
  metronomeToggle.textContent = "Stop Metronome";
  metronomeRunning = true;
}

function stopMetronome() {
  clearInterval(metronomeInterval);
  metronomeToggle.textContent = "Start Metronome";
  metronomeRunning = false;
}

// Metronome click sound (simple beep)
function playClick() {
  const beep = new Audio("sounds/metronome.wav"); // provide a short click sound
  beep.currentTime = 0;
  beep.play();
}

metronomeToggle.addEventListener("click", () => {
  if (metronomeRunning) {
    stopMetronome();
  } else {
    startMetronome();
  }
});
