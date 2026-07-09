export default {
  render(data) {
    return `
      <section id="dresscode" class="section dresscode-section">
        <div class="section-container text-center" style="max-width: 700px;">
          <span class="subtitle" style="display: block; text-align: center;">Código de Vestimenta</span>
          <h2 class="title-gold" style="font-size: 3rem; text-align: center; margin-bottom: 20px;">Cómo Vestir</h2>
          <div class="ornament"></div>
          
          <div class="glass-card text-center" style="margin-top: 30px; display: flex; flex-direction: column; align-items: center;" data-aos="fade-up">
            <!-- Elegant Suit & Gown SVG Icon -->
            <div class="dress-icon-container" style="background: rgba(251, 191, 36, 0.1); width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; border: 1px solid rgba(251, 191, 36, 0.3);">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" class="title-gold" style="color: var(--secondary);">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h10a2 2 0 012 2v14a2 2 0 01-2 2z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v18" />
              </svg>
            </div>
            
            <h3 style="font-size: 1.8rem; color: var(--secondary); margin-bottom: 15px;">Pase de Vestir: ${data.dresscode.type}</h3>
            <p style="font-size: 1.1rem; color: #f3f4f6; max-width: 500px; margin: 0 auto; line-height: 1.7;">
              ${data.dresscode.desc}
            </p>
          </div>
        </div>
      </section>
    `;
  },

  init(data) {
    // AOS animations
  }
};
