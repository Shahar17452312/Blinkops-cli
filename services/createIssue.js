

//use ai for line 10
import chalk from "chalk";
import createIssuePrompt from "../prompts/createIssuePrompt.js";
import axios from "axios";
async function createIssue(host,email,apiToken) {
  const data = await createIssuePrompt();

  const hostname = host.replace(/^https?:\/\//, '');

  const descriptionADF = {
    type: "doc",
    version: 1,
    content: [
      {
        type: "paragraph",
        content: [
          { type: "text", text: data.description }
        ]
      }
    ]
  };

  const fields = {
    project: { key: data.projectKey },
    summary: data.summary,
    description: descriptionADF,
    issuetype: { name: data.issueType }
  };

  if (data.issueType === 'Sub-task') {
    fields.parent = { key: data.parentKey };
  }

  // --- Authorization Header לפי Jira REST API ---
  const authString = `${email}:${apiToken}`;
  const encodedAuth = Buffer.from(authString).toString('base64');
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Basic ${encodedAuth}`
  };

  try {
    const url = "https://"+hostname+"/rest/api/3/issue";
    const response = await axios.post(url, { fields }, { headers });
    console.log(chalk.green("Issue created successfully!"));
    console.log(response.data);
    console.log('Issue Key:', response.data.key);
    console.log('Issue URL:', `https://${hostname}/browse/${response.data.key}`);
  } catch (error) {
    if (error.response) {
      console.error(chalk.red("Error creating issue:", error.response.status, error.response.data));
    } else {
      console.error(chalk.red('Error:', error.message));
    }
  }
}


export default createIssue;