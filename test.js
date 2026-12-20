const assert = require("node:assert");
const { greet, total } = require("./index.js");
assert.strictEqual(greet("Rea"), "Ciao Rea!");
assert.strictEqual(total([{ price: 2 }, { price: 3 }]), 5);
console.log("tests ok");
