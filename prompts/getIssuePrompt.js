

  //use chatGPT here for prompts like ("Enter your Jira email)
import inquirer from "inquirer";
async function getIssuePrompt() {
  const answers = await inquirer.prompt([
    { name: 'projectKey', message: 'Enter project key:', validate: input => input.trim() !== '' },
    {
      name: 'issueIDorKey',
      message: 'Enter issue ID or Key: ',
      validate: input => input.trim() !== '' || 'issue key is required for get issue'
    }
  ]);
  return answers;
}

export default getIssuePrompt;