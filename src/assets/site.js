// Turns each diagram's list into a step picker. The page is complete without it.
for (const figure of document.querySelectorAll('[data-diagram]')) {
  const buttons = [...figure.querySelectorAll('.flow button')];
  const panel = figure.querySelector('.panel');
  const show = (index) => {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
    const detail = document.getElementById(buttons[index].getAttribute('aria-controls'));
    panel.replaceChildren(...[...detail.children].map((n) => n.cloneNode(true)));
  };
  buttons.forEach((button, i) => {
    button.disabled = false;
    button.addEventListener('click', () => show(i));
    button.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = (i + step + buttons.length) % buttons.length;
      buttons[next].focus();
      show(next);
    });
  });
  panel.hidden = false;
  figure.classList.add('ready');
  show(0);
}
