# micro:bit and PCA9685 Servo Positioner
# By Oliver Deja
# Created 6/10/2026
# NOTE: This program will only run in the Microsoft MakeCode IDE, with the PCA9685 extension.
# Only usable with positional servos.
# Button A sweeps servo, Button B sets servo to 90 degrees.

# Your ID relates to your PCA9685 servo driver. By default, it is 0x40 in hexcode aka 64.
id = 64

# Sweeps servo to check movement when Button A is pressed
def sweep():
    PCA9685.set_servo_position(PCA9685.ServoNum.SERVO1, 0, id)
    basic.pause(1000)
    PCA9685.set_servo_position(PCA9685.ServoNum.SERVO1, 180, id)
    basic.pause(1000)
    PCA9685.set_servo_position(PCA9685.ServoNum.SERVO1, 90, id)
    basic.pause(1000)

# Sets servo to center
def center():
    PCA9685.set_servo_position(PCA9685.ServoNum.SERVO1, 90, id)

# Inputs
input.on_button_pressed(Button.A, sweep)
input.on_button_pressed(Button.B, center)