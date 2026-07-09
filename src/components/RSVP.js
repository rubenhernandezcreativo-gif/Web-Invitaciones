import Swal from 'sweetalert2';
import QRCodeStyling from 'qr-code-styling';

export default {
  render(data) {
    return `
      <section id="rsvp" class="section rsvp-section">
        <div class="section-container text-center" style="max-width: 700px;">
          <span class="subtitle" style="display: block; text-align: center;">Confirmación</span>
          <h2 class="title-gold" style="font-size: 3rem; text-align: center; margin-bottom: 20px;">Confirmar Asistencia</h2>
          <div class="ornament"></div>
          
          <div class="glass-card" style="margin-top: 30px;" data-aos="fade-up">
            <p style="font-size: 1.1rem; color: #e5e7eb; margin-bottom: 30px;">
              Agradecemos confirmar tu asistencia antes del 1 de Noviembre de 2026. ¡Esperamos celebrar contigo!
            </p>
            
            <form id="rsvp-form" style="display: flex; flex-direction: column; gap: 20px; text-align: left; max-width: 500px; margin: 0 auto;">
              <div>
                <label for="guest-name" style="display: block; font-size: 0.9rem; color: var(--primary-light); margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.05em;">Nombre Completo</label>
                <input type="text" id="guest-name" required placeholder="Ingresa tu nombre" style="width: 100%; padding: 12px 16px; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: var(--radius-sm); color: #fff; font-family: var(--font-sans); font-size: 1rem; transition: border var(--transition-fast);" />
              </div>
              
              <div>
                <label for="guest-attendance" style="display: block; font-size: 0.9rem; color: var(--primary-light); margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.05em;">¿Asistirás?</label>
                <select id="guest-attendance" style="width: 100%; padding: 12px 16px; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: var(--radius-sm); color: #fff; font-family: var(--font-sans); font-size: 1rem; cursor: pointer; transition: border var(--transition-fast);">
                  <option value="yes" style="background: var(--bg-dark); color: #fff;">Sí, asistiré con gusto</option>
                  <option value="no" style="background: var(--bg-dark); color: #fff;">No podré asistir</option>
                </select>
              </div>
              
              <div>
                <label for="guest-diet" style="display: block; font-size: 0.9rem; color: var(--primary-light); margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.05em;">Requerimientos alimenticios (Opcional)</label>
                <input type="text" id="guest-diet" placeholder="Ej: Vegetariano, Vegano, Alergias..." style="width: 100%; padding: 12px 16px; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: var(--radius-sm); color: #fff; font-family: var(--font-sans); font-size: 1rem; transition: border var(--transition-fast);" />
              </div>
              
              <div style="text-align: center; margin-top: 15px;">
                <button type="submit" class="btn-gold" style="width: 100%;">Confirmar por Formulario</button>
              </div>
            </form>
            
            <div style="margin: 40px 0; border-top: 1px solid var(--glass-border);"></div>
            
            <div class="qr-rsvp-section" style="display: flex; flex-direction: column; align-items: center;">
              <h3 style="color: var(--secondary); font-size: 1.4rem; margin-bottom: 10px;">Pase Virtual QR</h3>
              <p style="font-size: 0.95rem; color: #a1a1aa; max-width: 450px; margin-bottom: 25px;">
                Escanea tu pase digital o compártelo para ingresar directamente al evento.
              </p>
              
              <!-- Placeholder div where QR Code Styling will render the canvas -->
              <div id="canvas-qr" style="background: rgba(255,255,255,0.05); padding: 15px; border-radius: var(--radius-md); border: 1px solid var(--glass-border); display: inline-block;"></div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  init(data) {
    // Generate QR Code Styling
    const qrCode = new QRCodeStyling({
      width: 180,
      height: 180,
      type: "svg",
      data: `${window.location.origin}?guest=SalomeXV`,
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

    const qrContainer = document.getElementById("canvas-qr");
    if (qrContainer) {
      qrContainer.innerHTML = ""; // Clear loader/previous
      qrCode.append(qrContainer);
    }

    // Input borders styling focus
    const inputs = document.querySelectorAll("#rsvp-form input, #rsvp-form select");
    inputs.forEach(input => {
      input.addEventListener("focus", () => {
        input.style.borderColor = "var(--secondary)";
        input.style.outline = "none";
      });
      input.addEventListener("blur", () => {
        input.style.borderColor = "var(--glass-border)";
      });
    });

    // Form submission
    const form = document.getElementById("rsvp-form");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("guest-name").value;
      const attendance = document.getElementById("guest-attendance").value;
      const diet = document.getElementById("guest-diet").value;
      
      // SweetAlert2 elegance
      Swal.fire({
        title: '¡Muchas Gracias!',
        text: attendance === 'yes' 
          ? `Confirmación recibida para: ${name}. ¡Te esperamos con emoción!` 
          : `Entendemos tu situación, ${name}. ¡Gracias por avisar!`,
        icon: 'success',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#fbbf24',
        background: '#180824',
        color: '#ffffff',
        customClass: {
          popup: 'glass-card',
          confirmButton: 'btn-gold'
        }
      });
      
      // Reset form
      form.reset();
    });
  }
};
