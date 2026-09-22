const Parser = require('tree-sitter')
const Python = require('tree-sitter-python');

const Query = Parser.Query

function find(rootNode) {
    // query needs some work. Currently I think it matches more than it should
    const QUERY = `
    (for_statement
      left: (identifier) @loop_var
      right: (call
        function: (identifier) @outerFunc
        arguments: (argument_list
          (call
            function: (identifier) @innerFunc
          ))))
    `

    let issues = []

    const query = new Query(Python, QUERY);
    const matches = query.matches(rootNode);
    for (const match of matches) {
        const loopVariable = match.captures.find(c => c.name === 'loop_var');
        const outerFunc = match.captures.find(c => c.name === 'outerFunc');
        const innerFunc = match.captures.find(c => c.name === 'innerFunc');


        const isFuncsDefined = (outerFunc && innerFunc);
        const isOuterFuncRange = isFuncsDefined && outerFunc.node.text === 'range'
        const isInnerFuncLen = isFuncsDefined && innerFunc.node.text === 'len'

        if (!(isFuncsDefined && isOuterFuncRange && isInnerFuncLen)){
            continue;
        }

        const startLine = {
            column: match.captures[0].node.startPosition.column + 1,
            row: match.captures[0].node.startPosition.row + 1
        };
        const endLine = {
            column: match.captures[1].node.endPosition.column + 1,
            row: match.captures[1].node.endPosition.row + 1
        };

        // disabling for now to test integrating with exsting logic
        issues.push(
            {
                smellName: "Redundant for loop indexing",
                severity: "warning",
                startPosition: startLine,
                endPosition: endLine,
                // added to work with existing code that dosen't follow spec. should be removed later
                description: "Instead of writing `for i in range(len(iterator)):` it is better to write `for i,x enumerate(iterator):"
            }
        ) 
    }
        

    return issues;
}

module.exports = find;
