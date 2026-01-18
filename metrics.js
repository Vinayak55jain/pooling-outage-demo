const client = require("prom-client");

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const poolActive = new client.Gauge({
  name: "pool_active",
  help: "Active resources in pool",
  labelNames: ["pool"],
});

const poolQueueLength = new client.Gauge({
  name: "pool_queue_length",
  help: "Queue length for pool",
  labelNames: ["pool"],
});

const poolRejections = new client.Counter({
  name: "pool_rejections_total",
  help: "Total rejected requests due to pool saturation",
  labelNames: ["pool"],
});

register.registerMetric(poolActive);
register.registerMetric(poolQueueLength);
register.registerMetric(poolRejections);

module.exports = {
  register,
  poolActive,
  poolQueueLength,
  poolRejections,
};
