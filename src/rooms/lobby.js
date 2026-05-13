import chalk from "chalk";
import { select } from "@inquirer/prompts";
import state from "../state.js";

async function lobby() {
    console.clear();

    console.log(
        chalk.blue(`
You enter the NeuroSync lobby.

The lights flicker.
Rain hits the glass walls.
A faint smell of burnt wires fills the air.
`)
    );

    let inLobby = true;

    while (inLobby) {
        const choice = await select({
            message: "What do you want to do?",
            choices: [
                {
                    name: "Inspect blood stain",
                    value: "blood"
                },
                {
                    name: "Inspect broken phone",
                    value: "phone"
                },
                {
                    name: "Take security badge",
                    value: "badge"
                },
                {
                    name: "View collected clues",
                    value: "clues"
                },
                {
                    name: "Leave lobby",
                    value: "leave"
                }
            ]
        });

        switch (choice) {
            case "blood":
                console.log(
                    chalk.red(
                        "\nThe blood appears fresh. Someone was injured recently.\n"
                    )
                );
                break;

            case "phone":
                console.log(
                    chalk.yellow(
                        "\nThe phone screen is shattered. Last outgoing call: Ethan Vale.\n"
                    )
                );
                addClue("Broken Phone");
                break;

            case "badge":
                console.log(
                    chalk.green(
                        "\nYou collected: Security Badge\n"
                    )
                );
                addClue("Security Badge");
                break;

            case "clues":
                console.log(
                    chalk.cyan(
                        `\nCollected Clues: ${
                            state.clues.length
                                ? state.clues.join(", ")
                                : "None"
                        }\n`
                    )
                );
                break;

            case "leave":
                console.log(
                    chalk.magenta(
                        "\nYou leave the lobby and move deeper into NeuroSync...\n"
                    )
                );
                inLobby = false;
                break;
        }
    }
}

function addClue(clue) {
    if (!state.clues.includes(clue)) {
        state.clues.push(clue);
    }
}

export default lobby;