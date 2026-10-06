const longFunctions = require('./long-functions.js')
const redundantIfReturn = require('./redundantifreturn.js');
const redundantIndexing = require('./redundantindexing.js');
const nestedConditionals = require('./nestedconditionals.js');
const mutabledefaultargs = require('./mutabledefaultargs.js');
const broadexceptions = require('./broadexception.js');
const unnecessaryelse = require('./unnecessary-else.js');
const builtinnameshadowing = require('./built-in-name-shadowing.js');
const broadSwallowedExceptions = require('./broadswallowedexceptions.js');
const unusedCode = require('./unusedCode.js');
const redundantbooleancomparison = require('./redundantbooleancomparison.js');

module.exports = [
    redundantIfReturn,
    redundantIndexing,
    nestedConditionals,
    mutabledefaultargs,
    broadexceptions,
    unnecessaryelse,
    builtinnameshadowing,
    broadSwallowedExceptions,
    mutabledefaultargs,
    redundantbooleancomparison,
    longFunctions,
    unusedCode
];
