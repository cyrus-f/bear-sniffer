const Parser = require('tree-sitter');
const Python = require('tree-sitter-python');

const Query = Parser.Query;


function find(rootNode) {
    const QUERY = `
(
  [
    (assignment
      left: (identifier) @name)
    (function_definition
      name: (identifier) @name)
    (class_definition
      name: (identifier) @name)
    (parameters
      (identifier) @name)
    (default_parameter
      name: (identifier) @name)
    (typed_parameter
      (identifier) @name)
    (typed_default_parameter
      name: (identifier) @name)
    (list_splat_pattern
      (identifier) @name)
    (dictionary_splat_pattern
      (identifier) @name)
    (for_statement
      left: (identifier) @name)
    (lambda_parameters
      (identifier) @name)
    (with_item
      (identifier) @name)
    (except_clause
      (identifier) @name)
  ]
  (#match? @name "^(abs|aiter|all|anext|any|ascii|bin|bool|breakpoint|bytearray|bytes|callable|chr|classmethod|compile|complex|copyright|credits|delattr|dict|dir|divmod|enumerate|eval|exec|exit|filter|float|format|frozenset|getattr|globals|hasattr|hash|help|hex|id|input|int|isinstance|issubclass|iter|len|license|list|locals|map|max|memoryview|min|next|object|oct|open|ord|pow|print|property|quit|range|repr|reversed|round|set|setattr|slice|sorted|staticmethod|str|sum|super|tuple|type|vars|zip|True|False|None|NotImplemented|Ellipsis|__debug__|Exception|BaseException|ArithmeticError|AssertionError|AttributeError|BlockingIOError|BrokenPipeError|BufferError|BytesWarning|ChildProcessError|ConnectionAbortedError|ConnectionError|ConnectionRefusedError|ConnectionResetError|DeprecationWarning|EOFError|EnvironmentError|FileExistsError|FileNotFoundError|FloatingPointError|FutureWarning|GeneratorExit|IOError|ImportError|ImportWarning|IndentationError|IndexError|InterruptedError|IsADirectoryError|KeyError|KeyboardInterrupt|LookupError|MemoryError|ModuleNotFoundError|NameError|NotADirectoryError|NotImplementedError|OSError|OverflowError|PendingDeprecationWarning|PermissionError|ProcessLookupError|RecursionError|ReferenceError|ResourceWarning|RuntimeError|RuntimeWarning|StopAsyncIteration|StopIteration|SyntaxError|SyntaxWarning|SystemError|SystemExit|TabError|TimeoutError|TypeError|UnboundLocalError|UnicodeDecodeError|UnicodeEncodeError|UnicodeError|UnicodeTranslateError|UnicodeWarning|UserWarning|ValueError|Warning|ZeroDivisionError)$")
)`;

    let issues = [];
    const query = new Query(Python, QUERY);
    const captures = query.captures(rootNode);
    for (const capture of captures) {
        const node = capture.node;

        issues.push({
            smellName: "Built-in Name Shadowing",
            severity: "Major",
            startPosition: {
                column: node.startPosition.column + 1,
                row: node.startPosition.row + 1
            },
            endPosition: {
                column: node.endPosition.column + 1,
                row: node.endPosition.row + 1
            },
            description: `The name "${node.text}" hides a Python built-in. Choose a different name to avoid` +
            `confusion and accidental use of the wrong value.`
        
        });
    }

    return issues;
}

module.exports = find;
