# Adding new smell
Add file to `/src/frontend/vs-code-extension/bear-sniffer/queries/`
 - It must export a function `fn`, such that `fn(ast) => [Smell]`, where `Smell` is an object described as follows:
 ```json
             {
                smellName: NAME,
                severity: LEVEL,
                startPosition: POS,
                endPosition: POS,
                description: DESC
            }

 ```

Where `NAME`, `LEVEL`, `DESC` are strings, and `POS` are objects in the form:
```json
{
    column: number,
    row: number
}
```

Add the line `const moduleName = require('./modulename.js');` to the top of `index.js`
Add `moduleName` to the list that module.exports is assigned to

Add a small description to the project and extention README.md
