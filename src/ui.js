import { formatScore } from './lib.js'

export class UI {
  constructor(callbacks = {}) {
    this.cb = callbacks
    this.selected = 'lin'
    this.menuOpen = true
    this.bannerTimer = null
    this.toastTimer = null
    this.hintTimer = null
    this.lastCombo = 0
    this.lastHp = 100

    this.el = {
      menu: document.getElementById('menu'),
      hud: document.getElementById('hud'),
      pause: document.getElementById('pause'),
      gameover: document.getElementById('gameover'),
      victory: document.getElementById('victory'),
      loading: document.getElementById('loading'),
      style: document.getElementById('hud-style'),
      name: document.getElementById('hud-name'),
      hpFill: document.getElementById('hp-fill'),
      hpChip: document.getElementById('hp-chip'),
      flowFill: document.getElementById('flow-fill'),
      flowReady: document.getElementById('flow-ready'),
      waveNum: document.getElementById('wave-num'),
      hostiles: document.getElementById('hostile-num'),
      score: document.getElementById('score'),
      rank: document.getElementById('rank-badge').querySelector('b'),
      combo: document.getElementById('combo'),
      comboNum: document.getElementById('combo-num'),
      comboMeter: document.getElementById('combo-meter'),
      comboTag: document.getElementById('combo-tag'),
      prompt: document.getElementById('execute-prompt'),
      banner: document.getElementById('wave-banner'),
      bannerKicker: document.getElementById('banner-kicker'),
      bannerTitle: document.getElementById('banner-title'),
      bannerSub: document.getElementById('banner-sub'),
      toast: document.getElementById('toast'),
      hints: document.getElementById('desktop-hints'),
      touchExec: document.querySelector('.tbtn-exec'),
      muteBtn: document.getElementById('mute-btn'),
      qualityBtn: document.getElementById('quality-btn'),
      deathStats: document.getElementById('death-stats'),
      victoryStats: document.getElementById('victory-stats'),
      finalRank: document.getElementById('final-rank'),
    }

    this._bind()
  }

  _bind() {
    document.querySelectorAll('.fighter-card').forEach((card) => {
      card.addEventListener('click', () => {
        this.select(card.dataset.char)
        this.cb.onSelect?.(card.dataset.char)
      })
    })
    document.getElementById('start-btn').addEventListener('click', () => {
      if (!this.menuOpen) return
      this.cb.onStart?.(this.selected)
    })
    document.getElementById('resume-btn').addEventListener('click', () => this.cb.onResume?.())
    document.getElementById('restart-btn').addEventListener('click', () => this.cb.onRestart?.())
    document.getElementById('quit-btn').addEventListener('click', () => this.cb.onQuit?.())
    document.getElementById('retry-btn').addEventListener('click', () => this.cb.onRestart?.())
    document.getElementById('again-btn').addEventListener('click', () => this.cb.onRestart?.())
    document.getElementById('death-title-btn').addEventListener('click', () => this.cb.onQuit?.())
    document.getElementById('victory-title-btn').addEventListener('click', () => this.cb.onQuit?.())
    this.el.muteBtn.addEventListener('click', () => {
      const muted = this.cb.onMute?.()
      this.el.muteBtn.textContent = `SOUND: ${muted ? 'OFF' : 'ON'}`
    })
    this.el.qualityBtn.addEventListener('click', () => {
      const q = this.cb.onQuality?.()
      if (q) this.el.qualityBtn.textContent = `QUALITY: ${q.toUpperCase()}`
    })
  }

  setLoadingDone() {
    this.el.loading.classList.add('done')
    setTimeout(() => this.el.loading.classList.add('hidden'), 900)
  }

  select(char) {
    this.selected = char
    document.querySelectorAll('.fighter-card').forEach((c) => {
      const on = c.dataset.char === char
      c.classList.toggle('selected', on)
      c.setAttribute('aria-pressed', on ? 'true' : 'false')
    })
    document.documentElement.style.setProperty('--accent', char === 'kenji' ? 'var(--red)' : 'var(--cyan)')
  }

  beginGame() {
    this.menuOpen = false
    this.el.menu.classList.add('leaving')
    setTimeout(() => {
      this.el.menu.classList.add('hidden')
      this.el.menu.classList.remove('leaving')
    }, 720)
    this.el.hud.classList.remove('hidden')
    if (this.hintTimer) clearTimeout(this.hintTimer)
    this.el.hints.classList.remove('fade')
    this.hintTimer = setTimeout(() => this.el.hints.classList.add('fade'), 9000)
  }

  showMenu() {
    this.menuOpen = true
    this.el.menu.classList.remove('hidden', 'leaving')
    this.el.hud.classList.add('hidden')
    this.hideModals()
    this.el.hints.classList.remove('fade')
    this.showExecute(false)
  }

  showHUD(show) {
    this.el.hud.classList.toggle('hidden', !show)
  }

  hideModals() {
    this.el.pause.classList.add('hidden')
    this.el.gameover.classList.add('hidden')
    this.el.victory.classList.add('hidden')
  }

  showPause(show) {
    this.el.pause.classList.toggle('hidden', !show)
  }

  setFighter(char) {
    const lin = char === 'lin'
    this.el.style.textContent = lin ? 'WING CHUN' : 'KARATE'
    this.el.name.textContent = lin ? 'LIN WEI' : 'KENJI SATO'
    document.documentElement.style.setProperty('--accent', lin ? 'var(--cyan)' : 'var(--red)')
  }

  setHealth(hp, max) {
    const pct = Math.max(0, Math.min(100, (hp / max) * 100))
    this.el.hpFill.style.width = `${pct}%`
    // chip lags behind
    this.el.hpChip.style.width = `${pct}%`
    if (pct < 30) this.el.hpFill.style.background = 'linear-gradient(90deg,#ff4d3d,#ff8a7a)'
    else this.el.hpFill.style.background = 'linear-gradient(90deg,#e7e2d4,#fff)'
  }

  setFlow(v) {
    const pct = Math.max(0, Math.min(100, v))
    this.el.flowFill.style.width = `${pct}%`
    const ready = pct >= 100
    this.el.flowReady.classList.toggle('on', ready)
    this.el.touchExec?.classList.toggle('ready', ready)
    document.querySelector('.tbtn-flow')?.classList.toggle('ready', ready)
  }

  setWave(wave, total, hostiles) {
    this.el.waveNum.textContent = String(wave).padStart(2, '0')
    this.el.hostiles.textContent = String(hostiles).padStart(2, '0')
    this.el.hostiles.classList.toggle('hot', hostiles > 0)
    const totalEl = document.querySelector('.wave-total')
    if (totalEl) totalEl.textContent = `/ ${String(total).padStart(2, '0')}`
  }

  setScore(n) {
    this.el.score.textContent = formatScore(n)
  }

  setRank(r) {
    this.el.rank.textContent = r
  }

  setCombo(n, meter = 0, tag = 'FLOW') {
    if (n <= 1) {
      this.el.combo.classList.add('hidden')
      this.lastCombo = 0
      return
    }
    this.el.combo.classList.remove('hidden')
    if (n !== this.lastCombo) {
      this.el.comboNum.textContent = String(n)
      this.el.combo.classList.remove('pop')
      void this.el.combo.offsetWidth
      this.el.combo.classList.add('pop')
      this.lastCombo = n
    }
    this.el.comboMeter.style.transform = `scaleX(${Math.max(0.05, meter)})`
    this.el.comboTag.textContent = tag
  }

  showExecute(show) {
    this.el.prompt.classList.toggle('hidden', !show)
    this.el.touchExec?.classList.toggle('show', show)
  }

  banner(kicker, title, sub, duration = 2400) {
    if (this.bannerTimer) clearTimeout(this.bannerTimer)
    this.el.bannerKicker.textContent = kicker
    this.el.bannerTitle.textContent = title
    this.el.bannerSub.textContent = sub
    this.el.banner.classList.remove('hidden', 'out')
    void this.el.banner.offsetWidth
    this.el.banner.style.animation = 'none'
    void this.el.banner.offsetWidth
    this.el.banner.style.animation = ''
    this.bannerTimer = setTimeout(() => {
      this.el.banner.classList.add('out')
      this.bannerTimer = setTimeout(() => {
        this.el.banner.classList.add('hidden')
        this.el.banner.classList.remove('out')
      }, 450)
    }, duration)
  }

  hideBanner() {
    if (this.bannerTimer) clearTimeout(this.bannerTimer)
    this.el.banner.classList.add('hidden')
  }

  toast(text, duration = 1600) {
    if (this.toastTimer) clearTimeout(this.toastTimer)
    this.el.toast.textContent = text
    this.el.toast.classList.remove('hidden', 'out')
    void this.el.toast.offsetWidth
    this.toastTimer = setTimeout(() => {
      this.el.toast.classList.add('out')
      this.toastTimer = setTimeout(() => {
        this.el.toast.classList.add('hidden')
        this.el.toast.classList.remove('out')
      }, 420)
    }, duration)
  }

  showGameOver(stats) {
    this.el.deathStats.innerHTML = this._statsHTML(stats)
    this.el.gameover.classList.remove('hidden')
  }

  showVictory(stats, rank) {
    this.el.victoryStats.innerHTML = this._statsHTML(stats)
    this.el.finalRank.textContent = rank
    this.el.victory.classList.remove('hidden')
  }

  _statsHTML(s) {
    return `
      <div><span>WAVES CLEARED</span><b>${s.waves}</b></div>
      <div><span>HOSTILES DOWN</span><b>${s.kills}</b></div>
      <div><span>BEST COMBO</span><b>${s.maxCombo}</b></div>
      <div><span>EXECUTIONS</span><b>${s.executions}</b></div>
      <div><span>SCORE</span><b>${formatScore(s.score)}</b></div>
      <div><span>TIME</span><b>${s.time}</b></div>
    `
  }

  setQuality(q) {
    this.el.qualityBtn.textContent = `QUALITY: ${q.toUpperCase()}`
  }

  setMuted(m) {
    this.el.muteBtn.textContent = `SOUND: ${m ? 'OFF' : 'ON'}`
  }
}
