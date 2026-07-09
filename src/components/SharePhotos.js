import QRCodeStyling from 'qr-code-styling';

export default {
  render(data) {
    return `
      <section id="sharephotos" class="section sharephotos-section" style="background: rgba(12, 2, 20, 0.5);">
        <div class="section-container">
          <div class="split-layout">
            <div class="split-text text-center-mobile" data-aos="fade-right">
              <span class="subtitle" style="display: block;">Álbum de Recuerdos</span>
              <h2 class="title-gold" style="font-size: 3rem; margin-bottom: 20px;">Comparte tus Fotos</h2>
              <div class="ornament" style="margin-left: 0; margin-right: auto;"></div>
              
              <div class="glass-card" style="margin-top: 20px;">
                <p style="font-size: 1.1rem; color: #f3f4f6; line-height: 1.8; margin-bottom: 25px; text-align: left;">
                  ¡Queremos guardar cada momento mágico de esta noche! Ayúdanos a capturar todos los recuerdos escaneando el código QR o presionando el botón para subir tus fotos y videos directamente a nuestro álbum digital compartido.
                </p>
                <div style="text-align: left;">
                  <a href="${data.sharedAlbumUrl}" target="_blank" rel="noopener noreferrer" class="btn-gold" style="display: inline-block;">
                    Subir mis fotos
                  </a>
                </div>
              </div>
            </div>
            
            <div class="split-photo text-center" data-aos="fade-left" style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
              <div class="glass-card" style="padding: 30px; display: inline-block; border-color: rgba(251, 191, 36, 0.3); background: rgba(24, 8, 36, 0.65);">
                <h3 style="font-size: 1.3rem; color: var(--secondary); margin-bottom: 15px; font-family: var(--font-serif);">Escanear para Subir</h3>
                
                <!-- QR Code Styling Canvas container -->
                <div id="canvas-share-qr" style="background: rgba(255,255,255,0.05); padding: 15px; border-radius: var(--radius-md); border: 1px solid var(--glass-border); display: inline-block; margin-bottom: 15px;"></div>
                
                <p style="font-size: 0.85rem; color: #a1a1aa; letter-spacing: 0.05em;">
                  Abre tu cámara y enfoca el código
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  init(data) {
    // Generate QR Code dynamically pointing to the shared album URL
    const qrCode = new QRCodeStyling({
      width: 190,
      height: 190,
      type: "svg",
      data: data.sharedAlbumUrl,
      dotsOptions: {
        color: "#fbbf24",
        type: "rounded"
      },
      backgroundOptions: {
        color: "transparent",
      },
      cornersSquareOptions: {
        color: "#fbbf24",
        type: "extra-rounded"
      },
      cornersDotOptions: {
        color: "#fef08a",
        type: "dot"
      }
    });

    const qrContainer = document.getElementById("canvas-share-qr");
    if (qrContainer) {
      qrContainer.innerHTML = ""; // Clear loader
      qrCode.append(qrContainer);
    }

    // Add mobile-only text alignment fix
    const style = document.createElement('style');
    style.innerHTML = `
      @media (max-width: 900px) {
        .sharephotos-section .text-center-mobile .ornament {
          margin-left: auto !important;
          margin-right: auto !important;
        }
        .sharephotos-section .glass-card p {
          text-align: center !important;
        }
        .sharephotos-section .glass-card div {
          text-align: center !important;
        }
      }
    `;
    document.head.appendChild(style);
  }
};
