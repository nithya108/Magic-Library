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

const bookTypes = [
  { name: 'MOON', symbol: '☾', id: 'moon' },
  { name: 'STAR', symbol: '✦', id: 'star' },
  { name: 'SUN', symbol: '☼', id: 'sun' }
];

const $ = (id) => document.getElementById(id);
let unlockedLevel = 1;
let currentBooks = [];
let selectedIndex = null;
let moves = 0;
let seconds = 0;
let timerInterval = null;
let completedScore = 100;
let gameFinished = false;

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

function getScore() {
  // Start at 100. Extra swaps and elapsed time gently reduce the score.
  return Math.max(10, 100 - Math.max(0, moves - 2) * 5 - Math.floor(seconds / 15) * 2);
}

function updateStats() {
  $('moves').textContent = moves;
  $('timer').textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  $('score').textContent = getScore();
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

function startLevel(level) {
  if (level === 2) { startRiddleLevel(); return; }
  if (level === 3) { startSymbolLevel(); return; }
  if (level === 4) { startCurseLevel(); return; }
  if (level === 5) { startFinalLevel(); return; }
  if (level !== 1) { alert('This chamber is coming soon!'); return; }

  stopTimer();
  moves = 0;
  seconds = 0;
  selectedIndex = null;
  gameFinished = false;
  // Deliberately shuffled starting order; solve it with two swaps.
  currentBooks = [bookTypes[2], bookTypes[0], bookTypes[1]];

  $('levelLabel').textContent = 'CHAMBER 01';
  $('feedback').textContent = 'Choose two books to swap their places.';
  $('feedback').className = 'feedback';
  $('checkButton').disabled = false;
  updateStats();
  renderBooks();
  showScreen('gameScreen');

  timerInterval = setInterval(() => {
    if (!gameFinished) {
      seconds += 1;
      updateStats();
    }
  }, 1000);
}

function renderBooks() {
  const shelf = $('bookSlots');
  shelf.innerHTML = '';

  currentBooks.forEach((book, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `book${selectedIndex === index ? ' selected' : ''}`;
    button.setAttribute('aria-label', `${book.name} book, position ${index + 1}`);
    button.setAttribute('aria-pressed', String(selectedIndex === index));
    button.innerHTML = `<span class="symbol" aria-hidden="true">${book.symbol}</span><span class="book-name">${book.name}</span><span class="book-position">${index + 1}</span>`;
    button.addEventListener('click', () => selectBook(index));
    shelf.appendChild(button);
  });
}

function selectBook(index) {
  if (gameFinished) return;

  if (selectedIndex === null) {
    selectedIndex = index;
    $('feedback').textContent = `${currentBooks[index].name} selected. Now choose another book.`;
  } else if (selectedIndex === index) {
    selectedIndex = null;
    $('feedback').textContent = 'Selection cleared. Choose a book to swap.';
  } else {
    const firstName = currentBooks[selectedIndex].name;
    const secondName = currentBooks[index].name;
    [currentBooks[selectedIndex], currentBooks[index]] = [currentBooks[index], currentBooks[selectedIndex]];
    selectedIndex = null;
    moves += 1;
    $('feedback').textContent = `${firstName} and ${secondName} swapped! Check your arrangement when ready.`;
  }

  $('feedback').className = 'feedback';
  updateStats();
  renderBooks();
}

function checkArrangement() {
  if (gameFinished) return;

  if (selectedIndex !== null) {
    $('feedback').textContent = 'Choose a second book or tap the selected book again to cancel.';
    $('feedback').className = 'feedback bad';
    return;
  }

  const correct = currentBooks.every((book, index) => book.id === bookTypes[index].id);
  if (correct) {
    gameFinished = true;
    stopTimer();
    completedScore = getScore();
    $('finalScore').textContent = completedScore;
    $('feedback').textContent = 'Perfect! The Moon, Star and Sun are in the correct order.';
    $('feedback').className = 'feedback good';
    $('checkButton').disabled = true;
    unlockedLevel = Math.max(unlockedLevel, 2);
    showScreen('winScreen');
  } else {
    $('feedback').textContent = 'Not quite! Read the clue again: Moon → Star → Sun.';
    $('feedback').className = 'feedback bad';
  }
}

function goToLevels() {
  stopTimer();
  renderLevels();
  showScreen('levelsScreen');
}

$('startButton').addEventListener('click', () => startLevel(1));
$('levelsButton').addEventListener('click', () => {
  renderLevels();
  showScreen('levelsScreen');
});
$('checkButton').addEventListener('click', checkArrangement);
$('restartButton').addEventListener('click', () => startLevel(1));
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


// Chamber 2 — The Enchanted Riddles
const riddles = [
  { title: 'The Silent Witness', question: 'I have a face and two hands, but no arms or legs. What am I?', answers: ['A clock', 'A mirror', 'A book'], correct: 'A clock', hint: 'You look at me to know the time.' },
  { title: 'The More I Dry', question: 'The more I dry, the wetter I become. What am I?', answers: ['A candle', 'A towel', 'The sun'], correct: 'A towel', hint: 'You often use me after a bath.' },
  { title: 'The Magical Echo', question: 'I speak without a mouth and hear without ears. I have no body, but I come alive with a sound. What am I?', answers: ['An echo', 'A shadow', 'The wind'], correct: 'An echo', hint: 'You may hear me call back in a canyon.' }
];
let riddleIndex = 0;
let riddleChoice = null;
let riddleMoves = 0;
let riddleSeconds = 0;
let riddleHintUsed = false;
let riddleTimerInterval = null;
let riddleScoreValue = 150;

function stopRiddleTimer() {
  if (riddleTimerInterval !== null) { clearInterval(riddleTimerInterval); riddleTimerInterval = null; }
}
function updateRiddleStats() {
  $('riddleProgress').textContent = `${riddleIndex + 1} / ${riddles.length}`;
  $('riddleTimer').textContent = `${String(Math.floor(riddleSeconds / 60)).padStart(2, '0')}:${String(riddleSeconds % 60).padStart(2, '0')}`;
  $('riddleScore').textContent = riddleScoreValue;
}
function startRiddleLevel() {
  stopTimer(); stopRiddleTimer();
  riddleIndex = 0; riddleChoice = null; riddleMoves = 0; riddleSeconds = 0; riddleHintUsed = false; riddleScoreValue = 150;
  renderRiddle(); showScreen('riddleScreen');
  riddleTimerInterval = setInterval(() => { riddleSeconds++; updateRiddleStats(); }, 1000);
}
function renderRiddle() {
  const r = riddles[riddleIndex];
  $('riddleTitle').textContent = r.title;
  $('riddleQuestion').textContent = r.question;
  $('riddleAnswers').innerHTML = '';
  riddleChoice = null;
  riddleHintUsed = false;
  $('hintText').textContent = '';
  $('hintButton').disabled = false;
  $('riddleFeedback').textContent = 'Choose the answer you think is correct.';
  $('riddleFeedback').className = 'feedback';
  $('submitRiddleButton').disabled = false;
  r.answers.forEach(answer => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'riddle-option'; b.textContent = answer;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      riddleChoice = answer;
      document.querySelectorAll('.riddle-option').forEach(el => { el.classList.toggle('chosen', el === b); el.setAttribute('aria-pressed', String(el === b)); });
    });
    $('riddleAnswers').appendChild(b);
  });
  updateRiddleStats();
}
function revealRiddleHint() {
  if (riddleHintUsed) return;
  riddleHintUsed = true; riddleScoreValue = Math.max(30, riddleScoreValue - 10);
  $('hintText').textContent = `Hint: ${riddles[riddleIndex].hint}`;
  $('hintButton').disabled = true; updateRiddleStats();
}
function submitRiddleAnswer() {
  if (!riddleChoice) {
    $('riddleFeedback').textContent = 'Choose an answer first.';
    $('riddleFeedback').className = 'feedback bad'; return;
  }
  riddleMoves++;
  if (riddleChoice !== riddles[riddleIndex].correct) {
    riddleScoreValue = Math.max(30, riddleScoreValue - 15);
    $('riddleFeedback').textContent = 'Not quite. Try another answer!';
    $('riddleFeedback').className = 'feedback bad';
    updateRiddleStats(); return;
  }
  $('riddleFeedback').textContent = 'Correct! The enchanted page glows. ✨';
  $('riddleFeedback').className = 'feedback good';
  $('submitRiddleButton').disabled = true;
  if (riddleIndex < riddles.length - 1) {
    setTimeout(() => { riddleIndex++; renderRiddle(); }, 700);
  } else {
    stopRiddleTimer();
    riddleScoreValue = Math.max(30, riddleScoreValue - Math.floor(riddleSeconds / 20) * 2);
    $('finalScore').textContent = riddleScoreValue;
    $('winScreen').querySelector('.eyebrow').textContent = 'CHAMBER 02 COMPLETE';
    $('winScreen').querySelector('h2').innerHTML = 'Riddle <em>Master!</em>';
    $('winScreen').querySelector('.intro').textContent = 'All three enchanted riddles are solved. The next chamber is now unlocked!';
    $('nextButton').textContent = 'Return to Chambers →';
    unlockedLevel = Math.max(unlockedLevel, 3);
    showScreen('winScreen');
  }
  updateRiddleStats();
}
$('hintButton').addEventListener('click', revealRiddleHint);
$('submitRiddleButton').addEventListener('click', submitRiddleAnswer);
$('restartRiddleButton').addEventListener('click', startRiddleLevel);
