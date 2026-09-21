const Parser = require('tree-sitter')
const Python = require('tree-sitter-python');

const { Query, QueryCursor } = Parser;

QUERY = `
(if_statement

	consequence: (block
    	.
    	(if_statement
        !alternative)
        .
    )
    !alternative
)@if
`

function addPacket(start, last, end, packets) {
    packets.push({
        "smellName": "Avoidable Nested Conditionals",
        "severity": "minor",
        "startPosition": start,
        "endPosition": { row: last.row + 1, column: end.column },
        "description": "These nested conditions make the code harder to follow." +
        "Consider combining conditions with and or handling an early exit first"
    });
}

module.exports = (ast) => {
    let query = new Query(Python, QUERY);
    const captures = query.matches(ast);
    var packet = [];
    var prev_start = null;
    var prev_last_start = null;
    var prev_end = null;
    
    for (capture of captures) {
        if (prev_start == null) {
            prev_start = capture.captures[0].node.startPosition;
            prev_last_start = capture.captures[0].node.startPosition;
            prev_end = capture.captures[0].node.endPosition;
        } else if (prev_end.row !=
                   capture.captures[0].node.endPosition.row) {
            addPacket(prev_start, prev_last_start, prev_end, packet);
            prev_start = capture.captures[0].node.startPosition;
            prev_last_start = capture.captures[0].node.startPosition;
            prev_end = capture.captures[0].node.endPosition;            
        } else {
            prev_last_start = capture.captures[0].node.startPosition;
        }
    }
    if (prev_start != null) {
        addPacket(prev_start, prev_last_start, prev_end, packet);
    }
    
    return packet;
}
