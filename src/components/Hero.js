import gsap from 'gsap';

export default {
  render(data) {
    return `
      <section id="hero" class="section hero-section">
        <div class="hero-bg-overlay"></div>
        <div class="section-container hero-container">
          <div class="split-layout">
            <div class="split-text text-center-mobile">
              <span class="subtitle hero-subtitle" style="display: block;">Mis XV Años</span>
              <h1 class="celebrant-name title-gold floating-magic" style="font-size: 4.8rem; margin: 15px 0; line-height: 1.1;">${data.celebrant}</h1>
              <div class="ornament" style="margin-left: 0; margin-right: auto;"></div>
              <p class="hero-date" style="font-size: 1.4rem; letter-spacing: 0.1em; font-family: var(--font-serif); margin-bottom: 35px; color: #f3f4f6;">
                SÁBADO, 29 DE AGOSTO DE 2026
              </p>
              <div>
                <button id="btn-open-invitation" class="btn-gold">Abrir Invitación</button>
              </div>
            </div>
            <div class="split-photo hero-photo-card">
              <div class="premium-photo-container tilted-right" style="height: 500px;">
                <div class="premium-photo-container-inner-wrap">
                  <img src="/gallery/millan-355.jpg" alt="Salome" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  init(data) {
    // GSAP Intro animation
    gsap.from(".hero-subtitle", {
      opacity: 0,
      y: -30,
      duration: 1.2,
      ease: "power3.out"
    });

    gsap.from(".celebrant-name", {
      opacity: 0,
      scale: 0.8,
      duration: 1.5,
      delay: 0.3,
      ease: "elastic.out(1, 0.5)"
    });

    gsap.from(".hero-date", {
      opacity: 0,
      y: 30,
      duration: 1.2,
      delay: 0.6,
      ease: "power3.out"
    });

    gsap.from("#btn-open-invitation", {
      opacity: 0,
      y: 40,
      duration: 1.2,
      delay: 0.9,
      ease: "power3.out"
    });

    gsap.from(".hero-photo-card", {
      opacity: 0,
      x: 50,
      scale: 0.95,
      duration: 1.5,
      delay: 0.8,
      ease: "power3.out"
    });

    // Handle scroll to next section
    document.getElementById("btn-open-invitation")?.addEventListener("click", () => {
      // Play audio player if paused
      const audio = document.getElementById("bg-music");
      const musicBtn = document.getElementById("music-control");
      if (audio && audio.paused) {
        audio.play().then(() => {
          musicBtn?.classList.add("music-pulse");
          if (musicBtn) musicBtn.querySelector("span").textContent = "⏸";
        }).catch(err => console.log("User interaction required for autoplay: ", err));
      }

      // Scroll to second section (countdown)
      document.getElementById("countdown")?.scrollIntoView({ behavior: "smooth" });
    });

    // Fix alignments for mobile viewports using simple media query styling inside JS
    const style = document.createElement('style');
    style.innerHTML = `
      @media (max-width: 900px) {
        .text-center-mobile {
          text-align: center !important;
        }
        .text-center-mobile .ornament {
          margin-left: auto !important;
          margin-right: auto !important;
        }
      }
    `;
    document.head.appendChild(style);
  }
};
