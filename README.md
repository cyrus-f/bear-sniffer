# DECO3801 Team Project Repository - Team 48 The Bears

We have built a code smell detection tool called Bear Sniffer.
It is implemented as a VS Code extension and can be downloaded through this link or through the VS Code application itself:

[marketplace.visualstudio.com/items?itemName=TheBears.bear-sniffer](marketplace.visualstudio.com/items?itemName=TheBears.bear-sniffer)


If building the extension locally you must clone the repo:

`git clone https://github.com/Studio3Build-2026s2/team-48-the-bears.git`

then go into the project directory:

`cd team-48-the-bears/src/frontend/vs-code-extension/bear-sniffer`

install the dependencies:

`npm install`

then install the webview dependencies (as the web UI is a separate node project with separate package json)

`cd webview-ui`

`npm install`

then go back to the project directory by running:

`cd ..`

open vs code:

`code .`

inside vs code open the file `extension.js` and hit F5.

this will run the extension locally in debug mode and open a new vs code window called 'Development Host' which has the extension installed in it. 

in that window you can open a python file and run the extension on it as per the instruction manual on the storepage.


## List of Code smells detected
- Use of if statements when returning a boolean
- Usage of itteration on the length of a list instead of itterators
- Stacking if statements instead of using `and` statements
- Having mutable default arguments for funcitons or classes
- Error handling by catching overly broad exceptions
- Use of an else statement for an if statement that will never fall through
- Overwriting default python names
- Boolean comparison against a constant boolean
- Functions of excessive length
- Dead Code
