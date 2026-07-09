export default {
  render(data) {
    return `
      <section id="dresscode" class="section dresscode-section">
        <div class="section-container">
          <div class="split-layout">
            <div class="split-text text-center-mobile" data-aos="fade-right">
              <span class="subtitle" style="display: block;">Código de Vestimenta</span>
              <h2 class="title-gold" style="font-size: 3rem; margin-bottom: 20px;">Cómo Vestir</h2>
              <div class="ornament" style="margin-left: 0; margin-right: auto;"></div>
              
              <div class="glass-card" style="margin-top: 20px; display: flex; flex-direction: column; align-items: flex-start; text-align: left;">
                <!-- Elegant Suit & Gown SVG Icon -->
                <div class="dress-icon-container" style="background: rgba(251, 191, 36, 0.1); width: 70px; height: 70px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; border: 1px solid rgba(251, 191, 36, 0.3);">
                  <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" class="title-gold" style="color: var(--secondary);">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h10a2 2 0 012 2v14a2 2 0 01-2 2z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v18" />
                  </svg>
                </div>
                
                <h3 style="font-size: 1.6rem; color: var(--secondary); margin-bottom: 12px; font-family: var(--font-serif);">Pase de Vestir: ${data.dresscode.type}</h3>
                <p style="font-size: 1.05rem; color: #f3f4f6; line-height: 1.7;">
                  ${data.dresscode.desc}
                </p>
              </div>
            </div>
            
            <div class="split-photo" data-aos="fade-left">
              <div class="premium-photo-container tilted-right" style="height: 480px;">
                <div class="premium-photo-container-inner-wrap">
                  <img src="/gallery/millan-772.jpg" alt="Dress Code Salome" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  init(data) {
    const style = document.createElement('style');
    style.innerHTML = `
      @media (max-width: 900px) {
        .dresscode-section .text-center-mobile .ornament {
          margin-left: auto !important;
          margin-right: auto !important;
        }
        .dresscode-section .glass-card {
          align-items: center !important;
          text-align: center !important;
        }
      }
    `;
    document.head.appendChild(style);
  }
};
