import { Settings } from "./settings.js"
import {Cactus} from "./game/cactus.js"
import {Bird} from "./game/bird.js"
import { HumanPlayer } from "./player/human.js"

export class Util {

    static images = {}

    static async load_assets() {

        const base_img = new Image()
        base_img.src = Settings.BASE_IMG_PATH
        this.images["base"] = base_img

        const cloud_img = new Image()
        cloud_img.src = Settings.CLOUD_IMG_PATH
        this.images["cloud"] = cloud_img

        
        const cactus_1_img = new Image()
        cactus_1_img.src = Settings.CACTUS_1_IMG_PATH
        const cactus_3_img = new Image()
        cactus_3_img.src = Settings.CACTUS_3_IMG_PATH

        this.images["cactus"] = []
        this.images.cactus.push(cactus_1_img)
        this.images.cactus.push(cactus_3_img)

        const dino_left_img = new Image()
        dino_left_img.src = Settings.DINO_LEFT_IMG_PATH
        const dino_right_img = new Image()
        dino_right_img.src = Settings.DINO_RIGHT_IMG_PATH

        this.images["dino"] = []
        this.images.dino.push(dino_left_img)
        this.images.dino.push(dino_right_img)

        const dino_left_duck_img = new Image()
        dino_left_duck_img.src = Settings.DINO_LEFT_DUCK_IMG_PATH
        const dino_right_duck_img = new Image()
        dino_right_duck_img.src = Settings.DINO_RIGHT_DUCK_IMG_PATH

        this.images["dino_duck"] = []
        this.images.dino_duck.push(dino_left_duck_img)
        this.images.dino_duck.push(dino_right_duck_img)

        const bird_UF_img = new Image()
        bird_UF_img.src = Settings.BIRD_UF_IMG_PATH
        const bird_DF_img = new Image()
        bird_DF_img.src = Settings.BIRD_DF_IMG_PATH

        this.images["bird"] = []
        this.images.bird.push(bird_UF_img)
        this.images.bird.push(bird_DF_img)

        
    }

    static getRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    static draw(ctx, base, cloud, dinos, cactuses, birds, score, highest_score, gen, from_trainer) {
        ctx.clearRect(0, 0, Settings.WIN_WIDTH, Settings.WIN_HEIGHT)

        base.draw(ctx)
        cloud.draw(ctx)

        dinos.map(dino => dino.draw(ctx))
        cactuses.map(cactus => cactus.draw(ctx))
        birds.map(bird => bird.draw(ctx))

        ctx.font = "20px Arial"
        ctx.fillText(`Score: ${score}`, 1000, 30)

        if(from_trainer) {
            ctx.fillText(`Highest Score: ${highest_score}`, 10, 30)
            ctx.fillText(`Gen: ${gen}`, 10, 50)
            ctx.fillText(`Dinos Alive: ${dinos.length}`, 10, 70)
        }

       
        
    }

    static async delay(fps) {
        return new Promise(resolve => setTimeout(resolve, 1000/fps))
    }

    
}
