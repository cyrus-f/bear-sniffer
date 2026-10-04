const Parser = require('tree-sitter');
const Python = require('tree-sitter-python');

const Query = Parser.Query;


function find(rootNode) {
    const QUERY = `
; pass except
(except_clause
  (block
    .
    (pass_statement) @pass-only.pass
    .)) @pass-only.handler

; 2a. bare except
(except_clause
  .
  (block) @catch-all.block
  .) @catch-all.handler

; 2b. except BaseException:
(except_clause
  .
  (identifier) @catch-all.exception-name
  .
  (block)
  (#eq? @catch-all.exception-name "BaseException")) @catch-all.handler

; 2c. except BaseException as e:
(except_clause
  .
  (as_pattern
    (identifier) @catch-all.exception-name
    alias: (as_pattern_target (identifier) @catch-all.alias))
  .
  (block)
  (#eq? @catch-all.exception-name "BaseException")) @catch-all.handler

; 3a. except Exception:
(except_clause
  .
  (identifier) @broad-exception.exception-name
  .
  (block)
  (#eq? @broad-exception.exception-name "Exception")) @broad-exception.handler

; 3b. except Exception as e:
(except_clause
  .
  (as_pattern
    (identifier) @broad-exception.exception-name
    alias: (as_pattern_target (identifier) @broad-exception.alias))
  .
  (block)
  (#eq? @broad-exception.exception-name "Exception")) @broad-exception.handler`;

    let issues = [];
    const query = new Query(Python, QUERY);
    const captures = query.captures(rootNode);
    for (const capture of captures) {
        if (capture.name !== "except") {
            continue;
        }
        const node = capture.node;

        issues.push({
            smellName: "Broad/Swallowed Exceptions",
            severity: "Major",
            startPosition: {
                column: node.startPosition.column + 1,
                row: node.startPosition.row + 1
            },
            endPosition: {
                column: node.endPosition.column + 1,
                row: node.endPosition.row + 1
            },
            description: "add description here"
        
        });
    }

    return issues;
}

module.exports = find;
