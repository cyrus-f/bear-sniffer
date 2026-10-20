module.exports = {
    redundantIfReturn: require("../queries/redundantifreturn.js"),
    redundantIndexing: require("../queries/redundantindexing.js"),
    nestedConditionals: require("../queries/nestedconditionals.js"),
    mutableDefaultArgs: require("../queries/mutabledefaultargs.js"),
    broadExceptions: require("../queries/broadexception.js"),
    unnecessaryElse: require("../queries/unnecessary-else.js"),
    builtInNamejhadowing: require("../queries/built-in-name-shadowing.js"),
    broadSwallowedExceptions: require("../queries/broadswallowedexceptions.js"),
    redundantBooleanComparison: require("../queries/redundantbooleancomparison.js"),
    longFunctions: require("../queries/long-functions.js"),
    unusedCode: require("../queries/unusedCode.js"),
};
