// Magic Library — Chamber 1: The First Shelf
// The player swaps three enchanted books into Moon → Star → Sun order.

const screens = ['homeScreen', 'levelsScreen', 'gameScreen', 'riddleScreen', 'symbolScreen', 'curseScreen', 'finalScreen', 'winScreen'];
const levelInfo = [
  { name: 'The First Shelf', detail: 'Arrange the Moon, Star and Sun', unlocked: true },
  { name: 'Enchanted Books', detail: 'Follow clues to unlock the next door', unlocked: false },
  { name: 'The Lost Symbols', detail: 'Decode three ancient magical marks', unlocked: false },
  { name: 'Cursed Library', detail: 'Avoid magical traps and hazards', unlocked: false },
  { name: 'The Final Passage', detail: 'Face the ultimate library puzzle', unlocked: false }
];

const $ = (id) => document.getElementById(id);
let unlockedLevel = 1;
function showScreen(screenId) {
  screens.forEach((id) => $(id).classList.toggle('hidden', id !== screenId));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function stopTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}
function renderLevels() {
  $('levelList').innerHTML = '';
  levelInfo.forEach((level, index) => {
    const isUnlocked = index < unlockedLevel;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `level-card ${isUnlocked ? 'available' : 'locked'}`;
    card.disabled = !isUnlocked;

    const number = document.createElement('div');
    number.className = 'level-number';
    number.textContent = `CHAMBER 0${index + 1}`;
    const name = document.createElement('div');
    name.className = 'level-name';
    name.textContent = level.name;
    const detail = document.createElement('div');
    detail.className = 'level-status';
    detail.textContent = isUnlocked ? '✧ Unlocked — Play now' : '🔒 Locked — Complete the previous level';

    card.append(number, name, detail);
    if (isUnlocked) {
      card.addEventListener('click', () => startLevel(index + 1));
    }
    $('levelList').appendChild(card);
  });
}
function goToLevels() {
  stopTimer();
  renderLevels();
  showScreen('levelsScreen');
}
$('levelsButton').addEventListener('click', () => {
  renderLevels();
  showScreen('levelsScreen');
});
$('nextButton').addEventListener('click', goToLevels);
$('winLevelsButton').addEventListener('click', goToLevels);

document.querySelectorAll('[data-back]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!$('gameScreen').classList.contains('hidden')) {
      goToLevels();
    } else {
      showScreen('homeScreen');
    }
  });
});

renderLevels();
