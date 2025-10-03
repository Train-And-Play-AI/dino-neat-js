import { Settings } from "../settings.js";
import { Util } from "../util.js";

export class Cloud {
    constructor() {
        this.x = Settings.WIN_WIDTH
    }

    draw(ctx) {
        ctx.drawImage(Util.images.cloud, this.x, Settings.CLOUD_Y)
    }

    move() {
        if(this.x + Util.images.cloud.width < 0) {
            this.x = Settings.WIN_WIDTH
        }
        else {
            this.x -= Settings.GAME_SPEED
        }
    }
}