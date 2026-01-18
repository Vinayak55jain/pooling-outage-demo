//SWITCH BETWEEN THE TWO BELOW TO SIMULATE OUTAGE VS SAFE MODE
 const services = require("./services_shared");   // OUTAGE
//const services = require("./services_isolated");   // SAFE

setInterval(() => {
  services.recoService();
  services.authService();
  services.paymentService();
}, 300);
