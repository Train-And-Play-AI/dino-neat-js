import { AIPlayer } from "./player/aiPlayer.js"
import { AITrainer } from "./player/aiTrainer.js"
import { HumanPlayer } from "./player/human.js"
import { Settings } from "./settings.js"
import {Util} from "./util.js"

document.getElementById("train-ai-btn").addEventListener("click", (event) => train_ai(event))
document.getElementById("run-ai-btn").addEventListener("click", (event) => run_ai(event))
document.getElementById("play-game-btn").addEventListener("click", (event) => play_game(event))


let canvas = document.getElementById("canvas")
canvas.width = Settings.WIN_WIDTH
canvas.height = Settings.WIN_HEIGHT
const ctx = canvas.getContext("2d")
await Util.load_assets()



function train_ai(event) {
    event.preventDefault()
    const aiTrainer = new AITrainer()
    aiTrainer.run_neat(ctx)

}
function run_ai(event) {
    event.preventDefault()
    const aiPlayer = new AIPlayer()
    aiPlayer.play(ctx)
}

async function play_game(event) {
    event.preventDefault()
    const humanPlayer = new HumanPlayer()
    humanPlayer.play(ctx)
}
