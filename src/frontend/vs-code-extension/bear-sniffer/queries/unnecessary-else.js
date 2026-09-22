const Parser = require('tree-sitter');
const Python = require('tree-sitter-python');

const Query = Parser.Query;


function find(rootNode) {
    const QUERY = `
[
  (if_statement
    consequence: (block
      [
        (return_statement)
        (break_statement)
        (raise_statement)
        (continue_statement)
      ] @exit_statement)
    alternative: (else_clause) @else)

  (if_statement
    alternative: (elif_clause
      consequence: (block
        [
          (return_statement)
          (break_statement)
          (raise_statement)
          (continue_statement)
        ] @exit_statement))
    alternative: (else_clause) @else)
]`;

    let issues = [];
    const query = new Query(Python, QUERY);
    const matches = query.matches(rootNode);
    for (const match of matches) {
        const exitNode = match.captures.find(c => c.name === "exit_statement").node;
        const elseNode = match.captures.find(c => c.name === "else").node;

        const KEYWORD_MAP = {
            return_statement: "return",
            break_statement: "break",
            raise_statement: "raise",
            continue_statement: "continue",
        };

        issues.push({
            smellName: "Unnecessary Else",
            severity: "Minor",
            startPosition: {
                column: elseNode.startPosition.column + 1,
                row: elseNode.startPosition.row + 1
            },
            endPosition: {
                column: elseNode.endPosition.column + 1,
                row: elseNode.endPosition.row + 1
            },
            description: `The if branch always exits with ${KEYWORD_MAP[exitNode.type]}, so the ` +
                `else adds unnecessary nesting. Consider moving the else body after the if and ` +
                `reduce its indentation`,
        });
    }

    return issues;
}

module.exports = find;
