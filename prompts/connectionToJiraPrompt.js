  //use chatGPT here for prompts like ("Enter your Jira email)


import inquirer from "inquirer";


async function conncectionToJiraPrompt() {
  console.log("-----Enter this fields to connect you jira-----");
  const answers = await inquirer.prompt([
    { name: 'host', message: 'Enter your Jira host (example: your-domain.atlassian.net):', validate: input => input.trim() !== '' },
    { name: 'email', message: 'Enter your Jira email:', validate: input => input.trim() !== '' },
    { name: 'apiToken', message: 'Enter your Jira API token:', validate: input => input.trim() !== '' },
  ]);
  return answers;
}

export default conncectionToJiraPrompt;