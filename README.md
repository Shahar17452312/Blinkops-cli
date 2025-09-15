# Jira CLI Integration Tool

This project is a command-line application to interact with Jira.  
It allows you to **create** and **fetch** Jira issues directly from the terminal.

---

## Features

- **Get an Issue:** Retrieve and display a specific Jira issue by its ID or key.  
- **Create an Issue:** Add a new Jira issue based on user input (summary, description, type, parent for sub-task).  
- **Interactive CLI:** Navigate options with arrow keys for better usability.  
- **Error Handling:** Validates inputs and handles API errors gracefully.  
- **Color-coded Output:** Uses colors to highlight success and error messages.

---

## Installation and Usage

1. Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).  
2. Copy the project folder to your local machine.  
3. Open a terminal in the project folder.  
4. Run: npm i
5. Run: node index.js

## Dependencies
1. Axios-For sending post and request to jira API.
2. Inquirer-User-friendly library for building interactive command-line interfaces
3. Chalk-For adding colors to console output, making success and failure messages more clear and user-friendly.


