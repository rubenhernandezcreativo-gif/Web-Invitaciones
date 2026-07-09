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
import Footer from './components/Footer.js';

// Configuration config list
import config from './config.json';

// Component mapping
const componentMap = {
  hero: Hero,
  countdown: Countdown,
  story: Story,
  gallery: Gallery,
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
    "https://images.unsplash.com/photo-1549417229-aa67d3263c09?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1520854221256-174b1ec358ef?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop"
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
  rsvpDeadline: "2026-08-15T23:59:59-05:00"
};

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
