# FINDINGS — client_gruzim-vse

Находки по проекту. Append-only. Переиспользуемое мигрирует в
`G:\Work-5corners\claude zone\personal-claude-knowledge\findings\frontend_findings.md`.

---

## #1 Floating label целиком на CSS: `:has(:not(:placeholder-shown))` требует `placeholder=' '`

> 2026-08-27 · `src/components/recall/` · ✅ Promoted → personal-kb frontend_findings #32

**Контекст.** Логика «лейбл уезжает наверх, когда поле в фокусе или заполнено» была на JS
(`recall.js` → `getFocusOnInput`). После добавления чекбокса согласия форма стала падать.

**Симптом (❌).**

```
recall.js:11 Uncaught TypeError: Cannot read properties of null (reading 'classList')
```

**Корень.** Обработчик вешался на **все** `input, textarea` внутри `.recall` и искал лейбл так:

```js
recall.querySelectorAll('input, textarea').forEach((el) => {
  el.addEventListener('focusin', () => {
    el.parentElement.querySelector('label').classList.add('recall__label--focused');
  });
});
```

Чекбокс лежит внутри `label.checkbox__label`. Его `parentElement` — сам лейбл, а
`querySelector('label')` **внутри** лейбла возвращает `null`.

Второй, тихий экземпляр той же ошибки: `input[type=file]`. Его `parentElement` —
`.validator__file-container`, где лежит `label.validator__file-label` («Прикрепить файл»).
На фокусе скрипт вешал на неё `position: absolute; top: 0` — кнопка уезжала.

**Правило (✅).** Логика уходит в CSS, JS для лейблов не нужен вообще:

```scss
&__field {
  position: relative;

  &:focus-within {
    .recall__label { @include label-raised; }
  }

  &:has(.recall__input:not(:placeholder-shown)),
  &:has(.recall__textarea:not(:placeholder-shown)) {
    .recall__label { @include label-raised; }
  }
}
```

Плюс `placeholder=' '` на каждое поле в pug. Побочно ушла утечка: `getFocusOnInput`
дёргался при каждом открытии модалки и вешал новую пару листенеров на те же инпуты.

**Что сломалось у бекенда.** `window.Corners5ProjectLayout.getFocusOnInput` удалён из
публичного API. Раньше его обязательно звали после динамической вставки формы —
теперь инициализация не нужна.

Четыре гочи, на которых это ломается — в personal-kb #32.

---

## #2 `exclude: '/node_modules/'` строкой не исключает ничего; stage собирается без babel и postcss

> 2026-08-27 · `webpack.*.conf.js` · ✅ Promoted → personal-kb frontend_findings #33

**Контекст.** Шаблон `webpacktemplate` 7.5.1 (Webpack 4), общий для проектов.

**Симптом (❌).** Сборка медленнее, чем ожидаешь от проекта такого размера.

```js
{ test: /\.js/, loader: 'babel-loader', exclude: `/node_modules/` }
```

**Корень.** `exclude` со **строкой** webpack трактует как абсолютный путь
(«начинается с»). На Windows путь вида `G:\Work-5corners\...` никогда не начнётся
с `/node_modules/` — babel-loader перемалывает весь `node_modules`.

**Замер (prod-сборка, этот проект).** 21.7 с → 19.4 с после `exclude: /node_modules/`.
Размер бандла практически не меняется: `vendors.js` 363 524 → 363 482 байта — пресет
airbnb на текущем browserslist из вендоров почти ничего не переписывает. Выигрыш
только по времени сборки, не по весу.

**Правило (✅).** `exclude: /node_modules/` — RegExp, не строка.

**Смежное — `webpack.stage.conf.js` не транспилирует и не префиксит.** В stage-конфиге
у правила для `.js` **нет** `babel-loader`, а у правил для css/scss — нет
`postcss-loader` (значит и autoprefixer). При заявленном
`browserslist: ["> 1%", "last 3 version"]` stage-сборка уезжает нетранспилированной и
без вендорных префиксов. Если клиенту/бекенду отдаётся `npm run stage` — это дыра,
если это осознанный «читаемый» билд — надо в README, по имени скрипта не угадать.

**Смежное — `test: /\.js/` без `$`** матчит и `.json`.
