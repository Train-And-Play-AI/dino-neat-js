import {Util} from '../util.js'

import { Settings } from "../settings.js";

export class Bird {
    constructor() {
        this.x = Settings.WIN_WIDTH
        this.y = Settings.BIRD_Y

        this.img_idx = 1
    }

    draw(ctx) {
        ctx.drawImage(Util.images.bird[this.img_idx], this.x, this.y, Settings.BIRD_WIDTH, Settings.BIRD_HEIGHT)
    }

    move() {
        this.img_idx = Util.getRandomNumber(0, 1)
        this.x -= Settings.GAME_SPEED
    }

    collide(dino) {
        return (dino.x + dino.width > this.x && dino.x < this.x + Settings.BIRD_WIDTH
             && dino.y + dino.height > this.y && dino.y < this.y + Settings.BIRD_HEIGHT)
    }
}