"""
Detects "Long Functions / Poor Decomposition": functions that are too
long by line count AND/OR contain too many top-level statements
(a proxy for doing "too many things").

Setup (run locally):
    pip install tree-sitter tree-sitter-python

Usage:
    python long_functions.py [path/to/file.py]
"""

import sys
from tree_sitter import Language, Parser
import tree_sitter_python as tspython

LINE_THRESHOLD = 20
STATEMENT_THRESHOLD = 12

PY_LANGUAGE = Language(tspython.language())
parser = Parser(PY_LANGUAGE)


def count_statements(node):
    """Recursively count every statement node in a subtree, so nested
    if/for bodies are counted too, not just top-level lines."""
    count = 1 if node.type.endswith("_statement") else 0
    for child in node.named_children:
        count += count_statements(child)
    return count


def find_long_functions(source_code: str):
    tree = parser.parse(bytes(source_code, "utf8"))
    findings = []

    def walk(node):
        if node.type == "function_definition":
            name = node.child_by_field_name("name").text.decode("utf8")
            line = node.start_point[0] + 1
            length = node.end_point[0] - node.start_point[0] + 1
            body = node.child_by_field_name("body")
            stmt_count = count_statements(body) if body else 0

            if length > LINE_THRESHOLD or stmt_count > STATEMENT_THRESHOLD:
                findings.append((name, line, length, stmt_count))

        for child in node.children:
            walk(child)

    walk(tree.root_node)
    return findings


SAMPLE_SMELLY_CODE = """
def handle_request(req):
    if req.method == "GET":
        data = fetch(req.id)
        if data is None:
            return error(404)
        response = format(data)
    elif req.method == "POST":
        validate(req.body)
        record = save(req.body)
        response = format(record)
    elif req.method == "DELETE":
        delete(req.id)
        response = ok()
    else:
        response = error(405)
    log(req, response)
    audit(req)
    return response
"""

if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r") as f:
            code = f.read()
    else:
        code = SAMPLE_SMELLY_CODE

    results = find_long_functions(code)
    if not results:
        print(f"No functions over {LINE_THRESHOLD} lines or {STATEMENT_THRESHOLD} statements found.")
    for name, line, length, stmt_count in results:
        print(f"[LONG FUNCTION] '{name}' at line {line}: {length} lines, {stmt_count} statements")
