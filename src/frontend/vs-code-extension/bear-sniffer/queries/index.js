const redundantIfReturn = require('./redundantifreturn.js');
const redundantIndexing = require('./redundantindexing.js');
const avoidableNestedConditionals = require('./avoidablenestedconditionals.js');

module.exports = [
    redundantIfReturn,
    redundantIndexing,
    avoidableNestedConditionals
];
