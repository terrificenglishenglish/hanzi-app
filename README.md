# 汉字 · Китайский с Настей

Личный тренажёр китайских слов из уроков Насти. Работает в Telegram и как
самостоятельное устанавливаемое приложение на iPhone, Android и компьютере.

- `index.html` — само приложение (карточки, уроки, тексты, грамматика, игры и актуальные слова)
- `focus.js` и `current.js` — слова для дополнительной отработки, карточки и упражнения
- `grammar.js` — грамматические темы, примеры и упражнения
- `data/words.js` — уроки и слова, `data/texts.js` — тексты, `data/chars.js` — значения иероглифов, `data/strokes.js` — черты
- `audio/a0..af.json` — озвучка (mp3 в base64, 1267 записей), список ключей в `index.html` (AK)
- `manifest.webmanifest`, `pwa.js`, `sw.js` — установка, личный PIN и офлайн-режим
- `icons/` — иконки приложения
- `.github/workflows/remind.yml` — ежедневное напоминание в Telegram

В Telegram прогресс синхронизируется через CloudStorage. В самостоятельном приложении
он хранится на устройстве. После установки пользователь может задать четырёхзначный PIN.

Черты: [Hanzi Writer](https://hanziwriter.org), данные [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) (Arphic Public License).
