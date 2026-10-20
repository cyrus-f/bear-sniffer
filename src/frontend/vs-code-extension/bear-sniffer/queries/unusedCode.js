const Parser = require('tree-sitter')
const Python = require('tree-sitter-python');

const { Query, QueryCursor } = Parser;

const QUERY = `
(block
    [
        (return_statement)
        (break_statement)
        (continue_statement)
        (raise_statement)
    ] @unreachable
    .
    (_) @dead
)
`

module.exports = (ast) => {
    let query = new Query(Python, QUERY);
    const captures = query.matches(ast);
    var packet = [];
    for (capture of captures) {
        // comments aren't code, so skip past them
        let deadNode = capture.captures[1].node;
        while (deadNode && deadNode.type === "comment") {
            deadNode = deadNode.nextSibling;
        }
        if (!deadNode) continue;

        // walk forward to the last statement in the block so the whole
        // dead-code region is highlighted, not just the first line after it
        let lastNode = deadNode;
        for (let node = deadNode.nextSibling; node; node = node.nextSibling) {
            if (node.type !== "comment") lastNode = node;
        }

        packet.push({
            "smellName": "Unused/Dead Code",
            "severity": "minor",
            "startPosition": deadNode.startPosition,
            "endPosition": lastNode.endPosition,
            "description": "This code follows an unconditional return, break, continue, " +
                "or raise statement, so it can never be executed. Consider removing it."
        });
    }
    return packet;
}
