const ThreadPool = require("./threadPool");
const sharedPool = new ThreadPool("shared", 3);

module.exports = { sharedPool };
