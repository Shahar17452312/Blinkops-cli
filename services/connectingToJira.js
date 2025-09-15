

//use chatGPT to in line 10
import chalk from "chalk";
import conncectionToJiraPrompt from "../prompts/connectionToJiraPrompt.js";
import axios from "axios";

async function conncectionToJira() {
    const data=await conncectionToJiraPrompt();
      const host = data.host.replace(/^https?:\/\//, '');
      const email=data.email;
      const apiToken=data.apiToken;
  const url = "https://"+host+"/rest/api/3/myself";
  const auth = Buffer.from(`${email}:${apiToken}`).toString('base64');
  
  try {
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Basic ${auth}`,
        'Accept': 'application/json'
      }
    });
    console.log(chalk.green("Connection successful"));
    return data;
  } catch (error) {
    console.error(chalk.red('Connection failed:', error.response ? error.response.data : error.message));
    return false;
  }
}

export default conncectionToJira;