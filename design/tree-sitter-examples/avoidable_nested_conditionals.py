"""
Detects "Avoidable Nested Conditionals": an `if` whose entire body is
just another `if` (both with no elif/else), which could be collapsed
into a single `if a and b:`.

Setup (run locally):
    pip install tree-sitter tree-sitter-python

Usage:
    python avoidable_nested_conditionals.py [path/to/file.py]
"""

import sys
from tree_sitter import Language, Parser
import tree_sitter_python as tspython

PY_LANGUAGE = Language(tspython.language())
parser = Parser(PY_LANGUAGE)


def has_elif_or_else(if_node):
    return any(c.type in ("elif_clause", "else_clause") for c in if_node.children)


def find_avoidable_nesting(source_code: str):
    tree = parser.parse(bytes(source_code, "utf8"))
    findings = []

    def walk(node):
        if node.type == "if_statement" and not has_elif_or_else(node):
            block = node.child_by_field_name("consequence")
            stmts = block.named_children if block else []

            if len(stmts) == 1 and stmts[0].type == "if_statement" and not has_elif_or_else(stmts[0]):
                outer_line = node.start_point[0] + 1
                inner_line = stmts[0].start_point[0] + 1
                findings.append((outer_line, inner_line))

        for child in node.children:
            walk(child)

    walk(tree.root_node)
    return findings


SAMPLE_SMELLY_CODE = """
def can_checkout(user, cart):
    if user.is_logged_in:
        if cart.item_count > 0:
            if cart.has_stock():
                return True
    return False
"""

if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r") as f:
            code = f.read()
    else:
        code = SAMPLE_SMELLY_CODE

    results = find_avoidable_nesting(code)
    if not results:
        print("No avoidable nested conditionals found.")
    for outer_line, inner_line in results:
        print(f"[AVOIDABLE NESTED CONDITIONAL] if at line {outer_line} only wraps if at line {inner_line} - merge with 'and'")
