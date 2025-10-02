import * as readline from "readline";

class Task {
  completed = false;
  constructor(
    public description: string,
    public start: string,
    public end: string,
    public priority: string
  ) {}
  toString() {
    return `${this.start}-${this.end}: ${this.description} [${this.priority}]` +
      (this.completed ? " (Done)" : "");
  }
}

class TaskFactory {
  createTask(desc: string, start: string, end: string, priority: string): Task {
    return new Task(desc, start, end, priority);
  }
}

interface Observer {
  notifyConflict(msg: string): void;
}

class ConflictNotifier implements Observer {
  notifyConflict(msg: string) { console.log("ALERT:", msg); }
}

class ScheduleManager {
  private static instance: ScheduleManager;
  private tasks: Task[] = [];
  private observers: Observer[] = [];
  private constructor() {}
  static getInstance(): ScheduleManager {
    if (!ScheduleManager.instance) ScheduleManager.instance = new ScheduleManager();
    return ScheduleManager.instance;
  }
  addObserver(o: Observer) { this.observers.push(o); }

  addTask(task: Task) {
    for (const t of this.tasks) {
      if (task.start < t.end && task.end > t.start) {
        this.observers.forEach(o => o.notifyConflict(`Task conflicts with "${t.description}"`));
        return;
      }
    }
    this.tasks.push(task);
    this.tasks.sort((a, b) => a.start.localeCompare(b.start));
    console.log(`Task "${task.description}" added successfully.`);
  }

  removeTask(desc: string) {
    const idx = this.tasks.findIndex(t => t.description === desc);
    if (idx >= 0) {
      this.tasks.splice(idx, 1);
      console.log("Task removed successfully.");
    } else {
      console.log("Error: Task not found.");
    }
  }

  viewTasks() {
    if (this.tasks.length === 0) {
      console.log("No tasks scheduled.");
      return;
    }
    this.tasks.forEach(t => console.log(t.toString()));
  }
}

// Console UI
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const manager = ScheduleManager.getInstance();
manager.addObserver(new ConflictNotifier());
const factory = new TaskFactory();

function menu() {
  console.log("\n1. Add Task\n2. Remove Task\n3. View Tasks\n4. Exit");
  rl.question("Choose: ", (ans: string) => {
    switch (ans) {
      case "1":
        rl.question("Description: ", d => {
          rl.question("Start (HH:MM): ", s => {
            rl.question("End (HH:MM): ", e => {
              rl.question("Priority: ", p => {
                manager.addTask(factory.createTask(d, s, e, p));
                menu();
              });
            });
          });
        });
        break;
      case "2":
        rl.question("Task to remove: ", r => { manager.removeTask(r); menu(); });
        break;
      case "3":
        manager.viewTasks(); menu(); break;
      case "4":
        rl.close(); break;
      default:
        console.log("Invalid choice"); menu();
    }
  });
}

menu();
