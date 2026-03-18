namespace control {

    /**
     * Функция для ожидания завершения цикла в течение заданного времени в мсек.
     * @param startTime стартовое время в мсек, eg: 0
     * @param delay время ожидания в мсек, eg: 10
     */
    //% blockId="PauseUntilTimeMs"
    //% block="starting from $startTime|ms wait for $delay|ms"
    //% block.loc.ru="начиная от $startTime|мс ждать $delay|мс"
    //% weight="6"
    export function pauseUntilTimeMs(startTime: number, delay: number) {
        if (startTime == 0) startTime = control.millis();
        const waitCompletionTime = startTime + delay;
        while (control.millis() < waitCompletionTime) loops.pause(0.01);
    }

    /**
     * Функция ожидания в микросекундах от заданного стартового времени.
     * @param startTime стартовое время в мкс, eg: 0
     * @param delay время ожидания в мкс, eg: 10
     */
    //% blockId="PauseUntilTimeUs"
    //% block="starting from $startTime us wait for $delay us"
    //% block.loc.ru="начиная от $startTime мкс ждать $delay мкс"
    //% weight="5"
    export function pauseUntilTimeUs(startTime: number, delay: number) {
        if (startTime == 0) startTime = control.micros();
        const waitCompletionTime = startTime + delay;
        while (control.micros() < waitCompletionTime) control.waitMicros(50);
    }

}