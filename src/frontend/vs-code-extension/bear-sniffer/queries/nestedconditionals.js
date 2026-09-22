const Parser = require('tree-sitter');
const Python = require('tree-sitter-python');

const Query = Parser.Query;

function consequenceOnlyContainsIfStatement(ifNode) {
    const consequence = ifNode.childForFieldName("consequence");
    return consequence?.type === "block" &&
            consequence.namedChildCount === 1 &&
            consequence.firstNamedChild.type === "if_statement";
}

function find(rootNode) {
    // using .captures method so must have one capture name so each capture belongs to one query (if
    // statement)
    const QUERY = `
    (if_statement
        !alternative
        consequence: (block) ) @if`;

    let issues = [];
    let chains = [];

    const query = new Query(Python, QUERY);
    const captures = query.captures(rootNode);
    for (const capture of captures) {
        const ifNode = capture.node; 
        if (!consequenceOnlyContainsIfStatement(ifNode)) {
            continue;
        }
        var currentChain = chains.at(-1);
        const isChild = (currentChain !== undefined &&
            ifNode.parent.id === currentChain.endNode.childForFieldName("consequence").id);
        if (isChild) {
            // continue existing chain
            currentChain.numNodes++;
            currentChain.endNode = ifNode;
        } else {
            // create new chain
            chains.push({
                numNodes: 1,
                startNode: ifNode,
                endNode: ifNode
            });
        }
    }

    for (const chain of chains) {
        if (chain.length < 2) {
            continue;
        }

        const start = {
            column: chain.startNode.startPosition.column + 1,
            row: chain.startNode.startPosition.row + 1
        };

        const colon = chain.endNode.children.find(node => node.type === ":");
        const endNode = (colon) ? colon : chain.endNode;
        const end = {
            column: endNode.endPosition.column + 1,
            row: endNode.endPosition.row + 1
        }

        // all values just decided here. not consistent with other places, if is defined elsewhere
        issues.push({
            smellName: "Nested conditionals",
            severity: 1,
            startPosition: start,
            endPosition: end,
            description: "What can I say? You're bad at coding"
        });
    }
    
    return issues;
}

module.exports = find;
