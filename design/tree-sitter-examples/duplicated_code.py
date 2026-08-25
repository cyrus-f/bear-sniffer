"""
Detects "Duplicated Code and Logic": two or more functions whose bodies
are structurally identical (same shape of statements/expressions),
ignoring identifier names, so copy-pasted logic gets caught even if
variables were renamed.

Setup (run locally):
    pip install tree-sitter tree-sitter-python

Usage:
    python duplicated_code.py [path/to/file.py]
"""

import sys
from collections import defaultdict
from tree_sitter import Language, Parser
import tree_sitter_python as tspython

PY_LANGUAGE = Language(tspython.language())
parser = Parser(PY_LANGUAGE)


def structural_signature(node):
    """Build a shape-only signature of a subtree: node types, but not
    the literal text of identifiers/values, so `x + y` and `a + b` hash
    the same way. This is the core trick for structural (not textual)
    duplicate detection."""
    if node.type == "identifier":
        return "ID"
    children_sig = ",".join(structural_signature(c) for c in node.named_children)
    return f"{node.type}({children_sig})"


def find_duplicated_functions(source_code: str, min_statements=3):
    tree = parser.parse(bytes(source_code, "utf8"))
    signatures = defaultdict(list)

    def walk(node):
        if node.type == "function_definition":
            body = node.child_by_field_name("body")
            if body and len(body.named_children) >= min_statements:
                sig = structural_signature(body)
                name_node = node.child_by_field_name("name")
                name = name_node.text.decode("utf8") if name_node else "<unknown>"
                line = node.start_point[0] + 1
                signatures[sig].append((name, line))

        for child in node.children:
            walk(child)

    walk(tree.root_node)
    return {sig: locs for sig, locs in signatures.items() if len(locs) > 1}


SAMPLE_SMELLY_CODE = """
def total_price_usd(items):
    total = 0
    for item in items:
        total += item.price
    return total

def total_weight_kg(parcels):
    total = 0
    for parcel in parcels:
        total += parcel.price
    return total

def average(values):
    return sum(values) / len(values)
"""

if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r") as f:
            code = f.read()
    else:
        code = SAMPLE_SMELLY_CODE

    groups = find_duplicated_functions(code)
    if not groups:
        print("No duplicated function bodies found.")
    for sig, locs in groups.items():
        names = ", ".join(f"'{n}' (line {l})" for n, l in locs)
        print(f"[DUPLICATED CODE] identical logic in: {names}")
