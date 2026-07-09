import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default {
  render(data) {
    const slides = data.gallery.map(img => `
      <div class="swiper-slide" style="display: flex; justify-content: center; align-items: center;">
        <img src="${img}" alt="Foto de Salome" style="width: 100%; height: 500px; object-fit: cover; border-radius: var(--radius-md); border: 2px solid var(--glass-border);" />
      </div>
    `).join('');

    return `
      <section id="gallery" class="section gallery-section">
        <div class="section-container">
          <span class="subtitle" style="display: block; text-align: center;">Mis Recuerdos</span>
          <h2 class="title-gold" style="font-size: 3rem; text-align: center; margin-bottom: 20px;">Galería de Fotos</h2>
          <div class="ornament"></div>
          
          <!-- Swiper Gallery Container -->
          <div class="swiper-container-wrapper" style="position: relative; max-width: 800px; margin: 40px auto 0;" data-aos="zoom-in">
            <div class="swiper main-swiper">
              <div class="swiper-wrapper">
                ${slides}
              </div>
              <!-- Swiper Pagination -->
              <div class="swiper-pagination"></div>
              <!-- Swiper Buttons -->
              <div class="swiper-button-prev" style="color: var(--secondary);"></div>
              <div class="swiper-button-next" style="color: var(--secondary);"></div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  init(data) {
    new Swiper('.main-swiper', {
      modules: [Navigation, Pagination, Autoplay],
      loop: true,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      slidesPerView: 1,
      spaceBetween: 20,
      breakpoints: {
        640: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 1.2,
          centeredSlides: true,
        }
      }
    });
  }
};
