const { sharedPool } = require("./sharedPools");

function authService() {
  sharedPool.execute(() => {
    console.log("Auth OK");
  });
}

function recoService() {
  sharedPool.execute(() => {
    console.log("Reco SLOW...");
    const start = Date.now();
    while (Date.now() - start < 2000) {} // simulate slowness
  });
}

function paymentService() {
  sharedPool.execute(() => {
    console.log("Payment OK");
  });
}

module.exports = {
  authService,
  recoService,
  paymentService,
};
