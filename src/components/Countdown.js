import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

dayjs.extend(duration);

export default {
  render(data) {
    return `
      <section id="countdown" class="section countdown-section">
        <div class="section-sun-bg"></div>
        <div class="section-container text-center">
          <span class="subtitle" style="display: block; text-align: center;">Falta Muy Poco</span>
          <h2 class="title-gold" style="font-size: 3rem; text-align: center; margin-bottom: 20px;">Cuenta Regresiva</h2>
          <div class="ornament"></div>
          
          <div class="glass-card countdown-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; max-width: 600px; margin: 40px auto 0; text-align: center;">
            <div class="countdown-item">
              <span id="days" class="countdown-number" style="font-size: 3.5rem; font-weight: 700; color: var(--secondary); font-family: var(--font-serif); display: block;">00</span>
              <span class="countdown-label" style="text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.1em; color: var(--primary-light);">Días</span>
            </div>
            <div class="countdown-item">
              <span id="hours" class="countdown-number" style="font-size: 3.5rem; font-weight: 700; color: var(--secondary); font-family: var(--font-serif); display: block;">00</span>
              <span class="countdown-label" style="text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.1em; color: var(--primary-light);">Horas</span>
            </div>
            <div class="countdown-item">
              <span id="minutes" class="countdown-number" style="font-size: 3.5rem; font-weight: 700; color: var(--secondary); font-family: var(--font-serif); display: block;">00</span>
              <span class="countdown-label" style="text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.1em; color: var(--primary-light);">Minutos</span>
            </div>
            <div class="countdown-item">
              <span id="seconds" class="countdown-number" style="font-size: 3.5rem; font-weight: 700; color: var(--secondary); font-family: var(--font-serif); display: block;">00</span>
              <span class="countdown-label" style="text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.1em; color: var(--primary-light);">Segundos</span>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  init(data) {
    const targetDate = dayjs(data.date);

    function updateCountdown() {
      const now = dayjs();
      const diff = targetDate.diff(now);

      if (diff <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
      }

      const dur = dayjs.duration(diff);
      const days = Math.floor(dur.asDays());
      const hours = dur.hours();
      const minutes = dur.minutes();
      const seconds = dur.seconds();

      const daysEl = document.getElementById("days");
      const hoursEl = document.getElementById("hours");
      const minutesEl = document.getElementById("minutes");
      const secondsEl = document.getElementById("seconds");

      if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
      if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }
};
