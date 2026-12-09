# Расширение Control Tools для BrickCode (MakeCode) EV3

Расширение (`control-tools`) для LEGO MINDSTORMS EV3 в BrickCode (Microsoft MakeCode), предоставляющее блоки управления временем для ожидания истечения заданного интервала от указанного стартового времени.

## Что реализовано

### Вспомогательные функции времени (`control` в `control.ts`)
- `pauseUntilTimeMs(startTime, delay)` — ожидает наступления момента `startTime + delay` миллисекунд по `control.millis()` (если `startTime` равен `0`, используется текущее значение `control.millis()`), уступая выполнение через `loops.pause(0.01)`. Удобно для поддержания фиксированного периода цикла управления.
- `pauseUntilTimeUs(startTime, delay)` — ожидает истечения `delay` микросекунд от `startTime` по `control.micros()` (если `startTime` равен `0`, используется текущее значение `control.micros()`), выполняя ожидание через `control.waitMicros(50)`. Удобно для точной синхронизации быстрых циклов.

## Использовать это расширение

* Откройте [https://brickcode.org/](https://brickcode.org/)
* Нажмите **Новый проект**
* Нажмите **Расширения** в меню-шестерёнке
* Найдите **https://github.com/THEb0nny/makecode-ev3-control-tools** и импортируйте

## Править этот проект

* Откройте [https://brickcode.org/](https://brickcode.org/)
* Нажмите **Импорт**, затем **Импорт URL**
* Вставьте **https://github.com/THEb0nny/makecode-ev3-control-tools** и нажмите **Импорт**

#### Метаданные (используются для поиска, рендеринга)

* for PXT/ev3
<script src="https://makecode.com/gh-pages-embed.js"></script><script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>
