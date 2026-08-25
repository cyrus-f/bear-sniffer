"""
Detects "Unnecessary Global State": functions that use the `global`
statement to mutate module-level variables instead of taking parameters
and returning values.

Setup (run locally):
    pip install tree-sitter tree-sitter-python

Usage:
    python unnecessary_global_state.py [path/to/file.py]
"""

import sys
from tree_sitter import Language, Parser
import tree_sitter_python as tspython

PY_LANGUAGE = Language(tspython.language())
parser = Parser(PY_LANGUAGE)


def find_global_usage(source_code: str):
    tree = parser.parse(bytes(source_code, "utf8"))
    findings = []

    def walk(node, enclosing_function):
        if node.type == "function_definition":
            enclosing_function = node.child_by_field_name("name").text.decode("utf8")

        # `global_statement` is its own node type, produced only by the
        # `global x, y` keyword statement.
        if node.type == "global_statement":
            names = [c.text.decode("utf8") for c in node.named_children]
            line = node.start_point[0] + 1
            findings.append((line, enclosing_function, names))

        for child in node.children:
            walk(child, enclosing_function)

    walk(tree.root_node, None)
    return findings


SAMPLE_SMELLY_CODE = """
counter = 0

def increment():
    global counter
    counter += 1

def reset():
    global counter
    counter = 0
"""

if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r") as f:
            code = f.read()
    else:
        code = SAMPLE_SMELLY_CODE

    results = find_global_usage(code)
    if not results:
        print("No unnecessary global state found.")
    for line, func_name, names in results:
        print(f"[UNNECESSARY GLOBAL STATE] '{func_name}' at line {line} mutates global(s) {names}")
