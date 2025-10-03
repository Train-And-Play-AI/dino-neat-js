import {Settings} from '../settings.js'

export class Cactus {
    constructor(img) {
        this.img = img
        this.x = Settings.WIN_WIDTH
        this.y = Settings.WIN_HEIGHT * 0.9 - Settings.CACTUS_HEIGHT + Settings.CACTUS_IMG_OFFSET

    }

    draw(ctx) {
        ctx.drawImage( this.img, this.x, this.y, Settings.CACTUS_WIDTH, Settings.CACTUS_HEIGHT)
    }

    move() {
        this.x -= Settings.GAME_SPEED
        Settings.GAME_SPEED += Settings.GAME_SPEED_FACTOR
    }

    collide(dino) {
        return (dino.x + dino.width > this.x && dino.x < this.x + Settings.CACTUS_WIDTH && dino.y + dino.height > this.y)
    }
}