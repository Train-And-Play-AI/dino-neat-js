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


}
function run_ai(event) {


}

async function play_game(event) {
  
      
}
