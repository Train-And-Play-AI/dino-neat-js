const Settings = {
    WIN_HEIGHT : 500,
    WIN_WIDTH: 1200,

    BASE_HEIGHT: 30,

    DINO_X: 100,
    DINO_WIDTH: 50,
    DINO_HEIGHT: 60,
    DINO_DUCK_WIDTH: 45,
    DINO_DUCK_HEIGHT: 40,
    DINO_IMG_OFFSET: 30,
    DINO_DUCK_IMG_OFFSET: 50,
    DINO_JUMP_FORCE: -4,

    CACTUS_WIDTH: 50,
    CACTUS_HEIGHT: 50,
    CACTUS_IMG_OFFSET: 40,

    BIRD_WIDTH: 50,
    BIRD_HEIGHT: 60,
    BIRD_Y: 365,

    CLOUD_Y: 200,

    GRAVITY: 0.4,
    FPS: 30,
    GAME_SPEED: 4,
    GAME_SPEED_FACTOR: 0.01,
    GAME_INIT_SPEED: 4,

    POP_SIZE: 100,
    MAX_GEN: 50,
    MAX_FITNESS: 1000,
    MAX_SCORE: 20,

    BASE_IMG_PATH: "./assets/Base.png",
    CLOUD_IMG_PATH: "./assets/Cloud.png",
    CACTUS_1_IMG_PATH: "./assets/Cactus_1.png",
    CACTUS_3_IMG_PATH: "./assets/Cactus_3.png",
    DINO_LEFT_IMG_PATH: "./assets/Dino_Left_Run.png",
    DINO_RIGHT_IMG_PATH: "./assets/Dino_Right_Run.png",
    DINO_LEFT_DUCK_IMG_PATH: "./assets/Dino_Left_Duck.png",
    DINO_RIGHT_DUCK_IMG_PATH: "./assets/Dino_Right_Duck.png",
    BIRD_UF_IMG_PATH: "./assets/Bird_UF.png",
    BIRD_DF_IMG_PATH: "./assets/Bird_DF.png"
}

class Util {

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

        ctx.font = "20px Arial";
        ctx.fillText(`Score: ${score}`, 1000, 30)
        if(from_trainer) {
            ctx.fillText(`Gen: ${gen}`, 10, 30)
            ctx.fillText(`Highest Score: ${highest_score}`, 10, 50)
            ctx.fillText(`Dinos Alive: ${dinos.length}`, 10, 70)
        }
        
    }

    static async delay(fps) {
        return new Promise(resolve => setTimeout(resolve, 1000/fps))
    }
}

class Base {
    constructor() {

        this.x1 = 0
        this.x2 = Util.images.base.width
    }

    draw(ctx) {
        ctx.drawImage(Util.images.base, this.x1, Settings.WIN_HEIGHT * 0.9)
        
        ctx.drawImage(Util.images.base, this.x2, Settings.WIN_HEIGHT * 0.9)
    }

    move() {
        if(this.x1 + Util.images.base.width < 0) {
            this.x1 = this.x2 + Util.images.base.width
        }
        
        if(this.x2 + Util.images.base.width < 0) {
            this.x2 = this.x1 + Util.images.base.width
        }
        this.x1 -= Settings.GAME_SPEED
        this.x2 -= Settings.GAME_SPEED
    }
}

class Bird {

    constructor(){
        this.x = Settings.WIN_WIDTH
        this.y = Settings.BIRD_Y
        this.img_idx = 1
    }

    draw(ctx) {
        ctx.drawImage(Util.images.bird[this.img_idx], this.x, Settings.BIRD_Y, Settings.BIRD_WIDTH, Settings.BIRD_HEIGHT)
    }

    move() {
        this.img_idx = Util.getRandomNumber(0, 1)
        this.x -= Settings.GAME_SPEED
    }

    collide(dino) {
        return (dino.x + dino.width > this.x && dino.x < this.x + Settings.BIRD_WIDTH 
            && dino.y + dino.height > this.y &&  dino.y < this.y + Settings.BIRD_HEIGHT)
    }

}

class Cactus {

    constructor(img) {
        this.img = img
        this.x = Settings.WIN_WIDTH
        this.y = Settings.WIN_HEIGHT * 0.9 - Settings.CACTUS_HEIGHT + Settings.CACTUS_IMG_OFFSET
    }

    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, Settings.CACTUS_WIDTH, Settings.CACTUS_HEIGHT)
    }

    move() {
        this.x -= Settings.GAME_SPEED
        Settings.GAME_SPEED += Settings.GAME_SPEED_FACTOR
    }

    collide(dino) {
        return (dino.x + dino.width > this.x && dino.x < this.x + Settings.CACTUS_WIDTH 
            && dino.y + dino.height > this.y)
    }
}

class Cloud {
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

class Dino {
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
        ctx.drawImage(this.img, this.x, this.y,  this.width, this.height)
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
            this.y = Settings.WIN_HEIGHT * 0.9 - Settings.DINO_HEIGHT + Settings.DINO_DUCK_IMG_OFFSET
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
            if((this.y + disp) > this.maxY) {
                this.y = this.maxY
                this.jumping = false
                this.tick = 0
            }
            else if((this.y + disp) < 0) {
                this.y = 0
            }
            else {
                this.y += disp
            }
        }
    }
 }

 class HumanPlayer{


    static jumping = false
    static ducking = false

    static adding_bird = false
    static adding_cactus = false

    async play(ctx){

        document.addEventListener("keydown", function(event){
            event.preventDefault()
            if(event.code === "Space") {
                HumanPlayer.jumping = true
            }
            else if(event.code === "ArrowDown") {
                HumanPlayer.ducking = true
            }

        })
        document.addEventListener("keyup", function(event){
            event.preventDefault()
             if(event.code === "Space") {
                HumanPlayer.jumping = false
            }
            else if(event.code === "ArrowDown") {
                HumanPlayer.ducking = false
            }
        })

        Settings.GAME_SPEED = Settings.GAME_INIT_SPEED

        let score = 0
        let dinos = []
        const dino = new Dino()
        dinos.push(dino)
        let base = new Base()
        let cloud = new Cloud()


        let cactuses = []
        let birds = []
        
        let running = true

        while(running) {

            if(HumanPlayer.jumping) {
                dino.jump()
            } else if(HumanPlayer.ducking) {
                dino.duck()
            }
            else{
                dino.unDuck()
            }
            dino.move()

            base.move()
            cloud.move()

            cactuses.map(cactus => cactus.move())
            birds.map(bird => bird.move())

            for(let i = 0; i<cactuses.length; i++) {
                if(cactuses[i].collide(dino)) {
                    running = false
                    break
                }
            }
            
            for(let i = 0; i<birds.length; i++) {
                if(birds[i].collide(dino)) {
                    running = false
                    break
                }
            }

            let rem_cactuses = []
            let rem_birds = []
            for(let i = 0; i<cactuses.length; i++) {
                if(cactuses[i].x + Settings.CACTUS_WIDTH < 0) {
                    rem_cactuses.push(cactuses[i])
                    score++
                }
            }
            for(let i = 0; i<birds.length; i++) {
                if(birds[i].x + Settings.BIRD_WIDTH < 0) {
                    rem_birds.push(birds[i])
                    score++
                }
            }

            for(let i = 0; i<rem_cactuses.length; i++) {
                let idx = cactuses.indexOf(rem_cactuses[i])
                if(idx > -1) {
                    cactuses.splice(idx, 1)
                }
            }
            for(let i = 0; i<rem_birds.length; i++) {
                let idx = birds.indexOf(rem_birds[i])
                if(idx > -1) {
                    birds.splice(idx, 1)
                }
            }


            if(!HumanPlayer.adding_cactus) {
                HumanPlayer.adding_cactus = true
                this.add_cactus(cactuses)
            }
            if(!HumanPlayer.adding_bird) {
                HumanPlayer.adding_bird = true
                this.add_bird(birds)
            }


            Util.draw(ctx, base,cloud, dinos, cactuses, birds, score, 0, 0, false)
            await Util.delay(Settings.FPS)
        }



    }

    
    async add_cactus(cactuses) {
        if(cactuses.length < 3) {
            setTimeout(() => {
                cactuses.push(new Cactus(Util.images.cactus[Util.getRandomNumber(0, 1)]))
                HumanPlayer.adding_cactus = false
            }, Util.getRandomNumber(5000-(Settings.GAME_SPEED*100), 10000))
     }
       
    }

    async add_bird(birds) {
        // if(birds.length < 3) {
        //     setTimeout(() => {
        //         birds.push(new Bird())
        //         HumanPlayer.adding_bird = false
        //     },Util.getRandomNumber(10000, 20000))
        // }
    }
}

class AITrainer{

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

        const best_genome = await this.play(population, ctx)
        localStorage.setItem("best_genome", best_genome.toJSON())
    }

    async play(population, ctx){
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

        let score = 0
        let base = new Base()
        let cloud = new Cloud()

        let cactuses = []
        let birds = []
        
        let running = true

        while(running) {

            for(let i = 0; i<ges.length; i++) {
                ges[i].fitness++
            }
            let next_cactus_idx = -1
            if(cactuses.length >0) {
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
                    cactus_dist =  Math.abs(cactuses[next_cactus_idx].x - dinos[i].x)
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
                for(let j = 0; j<cactuses.length; j++) {
                    if(cactuses[j].collide(dinos[i])) {
                        rem_dinos.push(dinos[i])
                        rem_ges.push(ges[i])
                        break
                    }
                }

                for(let j = 0; j<birds.length; j++) {
                    if(birds[j].collide(dinos[i])) {
                        rem_dinos.push(dinos[i])
                        rem_ges.push(ges[i])
                        break
                    }
                }
            }
            
            
            for(let i = 0; i<cactuses.length; i++) {
                if(cactuses[i].x + Settings.CACTUS_WIDTH < 0) {
                    rem_cactuses.push(cactuses[i])
                    score++
                    if(score >= Settings.MAX_SCORE) {
                        for(let i = 0; i< ges.length; i++){
                            ges[i].fitness += Settings.MAX_FITNESS
                        }
                        running = false
                    }
                    if(score > AITrainer.highest_score) {
                        AITrainer.highest_score = score
                    }
                    for(let i = 0; i<ges.length; i++) {
                        ges[i].fitness += 1
                    }
                }
            }
            for(let i = 0; i<birds.length; i++) {
                if(birds[i].x + Settings.BIRD_WIDTH < 0) {
                    rem_birds.push(birds[i])
                    score++
                    if(score >= Settings.MAX_SCORE) {
                        running = false
                        for(let i = 0; i< ges.length; i++){
                            ges[i].fitness += Settings.MAX_FITNESS
                        }
                    }
                    if(score > AITrainer.highest_score) {
                        AITrainer.highest_score = score
                    }
                    for(let i = 0; i<ges.length; i++) {
                        ges[i].fitness += 1
                    }
                }
            }

            for(let i = 0; i<rem_dinos.length; i++) {
                let idx = dinos.indexOf(rem_dinos[i])
                if(idx > -1) {
                    dinos.splice(idx, 1)
                }

                let ge_idx = ges.indexOf(rem_ges[i])
                if(ge_idx > -1) {
                    ges.splice(ge_idx, 1)
                }
            }

            for(let i = 0; i<rem_cactuses.length; i++) {
                let idx = cactuses.indexOf(rem_cactuses[i])
                if(idx > -1) {
                    cactuses.splice(idx, 1)
                }
            }
            for(let i = 0; i<rem_birds.length; i++) {
                let idx = birds.indexOf(rem_birds[i])
                if(idx > -1) {
                    birds.splice(idx, 1)
                }
            }


            if(!AITrainer.adding_cactus) {
                AITrainer.adding_cactus = true
                this.add_cactus(cactuses)
            }
            if(!AITrainer.adding_bird) {
                AITrainer.adding_bird = true
                this.add_bird(birds)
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



    
    async add_cactus(cactuses) {
        if(cactuses.length < 3) {
            setTimeout(() => {
                cactuses.push(new Cactus(Util.images.cactus[Util.getRandomNumber(0, 1)]))
                AITrainer.adding_cactus = false
            }, Util.getRandomNumber(5000-(Settings.GAME_SPEED*100), 15000))
     }
       
    }

    async add_bird(birds) {
        // if(birds.length < 3) {
        //     setTimeout(() => {
        //         birds.push(new Bird())
        //         AITrainer.adding_bird = false
        //     },Util.getRandomNumber(10000, 20000))
        // }
    }
}

class AIPlayer{

    static adding_bird = false
    static adding_cactus = false

    async play(ctx){
        Settings.GAME_SPEED = Settings.GAME_INIT_SPEED

        const config = new NEATJavaScript.Config({
            inputSize: 4,
            outputSize: 1,
            populationSize: Settings.POP_SIZE
        })

        const best_genome_json = localStorage.getItem("best_genome")
        const genome = NEATJavaScript.GenomeBuilder.loadGenome(best_genome_json, config)


        let dinos = []
        let ges = []
        let dino = new Dino()
        dinos.push(dino)
        ges.push(genome)
        

        let score = 0
        let base = new Base()
        let cloud = new Cloud()

        let cactuses = []
        let birds = []
        
        let running = true

        while(running) {

            let next_cactus_idx = -1
            if(cactuses.length >0) {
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
                    cactus_dist =  Math.abs(cactuses[next_cactus_idx].x - dinos[i].x)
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
                for(let j = 0; j<cactuses.length; j++) {
                    if(cactuses[j].collide(dinos[i])) {
                        running = false
                        break
                    }
                }

                for(let j = 0; j<birds.length; j++) {
                    if(birds[j].collide(dinos[i])) {
                        running = false
                        break
                    }
                }
            }
            
            
            for(let i = 0; i<cactuses.length; i++) {
                if(cactuses[i].x + Settings.CACTUS_WIDTH < 0) {
                    rem_cactuses.push(cactuses[i])
                    score++
                    if(score >= Settings.MAX_SCORE) {
                        running = false
                    }
                }
            }
            for(let i = 0; i<birds.length; i++) {
                if(birds[i].x + Settings.BIRD_WIDTH < 0) {
                    rem_birds.push(birds[i])
                    score++
                    if(score >= Settings.MAX_SCORE) {
                        running = false
                    }
                }
            }

            for(let i = 0; i<rem_cactuses.length; i++) {
                let idx = cactuses.indexOf(rem_cactuses[i])
                if(idx > -1) {
                    cactuses.splice(idx, 1)
                }
            }
            for(let i = 0; i<rem_birds.length; i++) {
                let idx = birds.indexOf(rem_birds[i])
                if(idx > -1) {
                    birds.splice(idx, 1)
                }
            }


            if(!AIPlayer.adding_cactus) {
                AIPlayer.adding_cactus = true
                this.add_cactus(cactuses)
            }
            if(!AIPlayer.adding_bird) {
                AIPlayer.adding_bird = true
                this.add_bird(birds)
            }


            Util.draw(ctx, base, cloud, dinos, cactuses, birds, score, 0, 0, false)
            await Util.delay(Settings.FPS)

            if(dinos.length == 0) {
                running = false
            }
        }

    }
    
    async add_cactus(cactuses) {
        if(cactuses.length < 3) {
            setTimeout(() => {
                cactuses.push(new Cactus(Util.images.cactus[Util.getRandomNumber(0, 1)]))
                AIPlayer.adding_cactus = false
            }, Util.getRandomNumber(5000-(Settings.GAME_SPEED*100), 15000))
     }
       
    }

    async add_bird(birds) {
        // if(birds.length < 3) {
        //     setTimeout(() => {
        //         birds.push(new Bird())
        //         AIPlayer.adding_bird = false
        //     },Util.getRandomNumber(10000, 20000))
        // }
    }
}

let ctx;

window.onload = async function(){
    document.getElementById("train-ai-btn").addEventListener("click", (event) => train_ai(event))
    document.getElementById("run-ai-btn").addEventListener("click", (event) => run_ai(event))
    document.getElementById("play-game-btn").addEventListener("click", (event) => play_game(event))
    
    
    let canvas = document.getElementById("canvas")
    canvas.width = Settings.WIN_WIDTH
    canvas.height = Settings.WIN_HEIGHT
    ctx = canvas.getContext("2d")
    await Util.load_assets()
    
}



function train_ai(event) {
    event.preventDefault()
    const player = new AITrainer()
    player.run_neat(ctx)

}
function run_ai(event) {
    event.preventDefault()
    const player = new AIPlayer()
    player.play(ctx)

}

async function play_game(event) {
    event.preventDefault()
    const player = new HumanPlayer()
    await player.play(ctx)
}

