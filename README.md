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

## HOLLOW PINES — a winter horror

December 1994. The highway is gone. There is only snow, pines, a radio that knows
your name, and three red signal shards hidden in the trees. Recover all three,
then drive into the rift at the centre of the ring before the thing in the woods
reaches your car.

A procedural Three.js driving horror game. No external assets, models, or audio
files are downloaded at runtime.

### Run

```bash
python3 -m http.server 3002
```

Open <http://localhost:3002/> in a WebGL-capable browser. Desktop is the primary
experience; on-screen driving controls appear on phones and other touch devices.

### Controls

| Input | Action |
| --- | --- |
| `W` / `S` or arrows | Throttle / brake and reverse |
| `A` / `D` or arrows | Steer |
| `Space` | Handbrake drift |
| `F` | Toggle headlights |
| `C` | Chase / hood camera |
| `Esc` | Pause |
| `M` | Mute |
| `R` | Restart (from pause or end screen) |

Touch devices get steer-left, steer-right, brake, and throttle buttons. Headphones
are recommended.

### Notes

- The renderer automatically reduces post-processing, then shadows and cinematic
  effects, if the frame rate stays low. Add `?quality=high` to force full quality
  or `?quality=low` to force the performance mode.
- Screenshots of the current build are in [`screenshots/`](./screenshots).

