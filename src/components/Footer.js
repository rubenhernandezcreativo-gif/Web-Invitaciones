export default {
  render(data) {
    return `
      <footer id="footer" class="section footer-section" style="min-height: 40vh; padding: 60px 20px; background: #0c0214;">
        <div class="section-container text-center">
          <h2 class="title-gold floating-magic" style="font-size: 3rem; margin-bottom: 10px;">¡Te Esperamos!</h2>
          <div class="ornament" style="margin-bottom: 20px;"></div>
          
          <p style="font-size: 1.1rem; color: var(--primary-light); max-width: 500px; margin: 0 auto 30px;">
            Tu presencia hará este día aún más especial. No faltes.
          </p>
          
          <p style="font-size: 0.85rem; color: #585063; letter-spacing: 0.05em; margin-top: 50px;">
            Diseñado con amor para Salome • &copy; 2026 Todos los derechos reservados.
          </p>
        </div>
      </footer>
    `;
  },

  init(data) {
    // End of components
  }
};
