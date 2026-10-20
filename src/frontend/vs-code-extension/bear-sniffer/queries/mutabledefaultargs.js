const Parser = require('tree-sitter')
const Python = require('tree-sitter-python');

const { Query, QueryCursor } = Parser;

const QUERY = `
(default_parameter
	value: (_)@val)@def
`

const validTypes = [
    "integer", "float", "none", "true", "false", "tuple", "string"
];

module.exports = (ast) => {
    let query = new Query(Python, QUERY);
    const captures = query.matches(ast);
    var packet = [];
    for (capture of captures) {
        //console.log(capture.captures[1].node.type);
        if (!validTypes.includes(capture.captures[1].node.type)) {
            packet.push({
                "smellName": "Mutable Default Argument",
                "severity": "critical", // - set in frontend? captured from where?
                "startPosition": capture.captures[0].node.startPosition,
                "endPosition": capture.captures[0].node.endPosition,
                "description": "This mutable default is shared between calls, " +
                    "so changes can affect later calls. Consider using None as the " +
                    "default and creating a fresh value inside the function."
            });
        }

    }
    // console.log(packet);
    return packet;
}
