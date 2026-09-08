const Parser = require('tree-sitter');
const Python = require('tree-sitter-python');
const Queries = require('./queries');


const parser = new Parser();
parser.setLanguage(Python);

// From https://github.com/tree-sitter/node-tree-sitter:
// If your source code changes, you can update the syntax tree.
// This is much faster than the first parse.

// Investigate for future implementations

function findErrors(buffer) {
    const tree = parser.parse(buffer);

    var errors = [];
    
    for (lambda of Queries) {
        //errors.push(lambda(tree.rootNode));
        errors.push.apply(errors, lambda(tree.rootNode))
    }

    // tree walking

    return errors;
}


module.exports = { findErrors };