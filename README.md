![MonaxGames · Phaser 4 · TypeScript + Vite](docs/images/cover.svg)

<p align="center">
  <a href="package.json"><img alt="Phaser 4.2.1" src="https://img.shields.io/badge/Phaser-4.2.1-b23d69?labelColor=252943"></a>
  <a href="tsconfig.json"><img alt="TypeScript 6.0" src="https://img.shields.io/badge/TypeScript-6.0-3178c6?labelColor=252943"></a>
  <a href="vite.config.ts"><img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-7651d3?labelColor=252943"></a>
  <a href="https://github.com/maxmonax/phaser4-ts-template/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/maxmonax/phaser4-ts-template/actions/workflows/ci.yml/badge.svg?branch=main"></a>
  <a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/License-MIT-147c66?labelColor=252943"></a>
</p>

<p align="center">
  <strong>English</strong> · <a href="README.ru.md">Русский</a> &nbsp; / &nbsp;
  <a href="#quick-start">Quick&nbsp;start</a> ·
  <a href="#platforms">Platforms</a> ·
  <a href="docs/GUIDE.md">Developer&nbsp;guide</a>
</p>

<p align="center">
  <strong>Phaser 4 starter for the web, Yandex Games, CrazyGames and Poki.</strong>
  <br>
  How many orbs can you pop in 20 seconds?
</p>

<p align="center">
  <a href="https://maxmonax.github.io/phaser4-ts-template/"><img src="docs/images/play-en.svg" width="207" alt="Play Live Demo"></a>
</p>

<p align="center">
  <img src="docs/images/en-menu.jpg" width="32%" alt="Main menu with language and settings controls">
  <a href="https://maxmonax.github.io/phaser4-ts-template/"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/images/game.jpg"><img src="docs/images/gameplay.webp" width="32%" alt="Play the demo. Pop orbs before the timer runs out and watch the score climb."></picture></a>
  <img src="docs/images/en-result.jpg" width="32%" alt="New record and a rewarded offer for ten extra seconds in the portal build">
</p>

<details>
<summary>Gameplay and settings · View screenshots</summary>

<p align="center">
  <img src="docs/images/game.jpg" width="48%" alt="The timer and score above the play field">
  <img src="docs/images/en-settings.jpg" width="48%" alt="Sound effects, music and language controls">
</p>

The live web demo saves your best score in this browser and runs without ads. The results screen above shows the Yandex build with a test SDK. A rewarded video can add ten seconds to a round.

</details>

## Quick start

Install [Node.js](https://nodejs.org/) **22.12 or newer**. For a new game, start with a fresh copy.

```sh
git clone https://github.com/maxmonax/phaser4-ts-template.git my-game
cd my-game
npm ci
npm run dev
```

Open [localhost:9100](http://localhost:9100). Try [a round without the menu](http://localhost:9100/?scene=GameScene)
or [inspect SDK events, pauses and saves](http://localhost:9100/#debug).

When you're ready to make it yours, stop the server and run this once.

```sh
npm run init -- my-game "My Game"
```

This sets the package name, save key and title in all 11 languages. It keeps both template
guides as `TEMPLATE.md` and `TEMPLATE.ru.md`. [Replace the demo](docs/GUIDE.md#replacing-the-demo)
starting with [GameScene.ts](src/scenes/GameScene.ts).

## What's included

- **[Portal SDKs](docs/GUIDE.md#platforms)** — keep one set of scenes. Vite bundles the adapter for the selected platform.
- **[Ads and pauses](docs/GUIDE.md#ads)** — try a completed video, a skip, an error, a late start or no ad inventory locally. The game waits for overlapping pauses to clear before resuming.
- **[Saves](docs/GUIDE.md#saves)** — the Yandex adapter keeps a copy per player and protects cloud progress after a failed read.
- **[UI](docs/GUIDE.md#ui)** — reuse buttons, settings and popups. [Responsive layouts](docs/GUIDE.md#screen-and-layout) account for screen cutouts and rotation.
- **[11 languages](docs/GUIDE.md#localization)** — typed translations, plural forms and a language picker that remembers the player's choice.

## Platforms

| Build for | Run | Included in the build |
| --- | --- | --- |
| [<img src="docs/images/web.svg" width="19" align="center" alt="">&nbsp;**Web**](docs/GUIDE.md#web-crazygames-and-poki) | `npm run build` | Local saves and a [GitHub Pages demo](docs/GUIDE.md#github-pages) |
| [<img src="docs/images/yandex.svg" width="19" align="center" alt="">&nbsp;**Yandex&nbsp;Games**](docs/GUIDE.md#yandex-games) | `npm run build:yandex` | Cloud saves, gameplay events, ads and an optional leaderboard |
| [<img src="docs/images/crazygames.svg" width="19" align="center" alt="">&nbsp;**CrazyGames**](docs/GUIDE.md#web-crazygames-and-poki) | `npm run build:crazygames` | SDK storage, midgame and rewarded ads |
| [<img src="docs/images/poki.svg" width="19" align="center" alt="">&nbsp;**Poki**](docs/GUIDE.md#web-crazygames-and-poki) | `npm run build:poki` | Level events, commercial breaks and rewarded ads |

Each build goes to `dist/<platform>/`. After building for Yandex Games, run
`npm run zip -- yandex` to validate and package the upload. Then follow the
[draft checklist](docs/YANDEX_RELEASE_CHECKLIST.md).

[All commands](docs/GUIDE.md#scripts) · [Project structure](docs/GUIDE.md#project-structure) · [Tests](docs/GUIDE.md#build-and-browser-checks) · [Roadmap](docs/ROADMAP.md)

---

**MonaxGames** &nbsp; · &nbsp; [Phaser 3](https://github.com/maxmonax/phaser3-ts-template) · **Phaser 4** · [Yandex Games](https://github.com/maxmonax/yagames-phaser-template) &nbsp; · &nbsp; [MIT](LICENSE)
