import figlet from "figlet";
import chalk from "chalk";
import chalkAnimation from "chalk-animation";
import inquirer from "inquirer";
import state from "./state.js";

// reusable delay function
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function intro() {
    console.clear();

    // ASCII title
    console.log(
        chalk.red(
            figlet.textSync("CASE 404", {
                font: "letters",
                horizontalLayout: "default"
            })
        )
    );

    await sleep(1000);

    // animated subtitle - neon blinker
    const animation = chalkAnimation.neon(
        "Missing at Midnight"
    );

    await sleep(2000);
    animation.stop();

    console.log(
        chalk.yellow(`
Location: NeuroSync Labs
Time: 1:03 AM

CEO Ethan Vale has disappeared.
The building is under lockdown.
Five employees remain inside.

Find Ethan.
Find the truth.
        `)
    );

    await sleep(1500);

    // player name input
    const answers = await inquirer.prompt([
        {
            type: "input",
            name: "playerName",
            message: "Detective, enter your name:",
            validate: function (input) {
                if (input.trim() === "") {
                    return "Name cannot be empty.";
                }
                return true;
            }
        }
    ]);

    // store name globally
    state.playerName = answers.playerName;

    console.log(
        chalk.green(
            `\nWelcome, Detective ${state.playerName}.`
        )
    );

    await sleep(1000);

    console.log(
        chalk.cyan("\nInitializing investigation...\n")
    );

    await sleep(1500);
}

export default intro;