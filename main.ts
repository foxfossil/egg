function startNummer () {
    basic.showString("#14")
    basic.pause(500)
    basic.clearScreen()
    basic.pause(200)
}
let accY = 0
let accX = 0
let x = 2
let y = 2
startNummer()
basic.forever(function () {
    led.plot(x, y)
    accX = input.acceleration(Dimension.X)
    accY = input.acceleration(Dimension.Y)
    if (accX < -150 && x > 0) {
        x += -1
    } else if (accX > 150 && x < 4) {
        x += 1
    }
    if (accY < -150 && y > 0) {
        y += -1
    } else if (accY > 150 && y < 4) {
        y += 1
    }
    if (led.point(2, 2)) {
        basic.setLedColors(0x00ff00, 0x00ff00, 0x00ff00)
    } else if (x == 0 || x == 4 || (y == 0 || y == 4)) {
        basic.setLedColors(0xff0000, 0xff0000, 0xff0000)
    } else {
        basic.setLedColors(0x000000, 0x00ffff, 0x000000)
    }
    basic.pause(500)
    basic.clearScreen()
})
