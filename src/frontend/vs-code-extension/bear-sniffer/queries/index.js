const redundantIfReturn = require('./redundantifreturn.js');
const redundantIndexing = require('./redundantindexing.js');
const nestedConditionals = require('./nestedconditionals.js');


module.exports = [
    redundantIfReturn,
    redundantIndexing,
    nestedConditionals
];
