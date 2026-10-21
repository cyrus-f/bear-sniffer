const Parser = require('tree-sitter')
const Python = require('tree-sitter-python');

const { Query, QueryCursor } = Parser;

const QUERY = `
(try_statement
(except_clause (block
.
(pass_statement))) @try )

(try_statement
(except_clause (block
.
(expression_statement (ellipsis)))) @try )

(try_statement
(except_clause
. (block)) @try )

(try_statement
(except_clause
(as_pattern (identifier) @exp (#eq? @exp "BaseException"))) @try )

(try_statement
(except_clause
(identifier)@exp (#eq? @exp "BaseException")) @try )

(try_statement
(except_clause
(as_pattern (identifier) @exp (#eq? @exp "Exception"))) @try )

(try_statement
(except_clause
(identifier)@exp (#eq? @exp "Exception")) @try )
`

const names = ["Swallowed Exception", "Broad Exception", "Broad Exception"];
const desc = [
    "This handler silently ignores an exception. Consider handling the failure explicitly, or let the exception propagate.",
    "This handler catches all exceptions, including attempts to stop the program. Consider catching specific expected exceptions.",
    "This handler catches a broad range of errors and may hide bugs. Consider catching the specific exceptions you expect."
];

module.exports = (ast) => {
    let query = new Query(Python, QUERY);
    const captures = query.matches(ast);
    var packet = [];
    var seen = [];
    var qcase;
    var index;
    for (capture of captures) {
        if (capture.pattern < 2) {
            qcase = 0;
        } else if (capture.pattern < 5) {
            qcase = 1;
        } else {
            qcase = 2;
        }

        index = seen.findIndex((node) =>
            node.row == capture.captures[0].node.startPosition.row &&
            node.column == capture.captures[0].node.startPosition.column);
        if (index == -1) {
            packet.push({
                "smellName": names[qcase],
                "severity": "major",
                "startPosition": capture.captures[0].node.startPosition,
                "endPosition": capture.captures[0].node.endPosition,
                "description": desc[qcase],
            });
            seen.push(capture.captures[0].node.startPosition);
        } else if (qcase == 0) {
            packet[index] = {
                "smellName": names[qcase],
                "severity": "major",
                "startPosition": capture.captures[0].node.startPosition,
                "endPosition": capture.captures[0].node.endPosition,
                "description": desc[qcase],
            };
        }
    }
    return packet;
}
