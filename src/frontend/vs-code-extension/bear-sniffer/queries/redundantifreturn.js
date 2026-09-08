const Parser = require('tree-sitter')
const Python = require('tree-sitter-python');

const SMELL_ID_OFFSET = 0;

const { Query, QueryCursor } = Parser;

const QUERY = [`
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
`]

const find = (ast) => {
    let query = new Query(Python, QUERY[0]);
    const captures = query.matches(ast);
    var packet = [];
    for (capture of captures) {
        console.log(capture);

        // disabling for now to test integrating with exsting logic
        //packet.push({
        //    "smellID": SMELL_ID_OFFSET + (capture.pattern % 2),
        //    // "severity": - set in frontend? captured from where?
        //    "line_number_start": capture.captures[0].node.startPosition.row + 1,
        //    "line_number_end": capture.captures[1].node.endPosition.row + 1,
        //    "description": "The use of an \"if" +
        //        (capture.pattern < 2 ? " else" : "") +
        //        "\" block where the different branches return a boolean is redundant. " +
        //        "Concider simplifying to `return " +
        //        (capture.pattern % 2 ? "not (condition)`" : "(condiditon)`")
        //});

        const message = "The use of an \"if" +
                (capture.pattern < 2 ? " else" : "") +
                "\" block where the different branches return a boolean is redundant. " +
                "Concider simplifying to `return " +
                (capture.pattern % 2 ? "not (condition)`" : "(condiditon)`");

        // {{ line: number, message: string, suggestion: string, severity: string }[]} smells
        packet.push({
            "line": capture.captures[0].node.startPosition.row + 1,
            "message": message,
            "suggesting": "figure it out 4head", 
            "severity": "warning"
        })
    }
    console.log(packet);
    return packet;
}

/*
def find(ast: ts.Tree, language: ts.Language, problem_system: ps.ProblemSystem):
    for (i, queryString) in enumerate(QUERY):
        query = ts.Query(language, queryString)
        query_cursor = ts.QueryCursor(query)
        
        matches = query_cursor.matches(ast.root_node)

        for match in matches:
            position = (match[1]["if"][0].start_point[0] + 1, match[1]["return"][0].end_point[0] + 1)
            problem_system.add_error(i % 2, position)
    return 
*/

module.exports = find;
