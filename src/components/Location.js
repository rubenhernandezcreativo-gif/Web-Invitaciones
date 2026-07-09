export default {
  render(data) {
    return `
      <section id="location" class="section location-section">
        <div class="section-sun-bg"></div>
        <div class="section-container text-center" style="max-width: 800px;">
          <span class="subtitle" style="display: block; text-align: center;">Ubicación</span>
          <h2 class="title-gold" style="font-size: 3rem; text-align: center; margin-bottom: 20px;">Dónde y Cuándo</h2>
          <div class="ornament"></div>
          
          <div class="glass-card" style="margin-top: 30px;" data-aos="fade-up">
            <h3 style="font-size: 1.8rem; color: var(--secondary); margin-bottom: 10px;">${data.location.venue}</h3>
            <p style="font-size: 1.1rem; color: #e5e7eb; margin-bottom: 25px;">${data.location.address}</p>
            
            <!-- Map Container with Placeholder Map Styling -->
            <div class="map-container" style="width: 100%; height: 350px; border-radius: var(--radius-md); overflow: hidden; margin-bottom: 30px; border: 1px solid var(--glass-border); position: relative; background: #180824; display: flex; align-items: center; justify-content: center;">
              <!-- Embedded Map (Standard Google Maps iframe for bogota area as placeholder) -->
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127252.12213768822!2d-74.15317799518047!3d4.661858595568114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9bfd2da0a929%3A0x6b579670f3f22820!2zQm9nb3TDoSwgQ29sb21iaWE!5e0!3m2!1ses!2sco!4v1700000000000!5m2!1ses!2sco" 
                width="100%" 
                height="100%" 
                style="border:0;" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
            
            <a href="${data.location.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-gold">
              Ver en Google Maps
            </a>
          </div>
        </div>
      </section>
    `;
  },

  init(data) {
    // AOS animations
  }
};
