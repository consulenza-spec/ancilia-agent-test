// A minimal build: bundles the greeting into dist/ so the agent has a real build step to run.
const fs = require("node:fs");
const { greet } = require("./index.js");
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/greeting.txt", greet("Rea") + "\n");
console.log("build ok");
