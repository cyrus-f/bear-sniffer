const assert = require("assert");
const fs = require("fs");
const crypto = require("crypto");
const path = require("path");
const Parser = require("tree-sitter");
const Python = require("tree-sitter-python");
const queries = require("../queries");

const tsParser = new Parser();
tsParser.setLanguage(Python);

// To generate the hash for a file, you can use this node command in the terminal
// node -p 'require("crypto").createHash("sha256").update(require("fs")
//    .readFileSync(process.argv[1])).digest("hex")' file.txt
//
// Or create an alias to reduce typing
// alias hashFile="node -p 'require(\"crypto\").createHash(\"sha256\").update(require(\"fs\")
//    .readFileSync(process.argv[1])).digest(\"hex\")'"
// hashFile file.txt

// Rows are 0-based, matching tree-sitter and the webview (which displays row + 1)
const smell = (severity, startRow, endRow) => ({
  severity,
  startPosition: { row: startRow },
  endPosition: { row: endRow },
});

const tests = [
  {
    name: "Redundant If Return",
    query: require("../queries/redundantifreturn.js"),
    testFile: "smelly/redundant_if_return.py",
    testFileHash: "647eadee6dbd3a95a11c8a89b59b3443c377a4a6d40c1d800c7222c70cc90dd8",
    expectedSmells: [smell("minor", 1, 4), smell("minor", 8, 10)],
  },
  {
    name: "Redundant Indexing",
    query: require("../queries/redundantindexing.js"),
    testFile: "smelly/redundant_indexing.py",
    testFileHash: "54f0e5e732fd46bc8ad38657d12324e6a27ccb64bea933316a99419f98fd524a",
    expectedSmells: [smell("minor", 1, 1)],
  },
  {
    name: "Nested Conditionals",
    query: require("../queries/nestedconditionals.js"),
    testFile: "smelly/nested_conditionals.py",
    testFileHash: "8d3ebe76406fcb26caba5e402da9b0696d5c4af74435c2598a6ff433045847e2",
    expectedSmells: [smell("minor", 1, 2)],
  },
  {
    name: "Mutable Default Args",
    query: require("../queries/mutabledefaultargs.js"),
    testFile: "smelly/mutable_default_args.py",
    testFileHash: "bd80aef2698fff5b5ef480979bf22dc82a66b8e363ecac672d1a5416c96768d6",
    expectedSmells: [smell("critical", 0, 0)],
  },
  {
    name: "Broad Exception",
    query: require("../queries/broadexception.js"),
    testFile: "smelly/broad_exception.py",
    testFileHash: "8127f69dcae474a35c5c4a7f6d07c151345dfb677a00bbfdd82ff40413edd3d0",
    expectedSmells: [smell("major", 2, 3)],
  },
  {
    name: "Unnecessary Else",
    query: require("../queries/unnecessary-else.js"),
    testFile: "smelly/unnecessary_else.py",
    testFileHash: "e6fe42b2a7064dd3ae1d0428d980f092862fb3b0cc21e52d833837814336129d",
    expectedSmells: [smell("minor", 3, 4)],
  },
  {
    name: "Built-in Name Shadowing",
    query: require("../queries/built-in-name-shadowing.js"),
    testFile: "smelly/builtin_name_shadowing.py",
    testFileHash: "4ed220ac3b016672e8171b308634aaccd1ef6584a06b19cdb2b2214502b7deaa",
    expectedSmells: [smell("major", 0, 0), smell("major", 4, 4)],
  },
  {
    name: "Broad Swallowed Exceptions",
    query: require("../queries/broadswallowedexceptions.js"),
    testFile: "smelly/broad_swallowed_exceptions.py",
    testFileHash: "15664da7d9b0229462ccc6dff73a07a60640bdbff650c6d4670349c55dc01590",
    expectedSmells: [
      { ...smell("major", 0, 3), smellName: "Swallowed Exception" },
      { ...smell("major", 5, 8), smellName: "Broad Exception" },
    ],
  },
  {
    name: "Redundant Boolean Comparison",
    query: require("../queries/redundantbooleancomparison.js"),
    testFile: "smelly/redundant_boolean_comparison.py",
    testFileHash: "c228cce535fbbdf9f16b08254ff042894b10379d2f16c8ab5e1bdddf1aabacdd",
    expectedSmells: [smell("minor", 1, 1)],
  },
  {
    name: "Long Functions",
    query: require("../queries/long-functions.js"),
    testFile: "smelly/long_functions.py",
    testFileHash: "69167e58a4cfe278b7faece10f8610f15a7a901466d43790b95db6363ce8aea2",
    expectedSmells: [smell("minor", 0, 52)],
  },
  {
    name: "Unused Code",
    query: require("../queries/unusedCode.js"),
    testFile: "smelly/unused_code.py",
    testFileHash: "e85f2fa1082c736d90e6901be6822dbb2278df69466224bdb3895fc8e402a366",
    expectedSmells: [smell("minor", 3, 3), smell("minor", 9, 9)],
  },
];

function hash(string) {
  return crypto.createHash("sha256").update(string).digest("hex");
}

// Severity casing varies between parsers; the frontend lower-cases it (Severity.toSeverity)
function findSmells(query, rootNode) {
  return query(rootNode).map((s) => ({ ...s, severity: s.severity?.toLowerCase() }));
}

// Pairs each expected smell with a distinct found smell that contains all of its
// properties. Returns the expected smells that couldn't be matched (missing) and
// the found smells left over (unexpected).
function matchSmells(expected, found) {
  function isSubset(subset, superset) {
    if (typeof subset !== "object" || subset === null) return subset === superset;
    if (typeof superset !== "object" || superset === null) return false;
    return Object.entries(subset).every(
      ([key, value]) => Object.hasOwn(superset, key) && isSubset(value, superset[key])
    );
  }

  // matchOf[j] = index of the expected smell currently matched to found[j], or -1
  const matchOf = new Array(found.length).fill(-1);

  function tryMatch(i, seen) {
    for (let j = 0; j < found.length; j++) {
      if (seen[j] || !isSubset(expected[i], found[j])) continue;
      seen[j] = true;
      // Take found[j] if it's free, or if its current match can move elsewhere
      if (matchOf[j] === -1 || tryMatch(matchOf[j], seen)) {
        matchOf[j] = i;
        return true;
      }
    }
    return false;
  }

  const missing = expected.filter((_, i) => !tryMatch(i, new Array(found.length).fill(false)));
  const unexpected = found.filter((_, j) => matchOf[j] === -1);

  return { missing, unexpected };
}

const controlHashSha256 = "b50678e73a890381c19462ddebf316109d1119e7339355abda544452a8f2e5f6";
const controlContents = fs.readFileSync(path.join(__dirname, "smelly/control.py"), "utf8");
const controlHash = hash(controlContents);
const controlRootNode = tsParser.parse(controlContents).rootNode;

suite("Backend", () => {
  test("every parser in queries/index.js has a test", () => {
    const untested = Object.values(queries).filter((query) => !tests.some((t) => t.query === query));
    assert.strictEqual(untested.length, 0, `${untested.length} parser(s) without a test`);
  });

  for (const { name, query, testFile, testFileHash, expectedSmells } of tests) {
    suite(name, () => {
      test("smell", () => {
        const testFileContent = fs.readFileSync(path.join(__dirname, testFile), "utf8");
        assert.strictEqual(hash(testFileContent), testFileHash, "unexpected test file hash");

        const rootNode = tsParser.parse(testFileContent).rootNode;
        assert.deepStrictEqual(
          matchSmells(expectedSmells, findSmells(query, rootNode)),
          { missing: [], unexpected: [] },
          "smells did not match expected"
        );
      });

      test("no smell", () => {
        assert.strictEqual(controlHash, controlHashSha256, "unexpected control file hash");
        assert.deepStrictEqual(query(controlRootNode), [], "unexpected smells found");
      });
    });
  }
});
