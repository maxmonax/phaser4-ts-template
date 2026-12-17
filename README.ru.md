![MonaxGames · Phaser 4 · TypeScript + Vite](docs/images/cover.svg)

<p align="center">
  <a href="package.json"><img alt="Phaser 4.2.1" src="https://img.shields.io/badge/Phaser-4.2.1-b23d69?labelColor=252943"></a>
  <a href="tsconfig.json"><img alt="TypeScript 6.0" src="https://img.shields.io/badge/TypeScript-6.0-3178c6?labelColor=252943"></a>
  <a href="vite.config.ts"><img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-7651d3?labelColor=252943"></a>
  <a href="https://github.com/maxmonax/phaser4-ts-template/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/maxmonax/phaser4-ts-template/actions/workflows/ci.yml/badge.svg?branch=main"></a>
  <a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/License-MIT-147c66?labelColor=252943"></a>
</p>

<p align="center">
  <a href="README.md">English</a> · <strong>Русский</strong> &nbsp; / &nbsp;
  <a href="#быстрый-старт">Быстрый&nbsp;старт</a> ·
  <a href="#площадки">Площадки</a> ·
  <a href="docs/GUIDE.md">Руководство</a>
</p>

<p align="center">
  <strong>Шаблон Phaser 4 для веба, Яндекс Игр, CrazyGames и Poki.</strong>
  <br>
  Сколько шаров вы успеете лопнуть за 20 секунд?
</p>

<p align="center">
  <a href="https://maxmonax.github.io/phaser4-ts-template/"><img src="docs/images/play-ru.svg" width="207" alt="Запустить демо"></a>
</p>

<p align="center">
  <img src="docs/images/ru-menu.jpg" width="32%" alt="Главное меню с выбором языка и настройками">
  <a href="https://maxmonax.github.io/phaser4-ts-template/"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/images/game.jpg"><img src="docs/images/gameplay.webp" width="32%" alt="Запустить демо. За каждый лопнувший шар игрок получает одно очко."></picture></a>
  <img src="docs/images/ru-result.jpg" width="32%" alt="Новый рекорд и предложение получить ещё десять секунд за рекламу в версии для площадки">
</p>

<details>
<summary>Игровое поле и настройки · Открыть скриншоты</summary>

<p align="center">
  <img src="docs/images/game.jpg" width="48%" alt="Игровое поле с таймером и счётом">
  <img src="docs/images/ru-settings.jpg" width="48%" alt="Настройки звука, музыки и языка">
</p>

Веб-демо запоминает рекорд в этом браузере и работает без рекламы. Скриншот результатов выше сделан в сборке для Яндекс Игр с тестовым SDK. В этой версии за просмотр ролика можно продлить раунд на десять секунд.

</details>

## Быстрый старт

Установите [Node.js](https://nodejs.org/) **22.12 или новее**. Для новой игры создайте свежую копию шаблона.

```sh
git clone https://github.com/maxmonax/phaser4-ts-template.git my-game
cd my-game
npm ci
npm run dev
```

Откройте [localhost:9100](http://localhost:9100). Можно сразу [начать раунд](http://localhost:9100/?scene=GameScene)
или [проверить события SDK, паузы и сохранения](http://localhost:9100/#debug).

Когда будете готовы начать свою игру, остановите сервер и один раз выполните команду.

```sh
npm run init -- my-game "Моя игра"
```

Команда задаст имя пакета, ключ сохранений и название игры на всех 11 языках. Оба описания
шаблона сохранятся в `TEMPLATE.md` и `TEMPLATE.ru.md`. Чтобы [заменить демо](docs/GUIDE.md#replacing-the-demo),
начните с [GameScene.ts](src/scenes/GameScene.ts).

## Что есть в шаблоне

- **[SDK площадок](docs/GUIDE.md#platforms)** — все версии игры используют одни и те же сцены. Vite включает в сборку адаптер выбранной площадки.
- **[Реклама и паузы](docs/GUIDE.md#ads)** — локально можно проверить просмотр, пропуск, ошибку, задержку и отсутствие рекламы. Игра продолжится, когда будут сняты все паузы.
- **[Сохранения](docs/GUIDE.md#saves)** — адаптер Яндекс Игр хранит копию для каждого игрока и защищает облачный прогресс при ошибке чтения.
- **[Интерфейс](docs/GUIDE.md#ui)** — готовые кнопки, настройки и всплывающие окна. [Адаптивная вёрстка](docs/GUIDE.md#screen-and-layout) учитывает вырезы и поворот экрана.
- **[11 языков](docs/GUIDE.md#localization)** — проверка ключей перевода в TypeScript, формы множественного числа и меню, которое запоминает выбор игрока.

## Площадки

| Площадка | Команда | Что входит в сборку |
| --- | --- | --- |
| [<img src="docs/images/web.svg" width="19" align="center" alt="">&nbsp;**Веб**](docs/GUIDE.md#web-crazygames-and-poki) | `npm run build` | Локальные сохранения и [демо на GitHub Pages](docs/GUIDE.md#github-pages) |
| [<img src="docs/images/yandex.svg" width="19" align="center" alt="">&nbsp;**Яндекс&nbsp;Игры**](docs/GUIDE.md#yandex-games) | `npm run build:yandex` | Облачные сохранения, игровые события, реклама и таблица лидеров по желанию |
| [<img src="docs/images/crazygames.svg" width="19" align="center" alt="">&nbsp;**CrazyGames**](docs/GUIDE.md#web-crazygames-and-poki) | `npm run build:crazygames` | Хранилище SDK, реклама между раундами и видео за награду |
| [<img src="docs/images/poki.svg" width="19" align="center" alt="">&nbsp;**Poki**](docs/GUIDE.md#web-crazygames-and-poki) | `npm run build:poki` | События уровней, рекламные паузы и видео за награду |

Каждая сборка попадает в `dist/<площадка>/`. После сборки для Яндекс Игр выполните
`npm run zip -- yandex` для проверки файлов и создания архива. Затем пройдите
[чек-лист проверки черновика](docs/YANDEX_RELEASE_CHECKLIST.md).

[Все команды](docs/GUIDE.md#scripts) · [Устройство проекта](docs/GUIDE.md#project-structure) · [Тесты](docs/GUIDE.md#build-and-browser-checks) · [Планы](docs/ROADMAP.md)

---

**MonaxGames** &nbsp; · &nbsp; [Phaser 3](https://github.com/maxmonax/phaser3-ts-template/blob/main/README.ru.md) · **Phaser 4** · [Яндекс Игры](https://github.com/maxmonax/yagames-phaser-template) &nbsp; · &nbsp; [MIT](LICENSE)
