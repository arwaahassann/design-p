class Report {
  constructor(private data: string) {}

  generateReport(): string {
    return `Report: ${this.data}`;
  }
}

class PDFExporter {
  save(content: string): void {
    console.log("Saving PDF:", content);
  }
}
//////////////////////
interface Shape {
  draw(): void;
}

class Circle implements Shape {
  draw(): void {
    console.log("Draw Circle");
  }
}

class Square implements Shape {
  draw(): void {
    console.log("Draw Square");
  }
}

class ShapeDrawer {
  draw(shape: Shape): void {
    shape.draw();
  }
}
///////////////////////
class Vehicle {}

class EngineVehicle extends Vehicle {
  startEngine(): void {
    console.log("Engine started");
  }
}

class Car extends EngineVehicle {}

class Bicycle extends Vehicle {}
///////////////////////
interface IPrinter {
  print(): void;
}

interface IScanner {
  scan(): void;
}

interface IFax {
  fax(): void;
}

class BasicPrinter implements IPrinter {
  print(): void {
    console.log("Printing...");
  }
}
////
interface Logger {
  log(msg: string): void;
}

class FileLogger implements Logger {
  log(msg: string): void {
    console.log("File log:", msg);
  }
}

class ConsoleLogger implements Logger {
  log(msg: string): void {
    console.log("Console log:", msg);
  }
}

class App {
  constructor(private logger: Logger) {}

  run(): void {
    this.logger.log("Running...");
  }
}
//////////////////////
class Config {
  private static instance: Config;

  private constructor(public settings: Record<string, any> = {}) {}

  static getInstance(): Config {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }
}
////////////////////////
interface INotification {
  send(msg: string): void;
}

class EmailNotification implements INotification {
  send(msg: string): void {
    console.log("Email:", msg);
  }
}

class SMSNotification implements INotification {
  send(msg: string): void {
    console.log("SMS:", msg);
  }
}

class PushNotification implements INotification {
  send(msg: string): void {
    console.log("Push:", msg);
  }
}

class NotificationFactory {
  static create(type: string): INotification {
    switch (type) {
      case "email":
        return new EmailNotification();
      case "sms":
        return new SMSNotification();
      case "push":
        return new PushNotification();
      default:
        throw new Error("Invalid type");
    }
  }
}
///////////////////////
type Card = {
  title?: string;
  image?: string;
  description?: string;
};

class HTMLBuilder {
  private card: Card = {};

  setTitle(title: string): this {
    this.card.title = title;
    return this;
  }

  setImage(image: string): this {
    this.card.image = image;
    return this;
  }

  setDescription(description: string): this {
    this.card.description = description;
    return this;
  }

  build(): Card {
    return this.card;
  }
}