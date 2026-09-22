const redundantIfReturn = require('./redundantifreturn.js');
const redundantIndexing = require('./redundantindexing.js');
const avoidableNestedConditionals = require('./avoidablenestedconditionals.js');
const mutabledefaultargs = require('./mutabledefaultargs.js');
const broadSwallowedExceptions = require('./broadswallowedexceptions.js');
const unusedCode = require('./unusedCode.js')

module.exports = [
    redundantIfReturn,
    redundantIndexing,
    avoidableNestedConditionals,
    broadSwallowedExceptions,
    mutabledefaultargs,
    unusedCode
];
