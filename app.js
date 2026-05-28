document.addEventListener('DOMContentLoaded', () => {
  const jarWrapper  = document.getElementById('jarWrapper');
  const colourList  = document.getElementById('colourList');
  const revealBtn   = document.getElementById('revealBtn');
  const slipOverlay = document.getElementById('slipOverlay');
  const slipColour  = document.getElementById('slipColour');
  const slipTheme   = document.getElementById('slipTheme');
  const slipStar    = document.getElementById('slipStar');
  const slipMessage = document.getElementById('slipMessage');
  const backBtn     = document.getElementById('backBtn');

  let selected = null;

  function shakeJar() {
    jarWrapper.classList.remove('shake');
    void jarWrapper.offsetWidth;
    jarWrapper.classList.add('shake');
    setTimeout(() => jarWrapper.classList.remove('shake'), 950);
  }

  function buildList() {
    STAR_COLORS.forEach(c => {
      const row = document.createElement('div');
      row.className = 'colour-row';
      row.innerHTML = `
        <span class="row-star" style="color:${c.color}">★</span>
        <span class="row-info">
          <span class="row-name">${c.name}</span>
          <span class="row-theme">${c.theme}</span>
        </span>
        <span class="row-check" style="color:${c.color}">✓</span>
      `;
      row.addEventListener('click', () => pick(row, c));
      colourList.appendChild(row);
    });
  }

  function pick(row, c) {
    document.querySelectorAll('.colour-row').forEach(r => {
      r.classList.remove('selected');
      r.style.borderColor = 'transparent';
    });
    row.classList.add('selected');
    row.style.borderColor = c.color;
    selected = c;
    revealBtn.disabled = false;
  }

  function reveal() {
    if (!selected) return;
    shakeJar();
    const msg = selected.messages[Math.floor(Math.random() * selected.messages.length)];
    setTimeout(() => {
      slipColour.textContent      = selected.name;
      slipTheme.textContent       = selected.theme;
      slipStar.textContent        = '★';
      slipStar.style.color        = selected.color;
      slipStar.style.textShadow   = `0 0 18px ${selected.color}`;
      slipMessage.textContent     = msg;
      slipOverlay.classList.add('visible');
    }, 990);
  }

  function close() {
    slipOverlay.classList.remove('visible');
  }

  revealBtn.addEventListener('click', reveal);
  backBtn.addEventListener('click', close);
  slipOverlay.addEventListener('click', e => { if (e.target === slipOverlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // Intro shake on load
  setTimeout(shakeJar, 700);

  buildList();
});
