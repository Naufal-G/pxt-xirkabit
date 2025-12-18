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
/**
     * Start the XirkaBit Bluetooth service (Power ON and Connect).
     */
    //% block="start xirka bluetooth"
    export function startXirkaBluetooth(): void {
        // 1. Wake up the Bluetooth Module via ATTiny
        // We use the GLOBAL serial object because that talks to the ATTiny/USB
        serial.writeString('{"CMD":"BTPWRC","DATA":"1"}');
        basic.pause(100); 
        serial.writeString('{"CMD":"BTRST","DATA":"1"}');
        basic.pause(500);

        // 2. Configure the Bluetooth Data Connection
        // Now we safely initialize the pins B22/B23 for the first time
        device().serialDevice.setBaudRate(BaudRate.BaudRate4800);
        basic.pause(100);
    }

    /**
     * Send text to the connected phone app.
     */
    //% block="xirka send string %msg"
    export function xirkaSendString(msg: string): void {
        // Use device() which talks to pins B22/B23
        device().writeString(msg + "\r\n");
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