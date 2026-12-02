/* ============================================================
   UI controller: HUD, cinematic banners, combo feedback,
   screen flashes and mobile control visibility.
   ============================================================ */
const $ = (id) => document.getElementById(id);

export class UI {
  constructor() {
    this.el = {
      title: $('title'), hud: $('hud'), touch: $('touch'), pause: $('pause'),
      gameover: $('gameover'), victory: $('victory'), loading: $('loading'),
      hudName: $('hudName'), hudStyle: $('hudStyle'), hudInitial: $('hudInitial'),
      hpFill: $('hpFill'), hpGhost: $('hpGhost'), hpText: $('hpText'), hpBar: document.querySelector('.bar.hp'),
      focusFill: $('focusFill'), focusBar: document.querySelector('.bar.focus'),
      waveNow: $('waveNow'), enemyLeft: $('enemyLeft'), score: $('score'), styleRank: $('styleRank'),
      comboWrap: $('comboWrap'), comboNum: $('comboNum'), comboFill: $('comboFill'),
      chainWrap: $('chainWrap'), chainLabel: $('chainLabel'), chainPips: [...document.querySelectorAll('#chainWrap .chain-track i')],
      waveBanner: $('waveBanner'), wbSmall: $('wbSmall'), wbBig: $('wbBig'), wbSub: $('wbSub'),
      hint: $('hint'), targetTag: $('targetTag'), pauseBtn: $('pauseBtn'), muteBtn: $('muteBtn'),
      flash: $('flash'), speedlines: $('speedlines'), slashfx: $('slashfx'), dmgvig: $('dmgvig'),
      pauseWave: $('pauseWave'), pauseScore: $('pauseScore'), pauseCombo: $('pauseCombo'),
      deadWave: $('deadWave'), deadScore: $('deadScore'), deadCombo: $('deadCombo'),
      winScore: $('winScore'), winCombo: $('winCombo'), winRank: $('winRank'),
      furyBtn: document.querySelector('.act-fury'),
      fps: $('fps'),
    };
    this.cards = [...document.querySelectorAll('.char-card')];
    this.hintTimer = 0;
    this.comboPopTimer = 0;

    const toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
    this.toastEl = toast;

    const slow = document.createElement('div');
    slow.className = 'slowmo';
    document.body.appendChild(slow);
    this.slowEl = slow;
  }

  selectCard(key) {
    for (const c of this.cards) c.classList.toggle('selected', c.dataset.char === key);
  }

  setFighter(preset, key) {
    this.el.hudName.textContent = preset.name;
    this.el.hudStyle.textContent = preset.style;
    this.el.hudInitial.textContent = preset.name[0];
  }

  showTitle() {
    this.el.title.classList.remove('hidden');
    this.el.hud.classList.add('hidden');
    this.el.touch.classList.add('hidden');
    this.el.pause.classList.add('hidden');
    this.el.gameover.classList.add('hidden');
    this.el.victory.classList.add('hidden');
    this.el.waveBanner.classList.remove('show');
    this.setSlow(false);
  }

  startHUD(showTouch) {
    this.el.title.classList.add('hidden');
    this.el.hud.classList.remove('hidden');
    if (showTouch) this.el.touch.classList.remove('hidden');
    else this.el.touch.classList.add('hidden');
    this.el.pause.classList.add('hidden');
    this.el.gameover.classList.add('hidden');
    this.el.victory.classList.add('hidden');
    this.el.comboWrap.classList.remove('show');
    this.hideChain();
    this.el.targetTag.classList.remove('show');
    this.el.hint.style.opacity = '1';
  }

  updateHUD(s) {
    const hpPct = Math.max(0, Math.min(1, s.hp / s.maxHp));
    this.el.hpFill.style.width = `${hpPct * 100}%`;
    this.el.hpGhost.style.width = `${hpPct * 100}%`;
    this.el.hpText.textContent = Math.max(0, Math.ceil(s.hp));
    this.el.hpBar.classList.toggle('low', hpPct < 0.3);
    const focusPct = Math.max(0, Math.min(1, s.focus / 100));
    this.el.focusFill.style.width = `${focusPct * 100}%`;
    const ready = focusPct >= 1;
    this.el.focusBar.classList.toggle('full', ready);
    this.el.furyBtn.classList.toggle('ready', ready);
    this.el.waveNow.textContent = s.wave;
    this.el.enemyLeft.textContent = s.enemiesLeft;
    this.el.score.textContent = s.score.toLocaleString('en-US');
    this.el.styleRank.textContent = s.rank || '—';
  }

  updateCombo(count, remain, max = 2.4) {
    if (count >= 2) {
      this.el.comboWrap.classList.add('show');
      this.el.comboNum.textContent = count;
      this.el.comboFill.style.width = `${Math.max(0, Math.min(1, remain / max)) * 100}%`;
      this.comboPopTimer -= 1;
    } else {
      this.el.comboWrap.classList.remove('show');
    }
  }

  popCombo() {
    const n = this.el.comboNum;
    n.style.animation = 'none';
    void n.offsetWidth;
    n.style.animation = 'comboPop .22s ease-out';
  }

  // Light-attack chain meter. step 0 hides it; otherwise the first `step`
  // pips light up and `label` names the move (or FINISHER on the last one).
  chain(step, total, label) {
    const wrap = this.el.chainWrap;
    if (!wrap) return;
    if (!step) {
      wrap.classList.remove('show', 'finisher');
      return;
    }
    wrap.classList.add('show');
    wrap.classList.toggle('finisher', label === 'FINISHER');
    this.el.chainPips.forEach((pip, i) => {
      pip.classList.toggle('on', i < step);
      pip.style.display = i < total ? '' : 'none';
    });
    this.el.chainLabel.textContent = label || 'CHAIN';
  }

  hideChain() {
    this.el.chainWrap?.classList.remove('show', 'finisher');
  }

  banner(small, big, sub) {
    this.el.wbSmall.textContent = small;
    this.el.wbBig.textContent = big;
    this.el.wbSub.textContent = sub;
    const b = this.el.waveBanner;
    b.classList.remove('show');
    void b.offsetWidth;
    b.classList.add('show');
  }

  showHint(html, ms = 10000) {
    this.el.hint.innerHTML = html;
    this.el.hint.style.opacity = '1';
    clearTimeout(this._hintT);
    if (ms > 0) {
      this._hintT = setTimeout(() => { this.el.hint.style.opacity = '0'; }, ms);
    }
  }

  hideHint() {
    this.el.hint.style.opacity = '0';
  }

  target(name) {
    if (name) {
      this.el.targetTag.querySelector('span').textContent = `TARGET · ${name}`;
      this.el.targetTag.classList.add('show');
    } else {
      this.el.targetTag.classList.remove('show');
    }
  }

  flash(strength = 1) {
    const f = this.el.flash;
    f.style.background = strength > 1.4
      ? 'radial-gradient(circle at 50% 45%, rgba(255,240,220,.95), rgba(255,70,40,.35) 45%, transparent 75%)'
      : 'radial-gradient(circle at 50% 45%, rgba(255,255,255,.9), rgba(255,220,180,.18) 45%, transparent 75%)';
    f.classList.remove('go');
    void f.offsetWidth;
    f.classList.add('go');
  }

  speedlines(red = false) {
    const s = this.el.speedlines;
    s.classList.toggle('red', red);
    s.classList.remove('go');
    void s.offsetWidth;
    s.classList.add('go');
  }

  slash() {
    const s = this.el.slashfx;
    s.classList.remove('go');
    void s.offsetWidth;
    s.classList.add('go');
  }

  damage() {
    const d = this.el.dmgvig;
    d.classList.add('hit');
    clearTimeout(this._dmgT);
    this._dmgT = setTimeout(() => d.classList.remove('hit'), 130);
  }

  setSlow(on) {
    this.slowEl.classList.toggle('on', on);
  }

  toast(text, sub = '') {
    const t = this.toastEl;
    t.innerHTML = `<b>${text}</b>${sub ? `<span>${sub}</span>` : ''}`;
    t.classList.remove('go');
    void t.offsetWidth;
    t.classList.add('go');
  }

  showPause(s) {
    this.el.pauseWave.textContent = `${s.wave} / ${s.waves}`;
    this.el.pauseScore.textContent = s.score.toLocaleString('en-US');
    this.el.pauseCombo.textContent = s.bestCombo;
    this.el.pause.classList.remove('hidden');
    this.el.targetTag.classList.remove('show');
    this.setSlow(false);
  }

  hidePause() { this.el.pause.classList.add('hidden'); }

  showGameOver(s) {
    this.el.deadWave.textContent = `${s.wave} / ${s.waves}`;
    this.el.deadScore.textContent = s.score.toLocaleString('en-US');
    this.el.deadCombo.textContent = s.bestCombo;
    this.el.gameover.classList.remove('hidden');
    this.el.comboWrap.classList.remove('show');
    this.el.waveBanner.classList.remove('show');
    this.el.targetTag.classList.remove('show');
    this.el.hint.style.opacity = '0';
  }

  showVictory(s) {
    this.el.winScore.textContent = s.score.toLocaleString('en-US');
    this.el.winCombo.textContent = s.bestCombo;
    this.el.winRank.textContent = s.rank;
    this.el.victory.classList.remove('hidden');
    this.el.comboWrap.classList.remove('show');
    this.el.waveBanner.classList.remove('show');
    this.el.targetTag.classList.remove('show');
    this.el.hint.style.opacity = '0';
  }

  hideModals() {
    this.el.pause.classList.add('hidden');
    this.el.gameover.classList.add('hidden');
    this.el.victory.classList.add('hidden');
  }

  setMuted(m) {
    this.el.muteBtn.classList.toggle('muted', m);
    this.el.muteBtn.textContent = m ? '✕' : '♪';
  }

  loadingDone() {
    this.el.loading.classList.add('done');
    setTimeout(() => this.el.loading.classList.add('hidden'), 700);
  }

  fps(v) {
    this.el.fps.textContent = v;
  }

  showFps(show) { this.el.fps.classList.toggle('hidden', !show); }
}
