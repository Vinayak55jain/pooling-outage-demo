const {
  authPool,
  recoPool,
  paymentPool,
} = require("./isolatedPools");

function authService() {
  authPool.execute(() => {
    console.log("Auth OK");
  });
}

function recoService() {
  recoPool.execute(() => {
    console.log("Reco SLOW...");
    const start = Date.now();
    while (Date.now() - start < 2000) {}
  });
}

function paymentService() {
  paymentPool.execute(() => {
    console.log("Payment OK");
  });
}

module.exports = {
  authService,
  recoService,
  paymentService,
};
