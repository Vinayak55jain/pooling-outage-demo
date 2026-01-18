
const {
  poolActive,
  poolQueueLength,
  poolRejections,
} = require("./metrics");

class ThreadPool {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.active = 0;
    this.queue = [];
  }

  execute(task) {

    if (this.active >= this.size) {
      poolRejections.inc({ pool: this.name });
      poolQueueLength.set({ pool: this.name }, this.queue.length);
      console.log(`[${this.name}] Pool full → REJECT`);
      return;
    }

    this.active++;
    poolActive.set({ pool: this.name }, this.active);

    setTimeout(() => {
      task();
      this.active--;
      poolActive.set({ pool: this.name }, this.active);
    }, 100);
  }
}

module.exports = ThreadPool;
