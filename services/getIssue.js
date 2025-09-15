
//use chatgpt for line 10 and 11

import axios from 'axios';
import getIssuePrompt from '../prompts/getIssuePrompt.js';
import chalk from 'chalk';

async function getIssue(host,email,apiToken) {
  const data = await getIssuePrompt();
  const hostname = host.replace(/^https?:\/\//, '');
  const issueKey = data.issueIDorKey.trim();
  const encodedAuth = Buffer.from(`${email}:${apiToken}`).toString('base64');

  try {
    const response = await axios.get("https://"+hostname+"/rest/api/3/issue/"+issueKey, {
      headers: {
        "Authorization": "Basic "+encodedAuth,
        "Accept": "application/json"
      }
    });

    console.log(chalk.green("---issue details----"));
    console.log("Issue Key: "+response.data.key);
    console.log("Summary: "+response.data.fields.summary);

  } catch (error) {
    if (error.response) {
      console.log(chalk.red("Error:", error.response.status, error.response.data));
    } else if (error.request) {
      console.log(chalk.red("Error: No response received", error.request));
    } else {
      console.error(chalk.red("Error:", error.message));
    }
  }
}

export default getIssue;
