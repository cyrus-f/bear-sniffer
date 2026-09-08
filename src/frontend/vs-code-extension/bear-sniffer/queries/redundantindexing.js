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

        const startRows = match.captures.map(c => c.node.startPosition.row);
        const endRows = match.captures.map(c => c.node.endPosition.row);
        const startLine = Math.min(...startRows) + 1; // +1 since rows are 0-indexed
        const endLine = Math.max(...endRows) + 1;

        // disabling for now to test integrating with exsting logic
        //issues.push(
        //    {
        //        smellID: 0,
        //        severity: "warning"
        //        lineNumberStart: startLine,
        //        lineNumberEnd: endLine,
        //        // added to work with existing code that dosen't follow spec. should be removed later
        //        line: startLine,
        //        description: "Instead of writing `for i in range(len(iterator)):` it is better to write `for i,x enumerate(iterator):"
        //    }
        //) 

        // {{ line: number, message: string, suggestion: string, severity: string }[]} smells
        issues.push(
                {
                    line: startLine,
                    message: "Instead of writing `for i in range(len(iterator)):` it is better to write `for i,x enumerate(iterator):",
                    suggestion: "get good",
                    severity: "warning"
                }
        );
    }
        

    return issues;
}

module.exports = find;
