// libs/core---samd/bluetooth.ts

//% color="#0075b5" weight=100 icon="\uf294"
//% block="Bluetooth JS"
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
    //% block="start xirka bluetooth"
    export function startXirkaBluetooth(): void {
        // 1. Wake up the Bluetooth Module via ATTiny
        // device().writeString("{\"CMD\":\"BTPWRC\",\"DATA\":\"1\"}");
        serial.sendCommand("BTPWRC", "0", false);
        basic.pause(100); 
        // device().writeString("{\"CMD\":\"BTRST\",\"DATA\":\"1\"}");
        serial.sendCommand("BTRST", "1", false);
        basic.pause(500);

        // 2. Redirect Serial to Pins 37 (TX) and 38 (RX)
        // IDs: 54 and 55. Using "as any" to bypass core config checks.
        // (device() as any).redirect(
        //     54 as any, 
        //     55 as any, 
        //     BaudRate.BaudRate4800

        // );
        device().serialDevice.setBaudRate(BaudRate.BaudRate4800);
        basic.pause(100);
    }

    /**
     * Send text to the connected phone app.
     */
    //% block="xirka send string %msg"
    export function xirkaSendString(msg: string): void {
        device().writeString(msg);
    }

    // /**
    //  * Run code when data is received from the phone.
    //  */
    // //% block="on xirka bluetooth data"
    // export function onXirkaDataReceived(handler: () => void): void {
    //     (serial as any).onDataReceived(serial.delimiters(Delimiters.NewLine), handler);
    // }

    /**
     * Read the incoming text from the phone.
     */
    //% block="xirka read string"
    export function xirkaReadString(): string {
        return device().readString();
    }
}