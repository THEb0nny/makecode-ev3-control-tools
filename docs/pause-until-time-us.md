# Pause Until Time (us)

Wait until the specified duration in microseconds has elapsed since a given start time.

```sig
control.pauseUntilTimeUs(0, 10000)
```

Waits until `delay` microseconds have elapsed since `startTime` according to `control.micros()`. If `startTime` is `0`, the current time from `control.micros()` is used as the start time. Useful for high-precision timing in fast loops.

## Parameters

* **startTime**: a [number](/types/number) representing the start timestamp in microseconds (use `0` to start from the current time).
* **delay**: a [number](/types/number) representing the wait duration in microseconds.

## Example

Run a loop with a fixed 500 us cycle period.

```blocks
forever(function () {
    let startTime = control.micros();
    control.pauseUntilTimeUs(startTime, 500);
})
```

## See also

[pause until time (ms)](github:makecode-ev3-control-tools/docs/pause-until-time-ms)
