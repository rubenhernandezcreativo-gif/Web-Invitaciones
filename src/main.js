import './style.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Import all sections statically for the component engine mapping
import Hero from './components/Hero.js';
import Countdown from './components/Countdown.js';
import Story from './components/Story.js';
import Gallery from './components/Gallery.js';
import Timeline from './components/Timeline.js';
import DressCode from './components/DressCode.js';
import Location from './components/Location.js';
import RSVP from './components/RSVP.js';
import SharePhotos from './components/SharePhotos.js';
import Footer from './components/Footer.js';

// Configuration config list
import config from './config.json';

// Component mapping
const componentMap = {
  hero: Hero,
  countdown: Countdown,
  story: Story,
  gallery: Gallery,
  sharephotos: SharePhotos,
  timeline: Timeline,
  dresscode: DressCode,
  location: Location,
  rsvp: RSVP,
  footer: Footer
};

// Default Mockup Data for the Premium Invitation (Rapunzel Theme)
const invitationData = {
  celebrant: "Salome",
  fullName: "Salome Diez Gomez",
  parents: {
    father: "Juan Pablo Diez Libreros",
    mother: "Yurani Gomez Bravo"
  },
  date: "2026-08-29T19:00:00-05:00", // Event Date & Time (Colombia)
  story: "Hay momentos en la vida que son mágicos, y compartirlos con quienes más queremos los hace inolvidables. Te espero para celebrar mis 15 años y comenzar un nuevo capítulo de mis sueños.",
  gallery: [
    "/gallery/millan-104.jpg",
    "/gallery/millan-158.jpg",
    "/gallery/millan-216.jpg",
    "/gallery/millan-218.jpg",
    "/gallery/millan-220.jpg",
    "/gallery/millan-221.jpg",
    "/gallery/millan-258.jpg",
    "/gallery/millan-355.jpg",
    "/gallery/millan-360.jpg",
    "/gallery/millan-621.jpg",
    "/gallery/millan-644.jpg",
    "/gallery/millan-651.jpg",
    "/gallery/millan-772.jpg",
    "/gallery/millan-830.jpg"
  ],
  timeline: [
    { time: "07:00 PM", title: "Recepción de Invitados", desc: "Coctel de bienvenida, alfombra rosa y sesión de fotografías iniciales." },
    { time: "08:30 PM", title: "Vals de Ensueño", desc: "El tradicional vals de quinceañera junto a sus familiares y edecanes." },
    { time: "09:30 PM", title: "Cena de Gala", desc: "Un menú premium preparado especialmente para nuestros distinguidos invitados." },
    { time: "11:00 PM", title: "Gran Apertura de Pista", desc: "¡Comienza la fiesta con DJ profesional, sorpresas y diversión!" }
  ],
  dresscode: {
    type: "Traje de Gala",
    desc: "Caballeros: Traje formal de gala. Damas: Vestido largo de gala. Se solicita cordialmente evitar prendas de color lila (se reserva el color lila para la quinceañera)."
  },
  location: {
    venue: "Sarangel Resort & Events",
    address: "Callejón La Marina 19-110, Rozo, Palmira, Valle del Cauca, Colombia",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sarangel+Resort+%26+Events+Rozo+Palmira+Colombia"
  },
  rsvpDeadline: "2026-08-15T23:59:59-05:00",
  sharedAlbumUrl: "https://photos.google.com/share/placeholder"
};

window.setupMouseSparkles = function() {
  let lastSparkleTime = 0;
  document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastSparkleTime < 45) return; // throttle
    lastSparkleTime = now;

    const sparkle = document.createElement("div");
    sparkle.className = "mouse-sparkle";
    sparkle.style.left = `${e.pageX}px`;
    sparkle.style.top = `${e.pageY}px`;

    const size = 12 + Math.random() * 10;
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;

    document.body.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, 800);
  });
}

// Component Rendering Engine
function initEngine() {
  const appContainer = document.getElementById("app");
  if (!appContainer) return;

  let compiledHtml = "";

  // 1. Loop and Render HTML contents
  config.sections.forEach(sectionKey => {
    const component = componentMap[sectionKey.toLowerCase()];
    if (component && typeof component.render === "function") {
      compiledHtml += component.render(invitationData);
    }
  });

  appContainer.innerHTML = compiledHtml;

  // 2. Loop and Initialize animations/scripts
  config.sections.forEach(sectionKey => {
    const component = componentMap[sectionKey.toLowerCase()];
    if (component && typeof component.init === "function") {
      try {
        component.init(invitationData);
      } catch (err) {
        console.error(`Error initializing component [${sectionKey}]:`, err);
      }
    }
  });

  // 3. Initialize AOS (Animate on Scroll)
  AOS.init({
    duration: 1000,
    once: true,
    offset: 120,
    easing: 'ease-in-out'
  });

  // 4. Remove Splash Screen Loader
  const splash = document.getElementById("splash-screen");
  if (splash) {
    setTimeout(() => {
      splash.style.opacity = "0";
      setTimeout(() => {
        splash.style.display = "none";
      }, 800); // match transition slow
    }, 1500); // hold splash for aesthetic entry
  }

  // 5. Setup Audio Player Widget
  setupAudioPlayer();

  // 6. Generate Magic Particles (Rapunzel Theme)
  createMagicParticles();

  // 7. Setup Mouse Sparkles
  if (typeof window.setupMouseSparkles === "function") {
    window.setupMouseSparkles();
  }
}

function createMagicParticles() {
  const container = document.body;
  
  // 1. Spawn Lanterns
  const numberOfLanterns = 18;
  for (let i = 0; i < numberOfLanterns; i++) {
    const lantern = document.createElement("div");
    lantern.className = "lantern";
    lantern.style.left = `${Math.random() * 95}%`;
    lantern.style.top = `${Math.random() * 100}vh`;
    const duration = 15 + Math.random() * 12;
    const delay = Math.random() * -27; // start immediately at staggered heights
    lantern.style.animationDuration = `${duration}s, 4s`;
    lantern.style.animationDelay = `${delay}s, ${Math.random() * 4}s`;
    const scale = 0.6 + Math.random() * 0.7;
    lantern.style.transform = `scale(${scale})`;
    container.appendChild(lantern);
  }

  // 2. Spawn Twinkling Stars
  const numberOfStars = 35;
  for (let i = 0; i < numberOfStars; i++) {
    const star = document.createElement("div");
    star.className = "star-particle";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}vh`;
    const size = 1 + Math.random() * 3; // 1px to 4px
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    const delay = Math.random() * -5;
    const duration = 2 + Math.random() * 3;
    star.style.animationDelay = `${delay}s`;
    star.style.animationDuration = `${duration}s`;
    container.appendChild(star);
  }
}

function setupAudioPlayer() {
  const musicBtn = document.getElementById("music-control");
  const audio = document.getElementById("bg-music");

  if (!musicBtn || !audio) return;

  musicBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().then(() => {
        musicBtn.classList.add("music-pulse");
        musicBtn.querySelector("span").textContent = "⏸";
      }).catch(err => {
        console.warn("Failed to play audio:", err);
      });
    } else {
      audio.pause();
      musicBtn.classList.remove("music-pulse");
      musicBtn.querySelector("span").textContent = "▶";
    }
  });
}

// Boot the Application
window.addEventListener("DOMContentLoaded", initEngine);
