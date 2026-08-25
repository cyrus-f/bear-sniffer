"""
Detects "Mutable Default Arguments": function parameters whose default
value is a list, dict, or set literal - a classic Python pitfall since
the default is created once and shared across all calls.

Setup (run locally):
    pip install tree-sitter tree-sitter-python

Usage:
    python mutable_default_arguments.py [path/to/file.py]
"""

import sys
from tree_sitter import Language, Parser
import tree_sitter_python as tspython

PY_LANGUAGE = Language(tspython.language())
parser = Parser(PY_LANGUAGE)

MUTABLE_LITERAL_TYPES = {"list", "dictionary", "set"}


def find_mutable_defaults(source_code: str):
    tree = parser.parse(bytes(source_code, "utf8"))
    findings = []

    def walk(node):
        if node.type == "function_definition":
            fname = node.child_by_field_name("name").text.decode("utf8")
            params_node = node.child_by_field_name("parameters")
            for param in params_node.named_children if params_node else []:
                # Both `default_parameter` (x=[]) and
                # `typed_default_parameter` (x: list = []) expose the
                # default value through the "value" field.
                if param.type in ("default_parameter", "typed_default_parameter"):
                    value = param.child_by_field_name("value")
                    if value is not None and value.type in MUTABLE_LITERAL_TYPES:
                        pname = param.child_by_field_name("name").text.decode("utf8")
                        line = param.start_point[0] + 1
                        findings.append((line, fname, pname, value.type))

        for child in node.children:
            walk(child)

    walk(tree.root_node)
    return findings


SAMPLE_SMELLY_CODE = """
def add_item(item, items=[]):
    items.append(item)
    return items

def configure(options={}):
    return options

def safe(item, items=None):
    items = items or []
    items.append(item)
    return items
"""

if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r") as f:
            code = f.read()
    else:
        code = SAMPLE_SMELLY_CODE

    results = find_mutable_defaults(code)
    if not results:
        print("No mutable default arguments found.")
    for line, fname, pname, kind in results:
        print(f"[MUTABLE DEFAULT ARGUMENT] '{fname}' at line {line}: param '{pname}' defaults to a {kind}")
