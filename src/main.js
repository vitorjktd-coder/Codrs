import { Game } from './game.js';
import { UI } from './ui.js';
import { AudioEngine } from './audio.js';
import { Input } from './input.js';
import { preloadCharacterVisuals, preloadCharacterVisual } from './character_visuals.js';

const ui = new UI();
const audio = new AudioEngine();
const input = new Input();
const game = new Game(document.getElementById('scene'), ui, audio, input);
window.__game = game;

// Warm the licensed fighter models while the title is already interactive.
preloadCharacterVisuals();

input.anyGesture = () => audio.ensure();

const startBtn = document.getElementById('startBtn');
const resumeBtn = document.getElementById('resumeBtn');
const retryBtn = document.getElementById('retryBtn');
const againBtn = document.getElementById('againBtn');
const quitBtn = document.getElementById('quitBtn');
const deadQuitBtn = document.getElementById('deadQuitBtn');
const winQuitBtn = document.getElementById('winQuitBtn');
const pauseBtn = document.getElementById('pauseBtn');
const muteBtn = document.getElementById('muteBtn');

function startGame() {
  audio.ensure();
  audio.ui();
  game.startRun(game.selected);
  // The enforcer only appears in the final wave, so fetch it during wave one.
  setTimeout(() => preloadCharacterVisual('enforcer'), 2500);
}

startBtn?.addEventListener('click', startGame);
resumeBtn?.addEventListener('click', () => game.togglePause());
retryBtn?.addEventListener('click', () => { audio.ensure(); audio.ui(); game.retry(); });
againBtn?.addEventListener('click', () => { audio.ensure(); audio.ui(); game.retry(); });
quitBtn?.addEventListener('click', () => { audio.ui(); game.quitToTitle(); });
deadQuitBtn?.addEventListener('click', () => { audio.ui(); game.quitToTitle(); });
winQuitBtn?.addEventListener('click', () => { audio.ui(); game.quitToTitle(); });
pauseBtn?.addEventListener('click', () => game.togglePause());
muteBtn?.addEventListener('click', () => game.toggleMute());

for (const card of document.querySelectorAll('.char-card')) {
  const key = card.dataset.char;
  const select = () => { if (game.state === 'title') game.selectFighter(key); };
  card.addEventListener('click', select);
  card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); } });
}

window.addEventListener('keydown', (e) => {
  if (game.state !== 'title') return;
  if (e.key === 'Enter') startGame();
  else if (e.key === '1') game.selectFighter('wingchun');
  else if (e.key === '2') game.selectFighter('karate');
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && game.state === 'playing') game.togglePause();
});

ui.loadingDone();
ui.setMuted(audio.muted);
ui.showFps(new URLSearchParams(location.search).has('debug'));

// optional auto-start for capture / demos
const params = new URLSearchParams(location.search);
const charParam = params.get('char');
if (charParam === 'karate' || charParam === 'kenta') game.selectFighter('karate');
if (charParam === 'wingchun' || charParam === 'lin') game.selectFighter('wingchun');
if (params.has('autostart')) {
  setTimeout(startGame, 600);
}
