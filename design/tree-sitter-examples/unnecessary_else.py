"""
Detects "Unnecessary Else": an `else:` block following an `if` whose
body always exits the function/loop (ends in return/raise/break/
continue), so the else's indentation is not actually needed.

Setup (run locally):
    pip install tree-sitter tree-sitter-python

Usage:
    python unnecessary_else.py [path/to/file.py]
"""

import sys
from tree_sitter import Language, Parser
import tree_sitter_python as tspython

PY_LANGUAGE = Language(tspython.language())
parser = Parser(PY_LANGUAGE)

TERMINATOR_TYPES = {"return_statement", "raise_statement", "break_statement", "continue_statement"}


def block_always_exits(block_node):
    stmts = block_node.named_children
    return bool(stmts) and stmts[-1].type in TERMINATOR_TYPES


def find_unnecessary_else(source_code: str):
    tree = parser.parse(bytes(source_code, "utf8"))
    findings = []

    def walk(node):
        if node.type == "if_statement":
            consequence = node.child_by_field_name("consequence")
            else_clause = next((c for c in node.children if c.type == "else_clause"), None)

            if consequence and else_clause and block_always_exits(consequence):
                line = node.start_point[0] + 1
                findings.append(line)

        for child in node.children:
            walk(child)

    walk(tree.root_node)
    return findings


SAMPLE_SMELLY_CODE = """
def classify(n):
    if n < 0:
        return "negative"
    else:
        return "non-negative"

def find_first(items, target):
    for item in items:
        if item == target:
            return item
    return None
"""

if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r") as f:
            code = f.read()
    else:
        code = SAMPLE_SMELLY_CODE

    results = find_unnecessary_else(code)
    if not results:
        print("No unnecessary else blocks found.")
    for line in results:
        print(f"[UNNECESSARY ELSE] at line {line}: if-branch always exits, so 'else' can be dedented")
