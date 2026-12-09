# Pause Until Time (ms)

Wait until the specified duration in milliseconds has elapsed since a given start time.

```sig
control.pauseUntilTimeMs(0, 10)
```

Waits until `startTime + delay` milliseconds is reached according to `control.millis()`. If `startTime` is `0`, the current time from `control.millis()` is used as the start time. Useful for keeping fixed-period control loops.

## Parameters

* **startTime**: a [number](/types/number) representing the start timestamp in milliseconds (use `0` to start from the current time).
* **delay**: a [number](/types/number) representing the wait duration in milliseconds.

## Example

Run a loop with a fixed 20 ms cycle period.

```blocks
forever(function () {
    let startTime = control.millis();
    brick.showValue("ms", startTime, 1);
    control.pauseUntilTimeMs(startTime, 20);
})
```

## See also

[pause until time (us)](github:makecode-ev3-control-tools/docs/pause-until-time-us)
