
  //use chatGPT here for prompts like ("Enter your Jira email)

import inquirer from "inquirer";

async function createIssuePrompt() {
  const answers = await inquirer.prompt([
    { name: 'projectKey', message: 'Enter project key:', validate: input => input.trim() !== '' },
    { name: 'summary', message: 'Enter issue summary:', validate: input => input.trim() !== '' },
    { name: 'description', message: 'Enter issue description:', validate: input => input.trim() !== '' },
    {
      type: 'list',
      name: 'issueType',
      message: 'Select issue type:',
      choices: ['Task', 'Bug', 'Story'],
      default: 'Task'
    }
  ]);
  return answers;
}

export default createIssuePrompt;