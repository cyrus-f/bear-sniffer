const Parser = require('tree-sitter')
const Python = require('tree-sitter-python');

const { Query, QueryCursor } = Parser;

const QUERY = `
(if_statement
    condition: (_)
    consequence: (block
    .
    (return_statement (true)))
    alternative: (else_clause (block
    .
    (return_statement (false)))@return))@if
(if_statement
	condition: (_)
    consequence: (block
    .
    (return_statement (false)))
    alternative: (else_clause (block
    .
    (return_statement (true)))@return))@if
(block
(if_statement
	condition: (_)
    consequence: (block
    .
    (return_statement (true))
    ))@if
    .
    (return_statement (false))@return)
(block
(if_statement
	condition: (_)
    consequence: (block
    .
    (return_statement (false))
    ))@if
    .
    (return_statement (true))@return)
`

const find = (ast) => {
    let query = new Query(Python, QUERY);
    const captures = query.matches(ast);
    var packet = [];
    for (capture of captures) {
        // console.log(capture);

        // disabling for now to test integrating with exsting logic
        packet.push({
            "smellName": "Redundant if statement",
            "severity": "warning", // - set in frontend? captured from where?
            "startPosition": {
                "column": capture.captures[0].node.startPosition.column + 1,
                "row": capture.captures[0].node.startPosition.row + 1
            },
            "endPosition": {
                "column": capture.captures[1].node.endPosition.column + 1,
                "row": capture.captures[1].node.endPosition.row + 1
            },
            "description": "The use of an \"if" +
                (capture.pattern < 2 ? " else" : "") +
                "\" block where the different branches return a boolean is redundant. " +
                "Concider simplifying to `return " +
                (capture.pattern % 2 ? "not (condition)`" : "(condiditon)`")
        });

    }
    // console.log(packet);
    return packet;
}

module.exports = find;
