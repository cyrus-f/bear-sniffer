const redundantIfReturn = require('./redundantifreturn.js');
const redundantIndexing = require('./redundantindexing.js');
const nestedConditionals = require('./nestedconditionals.js');
const mutabledefaultargs = require('./mutabledefaultargs.js');
const broadSwallowedExceptions = require('./broadswallowedexceptions.js');
const unusedCode = require('./unusedCode.js')

module.exports = [
    redundantIfReturn,
    redundantIndexing,
    nestedConditionals,
    mutabledefaultargs,
    broadSwallowedExceptions,
    mutabledefaultargs,
    unusedCode
];
