const _ = require("lodash");
exports.greet = (name) => _.template("Ciao <%= name %>!")({ name });
exports.total = (items) => _.sumBy(items, "price");
