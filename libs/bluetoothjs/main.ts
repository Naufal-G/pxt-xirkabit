// libs/core---samd/bluetooth.ts

//% color="#0075b5" weight=100 icon="\uf294"
//% block="Bluetooth"
namespace xirkabt {
    let _device: serial.Serial;
    export function device(): serial.Serial {
        if (!_device) {
            const tx = pins.pinByCfg(DAL.CFG_PIN_B22);
            const rx = pins.pinByCfg(DAL.CFG_PIN_B23);
            if (!tx || !rx) return undefined;
            _device = serial.createSerial(tx, rx, 34);
        }
        return _device;
    }

    /**
     * Start the XirkaBit Bluetooth service (Power ON and Connect).
     */
    //% block="Bluetooth UART Service"
    export function startXirkaBluetooth(): void {
        serial.writeString('{"CMD":"BTPWRC","DATA":"1"}');
        basic.pause(100); 
        serial.writeString('{"CMD":"BTRST","DATA":"1"}');
        basic.pause(500);
        device().serialDevice.setBaudRate(BaudRate.BaudRate4800);
        basic.pause(100);
    }

    /**
     * Send text to the connected phone app.
     */
    //% block="bluetooth uart write string %msg"
    export function xirkaSendString(msg: string): void {
        control.runInParallel(function() {
        device().writeString(msg);
        })
    }  

    /**
     * Send line to the connected phone app.
     */
    //% block="bluetooth uart write line %msg"
    export function xirkaSendLine(msg: string): void {
        control.runInParallel(function() {
        device().writeString(msg + "\r\n");
        })
    } 

    /**
     * Send a number via Bluetooth.
     */
    //% block="bluetooth uart write number %num"
    export function uartWriteNumber(num: number): void {
        // Send the number as text
        device().writeString("" + num + "\r\n");
    }

    /**
     * Send a "Name: Value" pair (e.g., "x: 100").
     */
    //% block="bluetooth uart write value %name = %value"
    //% weight=50
    export function uartWriteValue(name: string, value: number): void {
        // Format: "name:value" with a new line
        device().writeString(name + ":" + value + "\r\n");
    }

    // /**
    //  * Read the incoming text from the phone.
    //  */
    // //% block="xirka read string"
    // export function xirkaReadString(): string {
    //     return device().readString();
    // }

    /**
     * Read data from Bluetooth until a specific delimiter is found.
     */
    //% block="bluetooth uart read until %delimiter"
    //% delimiter.defl=Delimiters.NewLine
    //% weight=40
    export function uartReadUntil(delimiter: Delimiters): string {
        // The type 'Delimiters' here triggers the dropdown menu automatically.
        return device().readUntil(delimiter);
    }
}