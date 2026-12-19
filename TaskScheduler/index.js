class TaskScheduler {

  constructor(councurrency) {
    this.councurrency = councurrency
    this.runningTask = 0
    this.__waitingQueue = []
  }
  getNextTask() {
    if (this.runningTask < this.councurrency && this.__waitingQueue.length > 0) {
      const nextTask = this.__waitingQueue.shift()
      nextTask()
    }
  }

  addTask(Task) {
    return (
      new Promise((resolve, reject) => {
        async function __taskRunner() {
          this.runningTask += 1
          try {
            const result = await Task()
            console.log("Result", result);
            resolve(result)
          } catch (error) {
            console.log(`task running is Failed`);
            reject(error)

          }
          finally {
            this.runningTask -= 1
            this.getNextTask()

          }

        }
        if (this.runningTask < this.councurrency) {
          __taskRunner.call(this);
        }
        else {
          this.__waitingQueue.push(__taskRunner.bind(this))
        }
      })
    )

  }
}

const scheduler = new TaskScheduler(3);
scheduler.addTask(
  () => new Promise((res) => setTimeout(() => res('Task 1'), 1000 * 5))
);
scheduler.addTask(
  () => new Promise((res) => setTimeout(() => res('Task 2'), 1000 * 5))
);
scheduler.addTask(
  () => new Promise((res) => setTimeout(() => res('Task 3'), 1000 * 5))
);
scheduler.addTask(
  () => new Promise((res) => setTimeout(() => res('Task 4'), 1000 * 5))
);
