"""
Detects "Redundant Indexing": looping with `for i in range(len(x)):`
just to index `x[i]`, instead of iterating directly or using enumerate().

Setup (run locally):
    pip install tree-sitter tree-sitter-python

Usage:
    python redundant_indexing.py [path/to/file.py]
"""

import sys
from tree_sitter import Language, Parser
import tree_sitter_python as tspython

PY_LANGUAGE = Language(tspython.language())
parser = Parser(PY_LANGUAGE)


def is_call_to(node, func_name):
    if node.type != "call":
        return False
    fn = node.child_by_field_name("function")
    return fn is not None and fn.type == "identifier" and fn.text.decode("utf8") == func_name


def find_redundant_indexing(source_code: str):
    tree = parser.parse(bytes(source_code, "utf8"))
    findings = []

    def walk(node):
        if node.type == "for_statement":
            # `for i in range(len(x)):` -> the loop's iterable is the
            # "right" field, a call to range(...) whose sole argument
            # is itself a call to len(...).
            iterable = node.child_by_field_name("right")
            if iterable and is_call_to(iterable, "range"):
                args = iterable.child_by_field_name("arguments")
                arg_nodes = args.named_children if args else []
                if len(arg_nodes) == 1 and is_call_to(arg_nodes[0], "len"):
                    loop_var = node.child_by_field_name("left")
                    var_name = loop_var.text.decode("utf8") if loop_var else "?"
                    line = node.start_point[0] + 1
                    findings.append((line, var_name))

        for child in node.children:
            walk(child)

    walk(tree.root_node)
    return findings


SAMPLE_SMELLY_CODE = """
def print_all(items):
    for i in range(len(items)):
        print(items[i])

def print_direct(items):
    for item in items:
        print(item)
"""

if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r") as f:
            code = f.read()
    else:
        code = SAMPLE_SMELLY_CODE

    results = find_redundant_indexing(code)
    if not results:
        print("No redundant indexing found.")
    for line, var_name in results:
        print(f"[REDUNDANT INDEXING] at line {line}: 'range(len(...))' with index var '{var_name}' - use enumerate() or iterate directly")
