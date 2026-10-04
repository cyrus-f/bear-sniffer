const Parser = require('tree-sitter');
const Python = require('tree-sitter-python');

const Query = Parser.Query;

function find(rootNode) {
    const QUERY_GLOBAL_ASSIGNMENTS = `
    (module (expression_statement (assignment left: (identifier) @identifier)))`;

    const QUERY_GLOBAL_STATEMENT = `
    (global_statement (identifier) @identifier)`;
}
