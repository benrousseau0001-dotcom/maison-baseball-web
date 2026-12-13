const key = 'hr_capsules_etat';
const valid = (number) => typeof number === 'string' && /^(?:[1-9]|1\d|20)$/.test(number);
let fallback;

export function readProgress(defaultCapsule = null) {
  let saved = fallback;
  try {
    saved = JSON.parse(localStorage.getItem(key));
  } catch {
    // The demo can still run in memory.
  }
  return {
    vues: Array.isArray(saved?.vues) ? [...new Set(saved.vues.filter(valid))] : [],
    enCours: valid(saved?.enCours) ? saved.enCours : defaultCapsule,
  };
}

export function saveProgress(progress) {
  fallback = progress;
  try {
    localStorage.setItem(key, JSON.stringify(progress));
  } catch {
    // Keep progress in memory for this page if browser storage is unavailable.
  }
}

export function startedCount({ vues, enCours }) {
  return vues.length + Number(Boolean(enCours && !vues.includes(enCours)));
}
