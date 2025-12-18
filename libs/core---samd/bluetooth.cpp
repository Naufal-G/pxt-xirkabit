#include "pxt.h"
#include <Arduino.h>
#include "wiring_private.h"

// Pin Definitions (Using the IDs you verified in Arduino)
#define BTTX 37
#define BTRX 38

// Create the new Serial Driver for Bluetooth (SERCOM5)
// This mirrors your Arduino code: RX on Pad 3, TX on Pad 2
Uart btSerial(&sercom5, BTRX, BTTX, SERCOM_RX_PAD_3, UART_TX_PAD_2);

// Interrupt Handler: Required for the chip to "hear" incoming data
extern "C" {
    void SERCOM5_Handler() {
        btSerial.IrqHandler();
    }
}

namespace xirkabt {

    /**
     * Start the Bluetooth driver and Wake up the module
     */
    //%
    void startBluetoothCPP() {
        // 1. Wake up the ATTiny (Using the main USB Serial)
        // We use the raw Arduino 'Serial' object here, which is always available.
        Serial.print("{\"CMD\":\"BTPWRC\",\"DATA\":\"1\"}\n");
        delay(100);
        Serial.print("{\"CMD\":\"BTRST\",\"DATA\":\"1\"}\n");
        delay(500);

        // 2. Start the Bluetooth Serial (SERCOM5)
        btSerial.begin(9600);

        // 3. Connect Pins to the SERCOM hardware
        pinPeripheral(BTRX, PIO_SERCOM_ALT);
        pinPeripheral(BTTX, PIO_SERCOM_ALT);
    }

    /**
     * Send text to Bluetooth
     */
    //%
    void sendStringCPP(String msg) {
        // Convert PXT String to C-String and print
        if (msg != NULL) {
            btSerial.print(msg->getUTF8Data());
            btSerial.print("\n"); // Add newline for terminal apps
        }
    }

    /**
     * Read text from Bluetooth
     */
    //%
    String readStringCPP() {
        if (!btSerial.available()) {
            return mkString("", 0);
        }
        // Read until newline (standard Arduino function)
        ::String arduinoStr = btSerial.readStringUntil('\n');
        
        // Convert back to PXT String
        return mkString(arduinoStr.c_str(), arduinoStr.length());
    }

    /**
     * Check if data is waiting
     */
    //%
    bool isDataAvailable() {
        return btSerial.available() > 0;
    }
}