import { readProgress, saveProgress, startedCount } from './progression.js';

const rows = [...document.querySelectorAll('.ligne-capsule')];
const title = document.getElementById('lecteur-titre');
const subtitle = document.getElementById('lecteur-num');
const duration = document.getElementById('lecteur-duree');
const total = document.getElementById('temps-total');
const progressCount = document.getElementById('acces-nb');
const progressBar = document.getElementById('acces-barre');
let progress = readProgress('1');

function render() {
  const current = rows.find((row) => row.dataset.num === progress.enCours) ?? rows[0];
  title.textContent = current.querySelector('.titre-capsule').textContent;
  subtitle.textContent = `Capsule ${current.dataset.num} · Section ${current.dataset.section}`;
  duration.textContent = current.dataset.duree;
  total.textContent = current.dataset.duree;
  const started = startedCount(progress);
  progressCount.textContent = started;
  progressBar.style.width = `${started / rows.length * 100}%`;
  rows.forEach((row) => {
    const number = row.dataset.num;
    const watched = progress.vues.includes(number);
    const check = row.querySelector('.verif');
    row.classList.toggle('active', row === current);
    row.querySelector('.choisir-capsule').setAttribute('aria-pressed', String(row === current));
    check.classList.toggle('vue', watched);
    check.setAttribute('aria-pressed', String(watched));
  });
}

rows.forEach((row) => {
  const number = row.dataset.num;
  row.querySelector('.choisir-capsule').addEventListener('click', () => {
    progress.enCours = number;
    saveProgress(progress);
    render();
    title.focus();
  });
  row.querySelector('.verif').addEventListener('click', () => {
    progress.vues = progress.vues.includes(number)
      ? progress.vues.filter((watched) => watched !== number)
      : [...progress.vues, number];
    saveProgress(progress);
    render();
  });
});

document.getElementById('reset-demo').addEventListener('click', () => {
  progress = { vues: [], enCours: '1' };
  saveProgress(progress);
  render();
});
render();
