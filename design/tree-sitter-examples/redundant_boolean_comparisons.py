"""
Detects "Redundant Boolean Comparisons": comparisons like `x == True`,
`x != False`, `x is True`, instead of just using `x` / `not x`.

Setup (run locally):
    pip install tree-sitter tree-sitter-python

Usage:
    python redundant_boolean_comparisons.py [path/to/file.py]
"""

import sys
from tree_sitter import Language, Parser
import tree_sitter_python as tspython

PY_LANGUAGE = Language(tspython.language())
parser = Parser(PY_LANGUAGE)


def find_redundant_boolean_comparisons(source_code: str):
    tree = parser.parse(bytes(source_code, "utf8"))
    findings = []

    def walk(node):
        if node.type == "comparison_operator":
            # A comparison_operator's children alternate operand, operator
            # token, operand, e.g. [identifier, "==", true]. Operator
            # tokens are anonymous nodes, so named_children skips them
            # and gives us just the operands to inspect.
            operands = node.named_children
            bool_operand = next((o for o in operands if o.type in ("true", "false")), None)
            if bool_operand is not None:
                # Find the operator token text between the operands.
                op_text = next(
                    (c.text.decode("utf8") for c in node.children if c.type in ("==", "!=", "is", "is not")),
                    "?",
                )
                line = node.start_point[0] + 1
                findings.append((line, node.text.decode("utf8"), op_text, bool_operand.text.decode("utf8")))

        for child in node.children:
            walk(child)

    walk(tree.root_node)
    return findings


SAMPLE_SMELLY_CODE = """
def check(flag, done):
    if flag == True:
        return 1
    if done is False:
        return 2
    return 0
"""

if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r") as f:
            code = f.read()
    else:
        code = SAMPLE_SMELLY_CODE

    results = find_redundant_boolean_comparisons(code)
    if not results:
        print("No redundant boolean comparisons found.")
    for line, text, op, bool_val in results:
        print(f"[REDUNDANT BOOLEAN COMPARISON] at line {line}: '{text}' - drop the '{op} {bool_val}'")
