namespace control {

    /**
     * Wait until the specified time in milliseconds has elapsed since the start time.
     * @param startTime start time in ms, eg: 0
     * @param delay wait duration in ms, eg: 10
     */
    //% blockId=PauseUntilTimeMs
    //% block="starting from $startTime|ms wait for $delay|ms"
    //% weight=6
    //% help=github:makecode-ev3-control-tools/docs/pause-until-time-ms
    export function pauseUntilTimeMs(startTime: number, delay: number) {
        if (startTime == 0) startTime = control.millis();
        const waitCompletionTime = startTime + delay;
        while (true) {
            const remaining = waitCompletionTime - control.millis();
            if (remaining <= 0) break;
            if (remaining >= 3) {
                loops.pause(1); // Спим, не греем CPU и отдаём управление другим задачам
            } else {
                control.waitMicros(50); // Точно дожидаемся последние 1-2 мс без перелёта
            }
        }
    }

    /**
     * Wait until the specified time in microseconds has elapsed since the start time.
     * @param startTime start time in us, eg: 0
     * @param delay wait duration in us, eg: 10000
     */
    //% blockId=PauseUntilTimeUs
    //% block="starting from $startTime us wait for $delay us"
    //% weight=5
    //% help=github:makecode-ev3-control-tools/docs/pause-until-time-us
    export function pauseUntilTimeUs(startTime: number, delay: number) {
        if (startTime == 0) startTime = control.micros();
        while (true) {
            const remaining = delay - (control.micros() - startTime);
            if (remaining <= 0) break;
            if (remaining >= 3000) {
                pause(1); // Если ждать долго (>= 3 мс), отдаём квант фоновым задачам MakeCode
            } else {
                control.waitMicros(Math.min(remaining, 50)); // Точная доводка без перелёта на хвосте
            }
        }
    }
}