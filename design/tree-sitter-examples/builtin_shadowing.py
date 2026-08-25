"""
Detects "Built-in Name Shadowing": functions, variables, or parameters
named after a Python built-in (e.g. `list`, `id`, `type`, `str`),
which silently hides the built-in for the rest of that scope.

Setup (run locally):
    pip install tree-sitter tree-sitter-python

Usage:
    python builtin_shadowing.py [path/to/file.py]
"""

import sys
import builtins
from tree_sitter import Language, Parser
import tree_sitter_python as tspython

PY_LANGUAGE = Language(tspython.language())
parser = Parser(PY_LANGUAGE)

BUILTIN_NAMES = set(dir(builtins))


def find_shadowing(source_code: str):
    tree = parser.parse(bytes(source_code, "utf8"))
    findings = []

    def flag(name_node, kind):
        name = name_node.text.decode("utf8")
        if name in BUILTIN_NAMES:
            line = name_node.start_point[0] + 1
            findings.append((line, kind, name))

    def walk(node):
        if node.type == "function_definition":
            flag(node.child_by_field_name("name"), "function")
            params_node = node.child_by_field_name("parameters")
            for param in params_node.named_children if params_node else []:
                # A plain parameter is itself an `identifier` node; the
                # richer parameter kinds expose the name via a "name" field.
                if param.type == "identifier":
                    flag(param, "parameter")
                elif param.type in ("default_parameter", "typed_default_parameter", "typed_parameter"):
                    name_field = param.child_by_field_name("name")
                    if name_field:
                        flag(name_field, "parameter")

        if node.type == "assignment":
            target = node.child_by_field_name("left")
            if target and target.type == "identifier":
                flag(target, "variable")

        for child in node.children:
            walk(child)

    walk(tree.root_node)
    return findings


SAMPLE_SMELLY_CODE = """
def list(items):
    return items

def process(input, type):
    id = 42
    str = "hello"
    return id, str, type

def normal(data):
    result = data
    return result
"""

if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r") as f:
            code = f.read()
    else:
        code = SAMPLE_SMELLY_CODE

    results = find_shadowing(code)
    if not results:
        print("No built-in name shadowing found.")
    for line, kind, name in results:
        print(f"[BUILTIN SHADOWING] at line {line}: {kind} '{name}' shadows the built-in '{name}'")
