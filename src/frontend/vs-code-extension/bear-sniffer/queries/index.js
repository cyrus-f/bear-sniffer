const redundantIfReturn = require('./redundantifreturn.js');
const redundantIndexing = require('./redundantindexing.js');
const nestedConditionals = require('./nestedconditionals.js');
const mutabledefaultargs = require('./mutabledefaultargs.js');
const broadexceptions = require('./broadexception.js');
const unnecessaryelse = require('./unnecessary-else.js');
const builtinnameshadowing = require('./built-in-name-shadowing.js');


module.exports = [
    redundantIfReturn,
    redundantIndexing,
    nestedConditionals,
    mutabledefaultargs,
    broadexceptions,
    unnecessaryelse,
    builtinnameshadowing,
];
