export default {
  render(data) {
    return `
      <section id="story" class="section story-section">
        <div class="section-container">
          <div class="split-layout">
            <div class="split-photo" data-aos="fade-right">
              <div class="premium-photo-container tilted-left" style="height: 480px;">
                <div class="premium-photo-container-inner-wrap">
                  <img src="/gallery/millan-220.jpg" alt="Salome" />
                </div>
              </div>
            </div>
            <div class="split-text text-center-mobile" data-aos="fade-left">
              <span class="subtitle" style="display: block;">Con la bendición de Dios y mis Padres</span>
              <h3 class="parents-names" style="font-family: var(--font-serif); font-size: 1.8rem; color: var(--secondary); margin-bottom: 20px; font-weight: 600; line-height: 1.4; letter-spacing: 0.05em;">
                ${data.parents.father} <br>&<br> ${data.parents.mother}
              </h3>
              <div class="ornament" style="margin-left: 0; margin-right: auto;"></div>
              
              <div class="glass-card" style="margin-top: 20px; padding: 30px;">
                <p style="font-family: var(--font-serif); font-size: 1.25rem; font-style: italic; line-height: 1.8; color: #fefefe; text-align: left;">
                  "${data.story}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  init(data) {
    // Add mobile-only text alignment fix to maintain premium layout
    const style = document.createElement('style');
    style.innerHTML = `
      @media (max-width: 900px) {
        .story-section .text-center-mobile .ornament {
          margin-left: auto !important;
          margin-right: auto !important;
        }
        .story-section .glass-card p {
          text-align: center !important;
        }
      }
    `;
    document.head.appendChild(style);
  }
};
