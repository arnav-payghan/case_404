import intro from "./intro.js";
import lobby from "./rooms/lobby.js";

async function startGame() {
    // console.log("Game started!"); // debugger line

    await intro();
    await lobby();
}

export default startGame;