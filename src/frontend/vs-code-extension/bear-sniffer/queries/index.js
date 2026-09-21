const redundantIfReturn = require('./redundantifreturn.js');
const redundantIndexing = require('./redundantindexing.js');
const nestedConditionals = require('./nestedconditionals.js');
const mutabledefaultargs = require('./mutabledefaultargs.js');

module.exports = [
    redundantIfReturn,
    redundantIndexing,
    nestedConditionals
    mutabledefaultargs
];
