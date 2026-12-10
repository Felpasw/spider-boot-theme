const choices = [...document.querySelectorAll('[data-choice]')];
const chosenName = document.querySelector('#chosen-name');
const status = document.querySelector('#status');
const launch = document.querySelector('#launch');
const names = { linux: 'Linux', windows: 'Windows' };
let selected = 'linux';

function selectSystem(system) {
  selected = system;
  document.body.dataset.system = system;
  chosenName.textContent = names[system];
  status.textContent = 'Escolha um lado para continuar.';

  for (const button of choices) {
    const active = button.dataset.choice === system;
    button.classList.toggle('selected', active);
    button.setAttribute('aria-pressed', String(active));
    button.querySelector('.selection-text').textContent = active ? 'SELECIONADO' : 'SELECIONAR';
  }
}

function confirmSelection() {
  status.textContent = `${names[selected]} selecionado. Esta prévia simula a escolha do sistema; a configuração de boot será feita depois.`;
}

for (const button of choices) {
  button.addEventListener('click', () => selectSystem(button.dataset.choice));
}

launch.addEventListener('click', confirmSelection);

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;

  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    const system = event.key === 'ArrowLeft' ? 'linux' : 'windows';
    selectSystem(system);
    choices.find((button) => button.dataset.choice === system).focus({ preventScroll: true });
  }

  if (event.key === 'Enter' && event.target.tagName !== 'A') {
    event.preventDefault();
    confirmSelection();
  }
});
