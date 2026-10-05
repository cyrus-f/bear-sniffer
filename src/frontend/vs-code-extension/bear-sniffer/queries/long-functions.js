const Parser = require('tree-sitter')
const Python = require('tree-sitter-python');

const { Query, QueryCursor } = Parser;

const QUERY = `
(function_definition)@def
`

const MAXLEN = 50

module.exports = (ast) => {
    let query = new Query(Python, QUERY);
    const captures = query.matches(ast);
    var packet = [];
    for (capture of captures) {
        const node = capture.captures[0].node
        const length = node.endPosition.row - node.startPosition.row
        if (length > MAXLEN) {
            packet.push({
                "smellName": "Poor Decomposition",
                "severity": "minor",
                "startPosition": node.startPosition,
                "endPosition": node.endPosition,
                "description": "This function contains " + length + " lines, " +
                    "exceeding the configured limit of 50. Consider moving " +
                    "separate tasks into smaller functions."
            });
        }

    }
    // console.log(packet);
    return packet;
}
