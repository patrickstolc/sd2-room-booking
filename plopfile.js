import fs from "fs";
import autocompletePrompt from "inquirer-autocomplete-prompt";

// Define the directory to search for modules
const MODULES_DIR = "src/features";

/**
 * Get the list of directories in the MODULES_DIR
 * @param {string} path - The path to the directory to search for modules
 * @returns {string[]} - The list of directories in the MODULES_DIR
 */
const getDirectoryList = (path) => {
  // Check if the path exists
  if (!fs.existsSync(path)) {
    return [];
  }

  return (
    fs
      // Read the directory, and get the list of files and directories
      .readdirSync(path, { withFileTypes: true })
      // Filter the list of files and directories to only include directories
      .filter((file) => file.isDirectory())
      // Map the list of directories to the name of the directory
      .map((file) => file.name)
  );
};

/**
 * The list of directories in the MODULES_DIR
 * @type {string[]}
 */
const moduleList = getDirectoryList(MODULES_DIR);

/**
 * Search the list of directories in the MODULES_DIR
 * @param {string} search - The search term
 * @returns {string[]} - The list of directories in the MODULES_DIR that match the search term
 */
const searchDirectoryList = (search) => {
  // If the search term is empty, return the list of directories in the MODULES_DIR
  if (!search || search.length === 0) {
    return moduleList;
  }
  // Filter the list of directories in the MODULES_DIR to only include directories that match the search term
  return moduleList.filter((file) => file.includes(search));
};

export default function (plop) {
  // Set the default include to include helpers, e.g. case formatting helpers
  plop.setDefaultInclude({ helpers: true });
  // Set the prompt to use the autocomplete prompt
  plop.setPrompt("getGroup", autocompletePrompt);
  // Set the generator to create a new react component

  plop.setGenerator("component", {
    description: "Creating a new react component",
    prompts: [
      // Prompt to select a module from the list of directories in the MODULES_DIR
      {
        type: "getGroup",
        name: "path",
        message: "What module are you adding a component to?",
        source: function (answersSoFar, input) {
          // Search the list of directories in the MODULES_DIR to only include directories that match the search term
          return searchDirectoryList(input);
        },
      },
      {
        type: "input",
        name: "name",
        message: "Component name please",
      },
    ],
    actions: [
      {
        type: "add",
        templateFile: "templates/component.tsx.hbs",
        path: `src/features/{{path}}/components/{{pascalCase name}}.tsx`,
      },
    ],
  });
}
