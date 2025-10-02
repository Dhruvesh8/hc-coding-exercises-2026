interface Observer {
  update(msg: string): void;
}
class WeatherStation {
  private observers: Observer[] = [];
  addObserver(o: Observer) { this.observers.push(o); }
  notifyObservers(msg: string) { this.observers.forEach(o => o.update(msg)); }
}
class PhoneDisplay implements Observer {
  update(msg: string) { console.log("Phone:", msg); }
}
class TVDisplay implements Observer {
  update(msg: string) { console.log("TV:", msg); }
}
const ws = new WeatherStation();
ws.addObserver(new PhoneDisplay());
ws.addObserver(new TVDisplay());
ws.notifyObservers("It’s sunny today!");
