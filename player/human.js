import { Settings } from "../settings.js";
import {Dino} from "../game/dino.js"
import {Base} from "../game/base.js"
import {Cloud} from "../game/cloud.js"
import { Util } from "../util.js";

export class HumanPlayer {

    static jumping = false;
    static ducking = false

    static adding_bird = false
    static adding_cactus = false

    async play(ctx) {

        document.addEventListener("keydown", function(event) {
            event.preventDefault()
            if(event.code === "Space") {
                HumanPlayer.jumping = true
            }
            else if(event.code === "ArrowDown" ){
                HumanPlayer.ducking = true
            }
        })

        document.addEventListener("keyup", function(event) {
            event.preventDefault()
            if(event.code === "Space") {
                HumanPlayer.jumping = false
            }
            else if(event.code === "ArrowDown" ){
                HumanPlayer.ducking = false
            }
        })

        Settings.GAME_SPEED = Settings.GAME_INIT_SPEED


        let score = 0
        let dinos = []
        const dino = new Dino()
        dinos.push(dino)

        const base = new Base()
        const cloud = new Cloud()

        let cactuses = []
        let birds = []

        let running = true
        while(running) {

            if(HumanPlayer.jumping) {
                dino.jump()
            }
            else if (HumanPlayer.ducking) {
                dino.duck()
            }
            else {
                dino.unDuck()
            }
            dino.move()
            base.move()
            cloud.move()

            cactuses.map(cactus => cactus.move())
            birds.map(bird => bird.move())

            for(let i = 0; i< cactuses.length; i++) {
                if(cactuses[i].collide(dino)) {
                    running = false
                    break
                }
            }

            for(let i = 0; i< birds.length; i++) {
                if(birds[i].collide(dino)) {
                    running = false
                    break
                }
            }

            let rem_cactuses = []
            let rem_birds = []
            for(let i = 0; i< cactuses.length; i++) {
                if(cactuses[i].x + Settings.CACTUS_WIDTH < 0) {
                    rem_cactuses.push(cactuses[i])
                    score++
                }
            }
            
            for(let i = 0; i< birds.length; i++) {
                if(birds[i].x + Settings.CACTUS_WIDTH < 0) {
                    rem_birds.push(birds[i])
                    score++
                }
            }

            for(let i = 0; i<rem_cactuses.length; i++)  {
                let idx = cactuses.indexOf(rem_cactuses[i])
                if(idx > -1) {
                    cactuses.splice(idx, 1)
                }
            }
            for(let i = 0; i<rem_birds.length; i++)  {
                let idx = birds.indexOf(rem_birds[i])
                if(idx > -1) {
                    birds.splice(idx, 1)
                }
            }

            if(!HumanPlayer.adding_cactus && cactuses.length < 3) {
                HumanPlayer.adding_cactus = true
                HumanPlayer.add_cactus(cactuses)
            }

            if(!HumanPlayer.adding_bird && birds.length < 3) {
                HumanPlayer.adding_bird = true
                // HumanPlayer.add_bird(birds)
            }

            Util.draw(ctx, base, cloud, dinos, cactuses, birds, score, 0, 0, false)

            await Util.delay(Settings.FPS)

        }

    }

    static async add_cactus(cactuses) {
        setTimeout(() => {
            cactuses.push(new Cactus(Util.images.cactus[Util.getRandomNumber(0, 1)]))
            HumanPlayer.adding_cactus = false
        }, Util.getRandomNumber(6000, 10000))
    
    }

    static async add_bird(birds) {
        setTimeout(() => {
            birds.push(new Bird())
            HumanPlayer.adding_bird = false
        }, Util.getRandomNumber(10000, 20000))
    
    }
}