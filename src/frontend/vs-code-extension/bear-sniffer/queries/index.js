module.exports = {
    redundantIfReturn: require("../queries/redundantifreturn.js"),
    redundantIndexing: require("../queries/redundantindexing.js"),
    nestedConditionals: require("../queries/nestedconditionals.js"),
    unnecessaryElse: require("../queries/unnecessary-else.js"),
    builtInNameShadowing: require("../queries/built-in-name-shadowing.js"),
    broadExceptions: require("../queries/broadexception.js"),
    mutableDefaultArgs: require("../queries/mutabledefaultargs.js"),
    redundantBooleanComparison: require("../queries/redundantbooleancomparison.js"),
    longFunctions: require("../queries/long-functions.js"),
    unusedCode: require("../queries/unusedCode.js"),
};
