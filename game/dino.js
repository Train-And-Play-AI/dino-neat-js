import { Settings } from "../settings.js"
import { Util } from "../util.js"

export class Dino {
    constructor() {
        this.img_idx = 0

        this.maxY = Settings.WIN_HEIGHT * 0.9 - Settings.DINO_HEIGHT + Settings.DINO_IMG_OFFSET
        this.y = Settings.WIN_HEIGHT * 0.9 - Settings.DINO_HEIGHT + Settings.DINO_IMG_OFFSET

        this.x = Settings.DINO_X

        this.vel = 0
        this.tick = 0
        this.jumping = false

        this.img = Util.images.dino[this.img_idx]

        this.width = Settings.DINO_WIDTH
        this.height = Settings.DINO_HEIGHT
    }

    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height)
    }

    jump() {
        if(!this.jumping) {
            this.tick = 0
            this.vel = Settings.DINO_JUMP_FORCE
            this.jumping = true
            this.img = Util.images.dino[this.img_idx]
        }
    }

    duck() {
        if(!this.jumping) {
            this.width = Settings.DINO_DUCK_WIDTH
            this.height = Settings.DINO_DUCK_HEIGHT
            this.y = Settings.WIN_HEIGHT * 0.9 - Settings.DINO_DUCK_HEIGHT  + Settings.DINO_IMG_OFFSET
            this.img = Util.images.dino_duck[this.img_idx]
        }
    }

    unDuck() {
        if(!this.jumping) {
            this.width = Settings.DINO_WIDTH
            this.height = Settings.DINO_HEIGHT
            this.y = Settings.WIN_HEIGHT * 0.9 - Settings.DINO_HEIGHT + Settings.DINO_IMG_OFFSET
            this.img = Util.images.dino[this.img_idx]
        }
    }

    move() {
        this.img_idx = (this.img_idx + 1) % 2

        if(this.jumping) {
            this.tick++
            const disp = this.vel * this.tick + 0.5 * Settings.GRAVITY * this.tick * this.tick

            if(this.y + disp > this.maxY) {
                this.y = this.maxY
                this.jumping = false
                this.tick = 0
            }
            else if (this.y + disp < 0) {
                this.y = 0
            }
            else {
                this.y += disp
            }
        }
    }
}