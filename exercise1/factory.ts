interface Shape { draw(): void; }

class Circle implements Shape {
  draw() { console.log("Drawing Circle"); }
}

class Square implements Shape {
  draw() { console.log("Drawing Square"); }
}

class ShapeFactory {
  getShape(type: string): Shape | null {
    if (type === "circle") return new Circle();
    if (type === "square") return new Square();
    return null;
  }
}

const factory = new ShapeFactory();
factory.getShape("circle")?.draw();
factory.getShape("square")?.draw();
