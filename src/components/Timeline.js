export default {
  render(data) {
    const timelineItems = data.timeline.map((item, idx) => `
      <div class="timeline-item" style="display: flex; gap: 30px; margin-bottom: 40px; text-align: left; align-items: flex-start;" data-aos="${idx % 2 === 0 ? 'fade-right' : 'fade-left'}">
        <div class="timeline-time-badge" style="background: linear-gradient(135deg, var(--secondary-light) 0%, var(--secondary) 100%); color: var(--primary-dark); font-weight: 700; font-family: var(--font-serif); padding: 8px 18px; border-radius: var(--radius-sm); font-size: 1.1rem; box-shadow: 0 4px 10px rgba(251, 191, 36, 0.3); min-width: 90px; text-align: center;">
          ${item.time}
        </div>
        <div class="glass-card timeline-content" style="flex: 1; padding: 25px;">
          <h3 style="color: var(--secondary); margin-bottom: 8px; font-size: 1.3rem;">${item.title}</h3>
          <p style="color: #e5e5e5; font-size: 0.95rem;">${item.desc}</p>
        </div>
      </div>
    `).join('');

    return `
      <section id="timeline" class="section timeline-section">
        <div class="section-sun-bg"></div>
        <div class="section-container" style="max-width: 800px;">
          <span class="subtitle" style="display: block; text-align: center;">El Itinerario</span>
          <h2 class="title-gold" style="font-size: 3rem; text-align: center; margin-bottom: 20px;">Cronograma del Evento</h2>
          <div class="ornament"></div>
          <div class="kingdom-flags-divider" data-aos="fade-up"></div>
          
          <div class="timeline-container" style="position: relative; margin-top: 30px;">
            <!-- Center Line for Large Screens -->
            <div class="timeline-line" style="position: absolute; left: 45px; top: 0; bottom: 0; width: 2px; background: rgba(255,255,255,0.08); pointer-events: none; z-index: 1;"></div>
            
            <div class="timeline-items-wrapper" style="position: relative; z-index: 2;">
              ${timelineItems}
            </div>
          </div>
        </div>
      </section>
    `;
  },

  init(data) {
    // AOS takes care of it
  }
};
