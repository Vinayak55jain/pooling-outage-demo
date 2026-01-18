const ThreadPool = require("./threadPool");

module.exports = {
  authPool: new ThreadPool("auth", 2),
  recoPool: new ThreadPool("reco", 1),
  paymentPool: new ThreadPool("payment", 2),
};
