document.addEventListener('DOMContentLoaded', () => {
  const bottleWrapper  = document.getElementById('bottleWrapper');
  const starsInBottle  = document.getElementById('starsInBottle');
  const colorButtonsEl = document.getElementById('colorButtons');
  const messageOverlay = document.getElementById('messageOverlay');
  const messageStar    = document.getElementById('messageStar');
  const messageTheme   = document.getElementById('messageTheme');
  const messageText    = document.getElementById('messageText');
  const closeBtn       = document.getElementById('closeBtn');

  function generateBottleStars() {
    const colors = STAR_COLORS.map(c => c.color);
    for (let i = 0; i < 30; i++) {
      const el = document.createElement('span');
      el.className   = 'star-in-bottle';
      el.textContent = '★';
      el.style.color            = colors[Math.floor(Math.random() * colors.length)];
      el.style.left             = (4 + Math.random() * 86) + '%';
      el.style.top              = (4 + Math.random() * 88) + '%';
      el.style.fontSize         = (8 + Math.random() * 12) + 'px';
      el.style.opacity          = (0.5 + Math.random() * 0.5).toFixed(2);
      el.style.animationDelay   = -(Math.random() * 5) + 's';
      el.style.animationDuration= (2.5 + Math.random() * 3.5) + 's';
      starsInBottle.appendChild(el);
    }
  }

  function generateColorButtons() {
    STAR_COLORS.forEach(colorData => {
      const btn = document.createElement('button');
      btn.className = 'color-btn';
      btn.style.backgroundColor = colorData.color;
      btn.style.color = colorData.textColor || '#ffffff';
      btn.setAttribute('aria-label', colorData.name + ' star');
      btn.innerHTML = `
        <span class="btn-star">★</span>
        <span class="btn-label">${colorData.name}</span>
      `;
      btn.addEventListener('click', () => onColorPicked(colorData));
      colorButtonsEl.appendChild(btn);
    });
  }

  function onColorPicked(colorData) {
    bottleWrapper.classList.remove('shake');
    void bottleWrapper.offsetWidth; // force reflow to restart animation
    bottleWrapper.classList.add('shake');

    setTimeout(() => bottleWrapper.classList.remove('shake'), 920);

    const msgs = colorData.messages;
    const msg  = msgs[Math.floor(Math.random() * msgs.length)];
    setTimeout(() => showMessage(colorData, msg), 970);
  }

  function showMessage(colorData, text) {
    messageStar.textContent          = '★';
    messageStar.style.color          = colorData.color;
    messageStar.style.textShadow     = `0 0 30px ${colorData.color}`;
    messageTheme.textContent         = colorData.theme;
    messageTheme.style.color         = colorData.color;
    messageText.textContent          = text;
    messageOverlay.classList.add('visible');
  }

  function closeMessage() {
    messageOverlay.classList.remove('visible');
  }

  closeBtn.addEventListener('click', closeMessage);
  messageOverlay.addEventListener('click', e => {
    if (e.target === messageOverlay) closeMessage();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMessage();
  });

  generateBottleStars();
  generateColorButtons();
});
