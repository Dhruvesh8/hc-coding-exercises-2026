interface Coffee {
  getDescription(): string;
  cost(): number;
}

class SimpleCoffee implements Coffee {
  getDescription() { return "Simple Coffee"; }
  cost() { return 5; }
}

class MilkDecorator implements Coffee {
  constructor(private coffee: Coffee) {}
  getDescription() { return this.coffee.getDescription() + ", Milk"; }
  cost() { return this.coffee.cost() + 2; }
}
let coffee: Coffee = new SimpleCoffee();
console.log(coffee.getDescription(), "$" + coffee.cost());

coffee = new MilkDecorator(coffee);
console.log(coffee.getDescription(), "$" + coffee.cost());
