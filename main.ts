//  micro:bit and PCA9685 Servo Positioner
//  By Oliver Deja
//  Created 6/10/2026
//  NOTE: This program will only run in the Microsoft MakeCode IDE, with the PCA9685 extension.
//  Only usable with positional servos.
//  Button A sweeps servo, Button B sets servo to 90 degrees.
//  Your ID relates to your PCA9685 servo driver. By default, it is 0x40 in hexcode aka 64.
let id = 64
//  Sweeps servo to check movement when Button A is pressed
//  Sets servo to center
//  Inputs
input.onButtonPressed(Button.A, function sweep() {
    PCA9685.setServoPosition(PCA9685.ServoNum.Servo1, 0, id)
    basic.pause(1000)
    PCA9685.setServoPosition(PCA9685.ServoNum.Servo1, 180, id)
    basic.pause(1000)
    PCA9685.setServoPosition(PCA9685.ServoNum.Servo1, 90, id)
    basic.pause(1000)
})
input.onButtonPressed(Button.B, function center() {
    PCA9685.setServoPosition(PCA9685.ServoNum.Servo1, 90, id)
})
