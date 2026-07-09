export default {
  render(data) {
    return `
      <section id="story" class="section story-section">
        <div class="section-container text-center" style="max-width: 800px;">
          <span class="subtitle" style="display: block; text-align: center;">Con la bendición de Dios y mis Padres</span>
          <h3 class="parents-names" style="font-family: var(--font-serif); font-size: 1.8rem; color: var(--secondary); margin-bottom: 25px; font-weight: 600; line-height: 1.5; letter-spacing: 0.05em;" data-aos="fade-up">
            ${data.parents.father} <br>&<br> ${data.parents.mother}
          </h3>
          <div class="ornament"></div>
          
          <div class="glass-card" style="margin-top: 30px;" data-aos="fade-up" data-aos-delay="200">
            <p style="font-family: var(--font-serif); font-size: 1.4rem; font-style: italic; line-height: 1.8; color: #fefefe;">
              "${data.story}"
            </p>
          </div>
        </div>
      </section>
    `;
  },

  init(data) {
    // Initializer if any special interactions are needed. AOS is handled globally.
  }
};
