namespace control {

    /**
     * Wait until the specified time in milliseconds has elapsed since the start time.
     * @param startTime start time in ms, eg: 0
     * @param delay wait duration in ms, eg: 10
     */
    //% blockId="PauseUntilTimeMs"
    //% block="starting from $startTime|ms wait for $delay|ms"
    //% weight="6"
    //% help=github:makecode-ev3-control-tools/docs/pause-until-time-ms
    export function pauseUntilTimeMs(startTime: number, delay: number) {
        if (startTime == 0) startTime = control.millis();
        const waitCompletionTime = startTime + delay;
        while (control.millis() < waitCompletionTime) loops.pause(0.01);
    }

    /**
     * Wait until the specified time in microseconds has elapsed since the start time.
     * @param startTime start time in us, eg: 0
     * @param delay wait duration in us, eg: 10
     */
    //% blockId="PauseUntilTimeUs"
    //% block="starting from $startTime us wait for $delay us"
    //% weight="5"
    //% help=github:makecode-ev3-control-tools/docs/pause-until-time-us
    export function pauseUntilTimeUs(startTime: number, delay: number) {
        if (startTime == 0) startTime = control.micros();
        while ((control.micros() - startTime) < delay) control.waitMicros(50);
    }

}