import { Settings } from "../settings.js"
import { Util } from "../util.js"

export class Base{
    constructor() {
        this.x1 = 0
        this.x2 = Util.images.base.width
    }

    draw(ctx) {
        ctx.drawImage(Util.images.base, this.x1, Settings.WIN_HEIGHT * 0.9)
        ctx.drawImage(Util.images.base, this.x2, Settings.WIN_HEIGHT * 0.9)
    }

    move() {
        if(this.x1 + Util.images.base.width <0) {
            this.x1 = this.x2 + Util.images.base.width
        }
        
        if(this.x2 + Util.images.base.width <0) {
            this.x2 = this.x1 + Util.images.base.width
        }

        this.x1 -= Settings.GAME_SPEED
        this.x2 -= Settings.GAME_SPEED
        
    }
}