# Control Tools Extension for BrickCode (MakeCode) EV3

Extension (`control-tools`) for LEGO MINDSTORMS EV3 in BrickCode (Microsoft MakeCode), providing custom timing control blocks for waiting until a specified time has elapsed from a given start timestamp.

## Implemented Features

### Timing Helpers (`control` in `control.ts`)
- `pauseUntilTimeMs(startTime, delay)` — waits until `startTime + delay` milliseconds is reached according to `control.millis()` (if `startTime` is `0`, uses the current `control.millis()`), yielding via `loops.pause(0.01)`. Useful for maintaining fixed-period control loops.
- `pauseUntilTimeUs(startTime, delay)` — waits until `delay` microseconds have elapsed since `startTime` according to `control.micros()` (if `startTime` is `0`, uses the current `control.micros()`), polling with `control.waitMicros(50)`. Useful for high-precision timing in fast loops.

## Use as an Extension

* Open [https://makecode.mindstorms.com/](https://makecode.mindstorms.com/)
* Click **New Project**
* Click **Extensions** under the gearwheel menu
* Search for **https://github.com/THEb0nny/makecode-ev3-control-tools** and import

## Edit This Project

* Open [https://makecode.mindstorms.com/](https://makecode.mindstorms.com/)
* Click **Import**, then **Import URL**
* Paste **https://github.com/THEb0nny/makecode-ev3-control-tools** and click **Import**

#### Metadata (used for search, rendering)

* for PXT/ev3
<script src="https://makecode.com/gh-pages-embed.js"></script><script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>
