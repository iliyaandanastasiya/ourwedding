document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Плавное появление панелей при скролле (Intersection Observer) ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.panel').forEach(panel => {
    observer.observe(panel);
  });

  // --- 2. Таймер до свадьбы ---
  const timerContainer = document.getElementById('timer');
  // Меняй дату здесь, если нужно
  const weddingDate = new Date('2026-08-30T15:30:00');

  function updateTimer() {
    const now = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
      timerContainer.innerHTML = `
        <p style="color:#4A4440; font-family:'New Standard Old', serif; text-align:center; font-size:1.2rem;">
          Свадьба уже состоялась! 🎉
        </p>
      `;
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    timerContainer.innerHTML = `
      <div class="timer-item">
        <span class="timer-label">дни</span>
        <span class="timer-value">${String(days).padStart(2, '0')}</span>
      </div>
      <div class="timer-item">
        <span class="timer-label">часы</span>
        <span class="timer-value">${String(hours).padStart(2, '0')}</span>
      </div>
      <div class="timer-item">
        <span class="timer-label">минуты</span>
        <span class="timer-value">${String(minutes).padStart(2, '0')}</span>
      </div>
      <div class="timer-item">
        <span class="timer-label">секунды</span>
        <span class="timer-value">${String(seconds).padStart(2, '0')}</span>
      </div>
    `;
  }

  updateTimer();
  setInterval(updateTimer, 1000);

  // --- 3. Программа дня: генерация временной шкалы ---
  const timeline = document.getElementById('timeline');
  if (timeline) {
    const programItems = [
      { time: '15:30', desc: 'Сбор гостей' },
      { time: '16:00', desc: 'Начало церемонии' },
      { time: '17:00', desc: 'Начало банкета' },
      { time: '23:00', desc: 'Окончание мероприятия' }
    ];

    programItems.forEach(item => {
      const point = document.createElement('div');
      point.className = 'time-point';
      point.innerHTML = `
        <div class="time-dot"></div>
        <div class="time-content">
          <span class="time-label">${item.time}</span>
          <span class="time-desc">${item.desc}</span>
        </div>
      `;
      timeline.appendChild(point);
    });
  }

  // --- 4. Адаптивная коррекция шрифтов на очень узких экранах ---
  function adjustMobile() {
    const width = window.innerWidth;
    if (width < 360) {
      document.querySelectorAll('.name-first, .name-second').forEach(el => {
        const currentSize = parseFloat(window.getComputedStyle(el).fontSize);
        if (currentSize > 2.8) {
          el.style.fontSize = '2.6rem';
        }
      });
    } else {
      document.querySelectorAll('.name-first, .name-second').forEach(el => {
        el.style.fontSize = '';
      });
    }
  }
  window.addEventListener('resize', adjustMobile);
  adjustMobile();
});
