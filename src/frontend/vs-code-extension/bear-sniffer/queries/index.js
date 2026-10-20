const longFunctions = require('./long-functions.js')
const redundantIfReturn = require('./redundantifreturn.js');
const redundantIndexing = require('./redundantindexing.js');
const nestedConditionals = require('./nestedconditionals.js');
const mutabledefaultargs = require('./mutabledefaultargs.js');
const broadExceptions = require('./broadexception.js');
const unnecessaryelse = require('./unnecessary-else.js');
const builtinnameshadowing = require('./built-in-name-shadowing.js');
const broadSwallowedExceptions = require('./broadswallowedexceptions.js');
const unusedCode = require('./unusedCode.js');
const redundantbooleancomparison = require('./redundantbooleancomparison.js');

module.exports = [
    redundantIfReturn,
    redundantIndexing,
    nestedConditionals,
    unnecessaryelse,
    builtinnameshadowing,
    //broadSwallowedExceptions, // duplicate implementation of broadExceptions
    broadExceptions,
    mutabledefaultargs,
    redundantbooleancomparison,
    longFunctions,
    unusedCode
];
