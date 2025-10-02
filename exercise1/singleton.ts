class Logger {
  private static instance: Logger;
  private constructor() {}
  static getInstance(): Logger {
    if (!Logger.instance) Logger.instance = new Logger();
    return Logger.instance;
  }
  log(msg: string) { console.log("LOG:", msg); }
}

const l1 = Logger.getInstance();
const l2 = Logger.getInstance();
l1.log("Singleton works!");
console.log(l1 === l2); // true
