"""
Detects "Unused / Dead Code": statements that appear after a
return/raise/break/continue within the same block, which can never
execute.

Setup (run locally):
    pip install tree-sitter tree-sitter-python

Usage:
    python dead_code.py [path/to/file.py]
"""

import sys
from tree_sitter import Language, Parser
import tree_sitter_python as tspython

PY_LANGUAGE = Language(tspython.language())
parser = Parser(PY_LANGUAGE)

TERMINATOR_TYPES = {"return_statement", "raise_statement", "break_statement", "continue_statement"}


def find_dead_code(source_code: str):
    tree = parser.parse(bytes(source_code, "utf8"))
    findings = []

    def walk(node):
        # A `block` node is the body of any if/for/while/function/etc.
        # Its named_children are the statements in execution order, so
        # once we see a terminator, everything after it in that same
        # list is unreachable.
        if node.type == "block":
            stmts = node.named_children
            for i, stmt in enumerate(stmts):
                if stmt.type in TERMINATOR_TYPES and i + 1 < len(stmts):
                    for dead_stmt in stmts[i + 1:]:
                        line = dead_stmt.start_point[0] + 1
                        findings.append((line, dead_stmt.type, stmt.type))
                    break

        for child in node.children:
            walk(child)

    walk(tree.root_node)
    return findings


SAMPLE_SMELLY_CODE = """
def get_status(code):
    if code == 200:
        return "ok"
        print("this never runs")
    return "error"

def loop_example(items):
    for item in items:
        if item is None:
            continue
            log("skipped")
        print(item)
"""

if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r") as f:
            code = f.read()
    else:
        code = SAMPLE_SMELLY_CODE

    results = find_dead_code(code)
    if not results:
        print("No dead code found.")
    for line, stmt_type, after in results:
        print(f"[DEAD CODE] at line {line}: unreachable {stmt_type} after a {after}")
