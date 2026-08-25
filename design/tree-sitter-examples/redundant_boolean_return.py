"""
Detects "Redundant Boolean Return": an if/else (or if + trailing return)
that returns True in one branch and False in the other, when the
condition itself could just be returned directly.

Setup (run locally):
    pip install tree-sitter tree-sitter-python

Usage:
    python redundant_boolean_return.py [path/to/file.py]
"""

import sys
from tree_sitter import Language, Parser
import tree_sitter_python as tspython

PY_LANGUAGE = Language(tspython.language())
parser = Parser(PY_LANGUAGE)


def _bool_returned(block_node):
    """If a block is exactly one `return True`/`return False`, give back
    the boolean text ('True'/'False'), else None."""
    stmts = block_node.named_children
    if len(stmts) != 1 or stmts[0].type != "return_statement":
        return None
    value = stmts[0].named_children[0] if stmts[0].named_children else None
    if value and value.type in ("true", "false"):
        return value.text.decode("utf8")
    return None


def find_redundant_boolean_returns(source_code: str):
    tree = parser.parse(bytes(source_code, "utf8"))
    findings = []

    def walk(node):
        if node.type == "if_statement":
            consequence = node.child_by_field_name("consequence")
            then_val = _bool_returned(consequence) if consequence else None

            # tree-sitter-python represents "else:" as a sibling
            # `else_clause` node (not a field on if_statement), so we
            # scan the direct children to find it.
            else_clause = next((c for c in node.children if c.type == "else_clause"), None)
            else_val = None
            if else_clause:
                else_block = next((c for c in else_clause.named_children if c.type == "block"), None)
                else_val = _bool_returned(else_block) if else_block else None
            else:
                # No else: check if a `return False`/`return True` is
                # the very next statement after this if, at the same level.
                parent_block = node.parent
                if parent_block and parent_block.type == "block":
                    siblings = parent_block.named_children
                    idx = siblings.index(node)
                    if idx + 1 < len(siblings) and siblings[idx + 1].type == "return_statement":
                        rv = siblings[idx + 1].named_children
                        if rv and rv[0].type in ("true", "false"):
                            else_val = rv[0].text.decode("utf8")

            if then_val and else_val and then_val != else_val:
                line = node.start_point[0] + 1
                findings.append((line, then_val, else_val))

        for child in node.children:
            walk(child)

    walk(tree.root_node)
    return findings


SAMPLE_SMELLY_CODE = """
def is_even(n):
    if n % 2 == 0:
        return True
    else:
        return False

def is_positive(n):
    if n > 0:
        return True
    return False
"""

if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r") as f:
            code = f.read()
    else:
        code = SAMPLE_SMELLY_CODE

    results = find_redundant_boolean_returns(code)
    if not results:
        print("No redundant boolean returns found.")
    for line, then_val, else_val in results:
        print(f"[REDUNDANT BOOLEAN RETURN] at line {line}: returns {then_val}/{else_val} instead of the condition")
