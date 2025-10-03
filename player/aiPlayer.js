import { Dino } from "../game/dino.js"
import {Base} from "../game/base.js"
import {Cloud} from "../game/cloud.js"
import { Cactus } from "../game/cactus.js"
import { Bird } from "../game/bird.js"
import { Settings } from "../settings.js"
import { Util } from "../util.js"

export class AIPlayer {

    static adding_bird = false
    static adding_cactus = false

    async play(ctx) {

        Settings.GAME_SPEED = Settings.GAME_INIT_SPEED

        const config = new NEATJavaScript.Config({
            inputSize: 4,
            outputSize: 1,
            populationSize: Settings.POP_SIZE
        })

        const best_genome_json = localStorage.getItem("best_genome")

        let genome = NEATJavaScript.GenomeBuilder.loadGenome(best_genome_json, config)


        let dinos = []
        let dino = new Dino()
        dinos.push(dino)

        const base = new Base()
        const cloud = new Cloud()

        let cactuses = []
        let birds = []

        let running = true
        let score = 0

        while(running) {
            let next_cactus_idx = -1
            if(cactuses.length > 0) {
                for(let i = 0; i<cactuses.length; i++) {
                    if(cactuses[i].x > dinos[0].x + Settings.DINO_WIDTH) {
                        next_cactus_idx = i
                        break
                    }
                }
            }

            let next_bird_idx = -1
            if(birds.length > 0) {
                for(let i = 0; i<birds.length; i++) {
                    if(birds[i].x > dinos[0].x + Settings.DINO_WIDTH) {
                        next_bird_idx = i
                        break
                    }
                }
            }

            for(let i = 0; i<dinos.length; i++) {
                let cactus_dist = -1
                let bird_dist = -1
                if(next_cactus_idx != -1) {
                    cactus_dist = Math.abs(cactuses[next_cactus_idx].x - dinos[i].x)
                }
                if(next_bird_idx != -1) {
                    bird_dist = Math.abs(birds[next_bird_idx].x - dinos[i].x)
                }

                let ip = [
                    dinos[i].y,
                    cactus_dist,
                    bird_dist,
                    Settings.GAME_SPEED
                ]

                let op = genome.propagate(ip)[0]

                if(op > 0.66) {
                    dinos[i].jump()
                }
                else if(op < 0.33) {
                    dinos[i].duck()
                }
                else {
                    dinos[i].unDuck()
                }

                dinos[i].move()
            }

            base.move()
            cloud.move()

            cactuses.map(cactus => cactus.move())
            birds.map(bird => bird.move())

            let rem_cactuses = []
            let rem_birds = []
            let rem_dinos = []
            let rem_ges = []

            for(let i = 0; i<dinos.length; i++) {
                for(let j = 0; j< cactuses.length; j++) {
                    if(cactuses[j].collide(dinos[i])) {
                        rem_dinos.push(dinos[i])
                        rem_ges.push(ges[i])
                        break
                    }
                }
    
                for(let j = 0; j< birds.length; j++) {
                    if(birds[j].collide(dinos[i])) {
                        rem_dinos.push(dinos[i])
                        rem_ges.push(ges[i])
                        break
                    }
                }
            }


            for(let i = 0; i< cactuses.length; i++) {
                if(cactuses[i].x + Settings.CACTUS_WIDTH < 0) {
                    rem_cactuses.push(cactuses[i])
                    score++
                    if(score > Settings.MAX_SCORE) {
                        running = false
                    }
                }
            }
            
            for(let i = 0; i< birds.length; i++) {
                if(birds[i].x + Settings.CACTUS_WIDTH < 0) {
                    rem_birds.push(birds[i])
                    score++

                    if(score > Settings.MAX_SCORE) {
                        
                        running = false
                    }
                }
            }

            for(let i = 0; i<rem_dinos.length; i++)  {
                let idx = dinos.indexOf(rem_dinos[i])
                if(idx > -1) {
                    dinos.splice(idx, 1)
                }
            }

            for(let i = 0; i<rem_ges.length; i++)  {
                let idx = ges.indexOf(rem_ges[i])
                if(idx > -1) {
                    ges.splice(idx, 1)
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

            if(!AIPlayer.adding_cactus && cactuses.length < 2) {
                AIPlayer.adding_cactus = true
                AIPlayer.add_cactus(cactuses)
            }

            if(!AIPlayer.adding_bird && birds.length < 2) {
                // AIPlayer.adding_bird = true
                // AIPlayer.add_bird(birds)
            }

            Util.draw(ctx, base, cloud, dinos, cactuses, birds, score, 0, 0, false)

            await Util.delay(Settings.FPS)

            if(dinos.length == 0) {
                running = false
            }
        }
    }

    static async add_cactus(cactuses) {
        setTimeout(() => {
            cactuses.push(new Cactus(Util.images.cactus[Util.getRandomNumber(0, 1)]))
            AIPlayer.adding_cactus = false
        }, Util.getRandomNumber(6000, 10000))
    
    }

    static async add_bird(birds) {
        setTimeout(() => {
            birds.push(new Bird())
            AIPlayer.adding_bird = false
        }, Util.getRandomNumber(10000, 20000))
    
    }
    
}