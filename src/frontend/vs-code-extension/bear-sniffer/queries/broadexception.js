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
    .)) @pass-only.except_clause

; 2a. bare except
(except_clause
  .
  (block) @catch-all.block
  .) @catch-all.except_clause

; 2b. except BaseException:
(except_clause
  .
  (identifier) @catch-all.exception-name
  .
  (block)
  (#eq? @catch-all.exception-name "BaseException")) @catch-all.except_clause

; 2c. except BaseException as e:
(except_clause
  .
  (as_pattern
    (identifier) @catch-all.exception-name
    alias: (as_pattern_target (identifier) @catch-all.alias))
  .
  (block)
  (#eq? @catch-all.exception-name "BaseException")) @catch-all.except_clause

; 3a. except Exception:
(except_clause
  .
  (identifier) @broad-exception.exception-name
  .
  (block)
  (#eq? @broad-exception.exception-name "Exception")) @broad-exception.except_clause

; 3b. except Exception as e:
(except_clause
  .
  (as_pattern
    (identifier) @broad-exception.exception-name
    alias: (as_pattern_target (identifier) @broad-exception.alias))
  .
  (block)
  (#eq? @broad-exception.exception-name "Exception")) @broad-exception.except_clause`;

    let issues = [];
    const query = new Query(Python, QUERY);
    const captures = query.captures(rootNode);
    for (const capture of captures) {
        if (!capture.name.includes("except_clause")) {
            continue;
        }
        const node = capture.node;

        let description = "";
        let smellName = "";
        if (capture.name.includes("pass-only")) {
            smellName = "Ignored Exception";
            description = "This handler silently ignores an exception. Consider handling the failure explicitly, or let the exception propagate.";
        } else if (capture.name.includes("catch-all")) {
            smellName = "Catch-all Exception";
            description = "This handler catches all exceptions, including attempts to stop the program. Consider catching specific expected exceptions.";
        } else if (capture.name.includes("broad-exception")) {
            smellName = "Broad Exception";
            description = "This handler catches a broad range of errors and may hide bugs. Consider catching the specific exceptions you expect."
        }

        issues.push({
            smellName: smellName,
            severity: "Major",
            startPosition: {
                column: node.startPosition.column,
                row: node.startPosition.row
            },
            endPosition: {
                column: node.endPosition.column,
                row: node.endPosition.row
            },
            description: description

        });
    }

    return issues;
}

module.exports = find;
