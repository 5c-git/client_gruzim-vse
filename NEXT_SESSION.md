# Kickoff — следующая сессия

## Контекст

Проект `G:\Work-5corners\client_gruzim-vse` — вёрстка на Webpack 4 (`webpacktemplate` 7.5.1),
которую Павел готовит и отдаёт бекенду на внедрение.

**Что закрыто в прошлой сессии (2026-08-27, коммит `0080dfb` «Релиз 20260828»):**

Чинили падение форм после добавления чекбоксов согласия —
`recall.js:11 Cannot read properties of null (reading 'classList')`. Причина: обработчик
floating label вешался на все `input, textarea` формы и искал лейбл через
`el.parentElement.querySelector('label')`, а чекбокс лежит внутри `<label>`.

Логику подъёма лейбла **полностью убрали из JS** и переложили на CSS
(`:focus-within` + `:has(:not(:placeholder-shown))` в `recall.scss`, `placeholder=' '`
в `recall.pug`). Проверено в Chrome на `main.html` и `package.html`: все пять состояний
лейбла, flatpickr, Inputmask, валидация required-чекбокса, полный цикл сабмита.

⚠️ **Breaking change, который надо передать бекенду:**
`window.Corners5ProjectLayout.getFocusOnInput` удалён из публичного API. Раньше его
обязательно звали после динамической вставки формы. Если у бекенда в шаблонах уже есть
вызов — упадёт на `is not a function`. Теперь инициализация не нужна вообще.

**Что сделано после:** полный аудит сборки. Результат — `claude-zone/AUDIT.md`,
12 пунктов с чекбоксами, разложены по приоритету. **Ничего из аудита не применено.**

## Цель этой сессии

Работать по `claude-zone/AUDIT.md` сверху вниз. Рекомендуемый первый заход — **пункт 1,
дубли `id`**: это единственная находка, которая гарантированно превратится в баг-репорт от
бекенда, и чинится за один заход в одном файле (`recall.pug`, ~20 мест, завязка id полей
на `props.id` формы). Дальше — пункты 2 и 3 (битая регулярка в `validator.js:56`,
`if (map)` на NodeList в `common.js:113`), они по 5 минут.

## Открытый вопрос к Павлу — задать до пункта 4

**Что уезжает бекенду — `npm run stage` или `npm run prod`?**
Конфиги неэквивалентны: в `webpack.stage.conf.js` у правила для `.js` нет `babel-loader`,
у css/scss нет `postcss-loader` (значит и autoprefixer). Если наружу идёт stage — это надо
чинить, а не документировать. От ответа зависит пункт 4 аудита.

Второй вопрос, поменьше: `maskInternationalPhone` + `choices.js` — это часть общего
`webpacktemplate` или мусор конкретно этого проекта? От ответа зависит пункт 5 (выкидывать
или выносить в опциональный чанк).

## Ограничения

- **Не ломать `window.Corners5ProjectLayout` молча.** Это публичный контракт с бекендом;
  любое изменение состава объекта — отдельной строкой в отчёт.
- **После правок в `src/` — пересобрать**, `build/` коммитится в репозиторий.
- `claude-zone/` и `NEXT_SESSION.md` в `.gitignore` **не добавлять** — они должны уезжать
  в репо (правило из `~/.claude/CLAUDE.md` про личные проекты Павла).
- Стиль кода не переписывать шире, чем требует пункт аудита. Проект отдаётся наружу,
  большой diff бекенду читать тяжелее.

## Открыть сразу

- `claude-zone/AUDIT.md` — план работ, отмечать сделанное галочками прямо там
- `claude-zone/FINDINGS.md` — две находки прошлой сессии
- `src/components/recall/recall.pug` — цель пункта 1
- `src/components/validator/validator.js` — пункт 2 (строка 56)
- `src/common.js` — пункт 3 (строка 113)

## Память

- `project-handoff-contract` — контракт передачи бекенду, почему `build/` в репо
- Личная KB: `G:\Work-5corners\claude zone\personal-claude-knowledge\findings\frontend_findings.md`
  записи **#32** (floating label и четыре гочи `:placeholder-shown`) и **#33** (webpack
  `exclude` строкой, stage без babel)

## Хвост

Личная KB **не запушена** — в `findings/frontend_findings.md` лежат мои правки плюс
незакоммиченная запись #31 из сессии по `client_defa`. Синхронизировать через
`/sync-personal-kb`.
