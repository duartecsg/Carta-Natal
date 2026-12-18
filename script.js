"use strict";

const intro = document.querySelector("#intro");
const journey = document.querySelector("#journey");
const letterScene = document.querySelector("#letter-scene");
const stage = document.querySelector("#stage");
const map = document.querySelector("#map");
const title = document.querySelector("#scene-title");
const subtitle = document.querySelector("#scene-subtitle");
const status = document.querySelector("#status");
const locateButton = document.querySelector("#locate");
const openButton = document.querySelector("#open-letter");
const skipButton = document.querySelector("#skip");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let timers = [];
let locationMessage = "";
let locationRequest = 0;

function showScene(scene) {
  for (const section of [intro, journey, letterScene]) {
    section.classList.toggle("active", section === scene);
  }
}

function clearTimers() {
  timers.forEach(clearTimeout);
  timers = [];
}

function schedule(callback, delay) {
  timers.push(setTimeout(callback, delay));
}

function setStage(name, heading, description) {
  stage.dataset.scene = name;
  title.textContent = heading;
  subtitle.textContent = description;
}

function showLetterReady() {
  clearTimers();
  stage.classList.remove("cloud-sweep");
  setStage("room", "Chegou uma carta para ti.", "Entregue com um bocadinho de magia.");
  stage.classList.add("ready");
  status.textContent = "A tua surpresa está à tua espera.";
  openButton.hidden = false;
  skipButton.hidden = true;
}

function startJourney() {
  clearTimers();
  showScene(journey);
  stage.classList.remove("ready", "cloud-sweep");
  openButton.hidden = true;
  skipButton.hidden = false;
  status.textContent = locationMessage;
  setStage("map", "A procurar-te pelo mundo...", "O Pai Natal já está a caminho.");
  if (reducedMotion.matches) {
    showLetterReady();
    return;
  }
  schedule(() => {
    title.textContent = "Por entre as nuvens...";
    subtitle.textContent = "A viagem continua pelo céu.";
    stage.classList.add("cloud-sweep");
  }, 6000);
  schedule(() => setStage("house", "Uma paragem especial.", "Parece que encontrámos a casa certa."), 8000);
  schedule(() => stage.classList.remove("cloud-sweep"), 10000);
  schedule(() => setStage("room", "Uma carta à espera...", "A surpresa está quase a chegar."), 16000);
  schedule(showLetterReady, 21500);
}

function useLocation(position) {
  const { latitude, longitude } = position.coords;
  const latDelta = 0.008;
  const lonDelta = Math.min(0.1, latDelta / Math.max(0.08, Math.cos(latitude * Math.PI / 180)));
  const bbox = [
    Math.max(-180, longitude - lonDelta),
    Math.max(-90, latitude - latDelta),
    Math.min(180, longitude + lonDelta),
    Math.min(90, latitude + latDelta)
  ].join(",");
  const params = new URLSearchParams({ bbox, layer: "mapnik", marker: `${latitude},${longitude}` });
  map.src = `https://www.openstreetmap.org/export/embed.html?${params}`;
  stage.classList.add("has-map");
  locationMessage = "A localização indicada pelo teu dispositivo está no centro do mapa.";
  startJourney();
}

locateButton.addEventListener("click", () => {
  if (!navigator.geolocation) {
    locationMessage = "A localização não está disponível. A viagem continua sem ela.";
    startJourney();
    return;
  }
  const request = ++locationRequest;
  locateButton.disabled = true;
  locateButton.textContent = "À espera da localização...";
  navigator.geolocation.getCurrentPosition(
    position => {
      if (request !== locationRequest) return;
      locateButton.disabled = false;
      locateButton.innerHTML = 'Encontrar-me <span aria-hidden="true">↗</span>';
      useLocation(position);
    },
    () => {
      if (request !== locationRequest) return;
      locateButton.disabled = false;
      locateButton.innerHTML = 'Encontrar-me <span aria-hidden="true">↗</span>';
      locationMessage = "Não foi possível obter a localização. A viagem continua sem ela.";
      startJourney();
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
  );
});

document.querySelector("#without-location").addEventListener("click", () => {
  locationRequest++;
  locateButton.disabled = false;
  locateButton.innerHTML = 'Encontrar-me <span aria-hidden="true">↗</span>';
  stage.classList.remove("has-map");
  map.removeAttribute("src");
  locationMessage = "A viajar sem localização: este mapa é apenas ilustrativo.";
  startJourney();
});

skipButton.addEventListener("click", showLetterReady);
openButton.addEventListener("click", () => {
  showScene(letterScene);
  document.querySelector("#letter-title").focus({ preventScroll: true });
});
document.querySelector("#replay").addEventListener("click", startJourney);
