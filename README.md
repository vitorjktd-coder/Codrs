# Codrs

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Remixed using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/vitorjktd-coder/Codrs)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/vitorjktd-coder/Codrs)

- 🎮 [Open the project](https://go.ondev.store/vitorjktd-coder/Codrs).
- ✨ [Remix this project](https://go.ondev.store/vitorjktd-coder/Codrs?remix=1).
- 💻 [Explore the source](https://github.com/vitorjktd-coder/Codrs).
- 🛠️ [Check build runs](https://github.com/vitorjktd-coder/Codrs/actions).
- 🐛 [Report an issue](https://github.com/vitorjktd-coder/Codrs/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/vitorjktd-coder).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
- 🧬 [Explore the remix source](https://github.com/vitorjktd-coder/Codrs).
<!-- omgithub:readme:end -->

## RED CORRIDOR

A short 3D hand-to-hand survival game set in a rain-slicked Kowloon
corridor. Pick **LIN** (Wing Chun) or **YURI BOYKA** (MMA), fight through
three waves of armed enemies, and put down **THE BUTCHER**.

### Run it

```bash
npm install
npm run dev      # http://localhost:3002
npm run build    # static build in dist/
npm run preview  # serve the built game
```

### Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | `WASD` / arrows | left stick |
| Strike | `J` / `Z` | 拳 |
| Heavy | `K` / `X` | 踢 |
| Guard (hold) | `Space` | 格 |
| Dodge | `Shift` / `L` | 闪 |
| Fury (at 100) | `F` / `C` | 怒 |
| Pause | `Esc` / `P` | pause button |
| Mute | `M` | mute button |

Perfect guards and last-moment dodges open counter windows. Fury is earned
by landing hits and parries. Strike repeatedly, or simply hold the strike
button, to chain the three-hit light combo; the third hit is a finisher.

### Assets

The fighters and enemies use downloaded, rigged models under **CC BY**.
Attribution metadata ships beside every GLB in `public/models`, and the full
credits are in [`public/models/CREDITS.md`](public/models/CREDITS.md). The
procedural rig remains the fallback if a model cannot load.
