import { Dino } from "../game/dino.js"
import {Base} from "../game/base.js"
import {Cloud} from "../game/cloud.js"
import { Cactus } from "../game/cactus.js"
import { Bird } from "../game/bird.js"
import { Settings } from "../settings.js"
import { Util } from "../util.js"
export class AITrainer {


    static gen = 0
    static highest_score = 0

    static adding_bird = false
    static adding_cactus = false

    async run_neat(ctx) {

        const config = new NEATJavaScript.Config({
            inputSize: 4,
            outputSize: 1,
            populationSize: Settings.POP_SIZE
        })

        const population = new NEATJavaScript.Population(config)

        const best_genome = await this.play(population, ctx);
        localStorage.setItem("best_genome", best_genome.toJSON())

    }

    async play(population, ctx) {
        Settings.GAME_SPEED = Settings.GAME_INIT_SPEED

        let genomes = population.genomes

        AITrainer.gen++

        let dinos = []
        let ges = []

        for(let i = 0; i<genomes.length; i++) {
            let dino = new Dino()
            dinos.push(dino)

            genomes[i].fitness = 0
            ges.push(genomes[i])
        }

        const base = new Base()
        const cloud = new Cloud()

        let cactuses = []
        let birds = []

        let running = true
        let score = 0

        while(running) {
            for(let i = 0; i<ges.length; i++) {
                ges[i].fitness++
            }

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

                let op = ges[i].propagate(ip)[0]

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
                        for(let i = 0; i < ges.length; i++) {
                            ges[i].fitness += Settings.MAX_FITNESS
                        }
                        running = false
                    }
                    if(score > AITrainer.highest_score) {
                        AITrainer.highest_score = score
                    }
                    for(let i = 0; i < ges.length; i++) {
                        ges[i].fitness += 1
                    }
                }
            }
            
            for(let i = 0; i< birds.length; i++) {
                if(birds[i].x + Settings.CACTUS_WIDTH < 0) {
                    rem_birds.push(birds[i])
                    score++

                    if(score > Settings.MAX_SCORE) {
                        for(let i = 0; i < ges.length; i++) {
                            ges[i].fitness += Settings.MAX_FITNESS
                        }
                        running = false
                    }
                    if(score > AITrainer.highest_score) {
                        AITrainer.highest_score = score
                    }
                    for(let i = 0; i < ges.length; i++) {
                        ges[i].fitness += 1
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

            if(!AITrainer.adding_cactus && cactuses.length < 2) {
                AITrainer.adding_cactus = true
                AITrainer.add_cactus(cactuses)
            }

            if(!AITrainer.adding_bird && birds.length < 2) {
                // AITrainer.adding_bird = true
                // AITrainer.add_bird(birds)
            }

            Util.draw(ctx, base, cloud, dinos, cactuses, birds, score, AITrainer.highest_score, AITrainer.gen, true)

            await Util.delay(Settings.FPS)

            if(dinos.length == 0) {
                running = false
            }
        }

        if(AITrainer.gen > Settings.MAX_GEN || this.maxFitnessReached(ges)) {
            return population.getBestGenome()
        }

        population.evolve()
        return this.play(population, ctx)
    }

    maxFitnessReached(ges) {
        for(let i = 0; i<ges.length; i++) {
            if(ges[i].fitness > Settings.MAX_FITNESS) {
                return true
            }
        }
        return false
    }

    static async add_cactus(cactuses) {
        setTimeout(() => {
            cactuses.push(new Cactus(Util.images.cactus[Util.getRandomNumber(0, 1)]))
            AITrainer.adding_cactus = false
        }, Util.getRandomNumber(6000, 10000))
    
    }

    static async add_bird(birds) {
        setTimeout(() => {
            birds.push(new Bird())
            AITrainer.adding_bird = false
        }, Util.getRandomNumber(10000, 20000))
    
    }

}