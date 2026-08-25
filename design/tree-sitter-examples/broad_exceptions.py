"""
Detects "Broad / Swallowed Exceptions": bare `except:`, `except
Exception:` / `except BaseException:`, and except blocks whose body is
just `pass` (silently swallowing the error).

Setup (run locally):
    pip install tree-sitter tree-sitter-python

Usage:
    python broad_exceptions.py [path/to/file.py]
"""

import sys
from tree_sitter import Language, Parser
import tree_sitter_python as tspython

PY_LANGUAGE = Language(tspython.language())
parser = Parser(PY_LANGUAGE)

TOO_BROAD_TYPES = {"Exception", "BaseException"}


def find_broad_exceptions(source_code: str):
    tree = parser.parse(bytes(source_code, "utf8"))
    findings = []

    def walk(node):
        if node.type == "except_clause":
            line = node.start_point[0] + 1
            named = node.named_children
            block = next((c for c in named if c.type == "block"), None)
            non_block_named = [c for c in named if c.type != "block"]

            if not non_block_named:
                findings.append((line, "bare except (catches everything)"))
            elif non_block_named[0].type == "identifier" and non_block_named[0].text.decode("utf8") in TOO_BROAD_TYPES:
                caught = non_block_named[0].text.decode("utf8")
                findings.append((line, f"catches broad '{caught}'"))

            if block is not None:
                stmts = block.named_children
                if len(stmts) == 1 and stmts[0].type == "pass_statement":
                    findings.append((line, "swallows the exception (body is just 'pass')"))

        for child in node.children:
            walk(child)

    walk(tree.root_node)
    return findings


SAMPLE_SMELLY_CODE = """
def load(path):
    try:
        return open(path).read()
    except:
        return None

def parse(text):
    try:
        return int(text)
    except Exception:
        pass

def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return 0
"""

if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r") as f:
            code = f.read()
    else:
        code = SAMPLE_SMELLY_CODE

    results = find_broad_exceptions(code)
    if not results:
        print("No broad or swallowed exceptions found.")
    for line, reason in results:
        print(f"[BROAD/SWALLOWED EXCEPTION] at line {line}: {reason}")
