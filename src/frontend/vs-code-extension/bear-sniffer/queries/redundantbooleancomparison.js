const Parser = require('tree-sitter')
const Python = require('tree-sitter-python');

const { Query, QueryCursor } = Parser;

const QUERY = `
(comparison_operator)  @comp
`

function bin_comparisonp(node) {
    const bools = [ 'true', 'false' ];
    return node.childCount == 3 &&
        (bools.includes(node.child(0).type) ||
         bools.includes(node.child(2).type));
}

const find = (ast) => {
    let query = new Query(Python, QUERY);
    const captures = query.matches(ast);
    var packet = [];
    for (const capture of captures) {
        const node = capture.captures[0].node;
        if (!bin_comparisonp(node)) {
            continue;
        }
        // console.log(capture);

        // disabling for now to test integrating with exsting logic
        packet.push({
            "smellName": "Redundant comparison against boolean",
            "severity": "minor",
            "startPosition": node.startPosition,
            "endPosition": node.endPosition,
            "description": "Redundant comparison against a boolean expresion. " +
                "Consider removing the comparison and negating the result if necessary."
        });

    }
    // console.log(packet);
    return packet;
}

module.exports = find;
