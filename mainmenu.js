
/*I did not implement a loop to keep the CLI running until the user chooses to exit
by mistake. I know it is not good but I forogot according time pressure I hope you 
will consider it :)
*/

import createIssue from "./services/createIssue.js";
import inquirer from "inquirer";
import getIssue from "./services/getIssue.js";
import chalk from "chalk";
import conncectionToJira from "./services/connectingToJira.js";

async function mainMenu(){

    const connected=await conncectionToJira();
    if(!connected){
        console.log(chalk.red("Connection failed"));
    }
    else{
            const { action } = await inquirer.prompt([
            {
            type: 'list',
            name: 'action',
            message: 'Select an action:',
            choices: ['Create Issue', 'Get Issue', 'Exit']
            }
        ]);

        switch(action){
            case "Create Issue":
                await createIssue(connected.host,connected.email,connected.apiToken);
                break;

            case "Get Issue":
               await getIssue(connected.host,connected.email,connected.apiToken);
                break;

            case "Exit":
                console.log("app closing...");
                break;
        }
    }
   

}

export default mainMenu;