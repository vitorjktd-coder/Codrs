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

### Mobile performance

The game profiles the device at boot and picks a starting budget instead of
waiting for the first jank. It also keeps sampling frame time and steps down one
tier when needed. Add `?quality=high` to force full quality or `?quality=low` to
force the performance mode.

| Budget | Pixel ratio | Post FX | Shadows | Snow | Forest |
| --- | --- | --- | --- | --- | --- |
| High | up to 1.5× | full resolution | 1024², every frame | 3200 | 620 trees |
| Balanced (phones) | 1.0× | 0.85× resolution | 512², every other frame | 1800 | 560 trees |
| Low | 0.85× | off | off | 900 | 500 trees |

Other mobile-first changes:

- Dynamic light count is reduced per tier; only headlights, tail glow and the
  moon remain on weak devices.
- The car body is merged by material, cutting its draw calls by roughly 60. In
  the test scene that took the high tier from 275 to 138 scene draw calls.
- Static forest, rocks, posts and reflectors use instanced meshes.
- Only the active portion of the snow buffer is simulated and uploaded.
- Road-distance lookups use a spatial grid instead of scanning all road samples.
- HUD DOM writes are cached, audio automations run at 12 Hz, and hot update
  paths reuse vectors instead of allocating each frame.

The layout follows guidance from the [MDN WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices),
[web.dev rendering performance](https://web.dev/articles/rendering-performance) and
[web.dev JavaScript execution](https://web.dev/articles/optimize-javascript-execution)
articles.

### Notes

- Screenshots of the current build are in [`screenshots/`](./screenshots).

