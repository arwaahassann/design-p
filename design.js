var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Report = /** @class */ (function () {
    function Report(data) {
        this.data = data;
    }
    Report.prototype.generateReport = function () {
        return "Report: ".concat(this.data);
    };
    return Report;
}());
var PDFExporter = /** @class */ (function () {
    function PDFExporter() {
    }
    PDFExporter.prototype.save = function (content) {
        console.log("Saving PDF:", content);
    };
    return PDFExporter;
}());
var Circle = /** @class */ (function () {
    function Circle() {
    }
    Circle.prototype.draw = function () {
        console.log("Draw Circle");
    };
    return Circle;
}());
var Square = /** @class */ (function () {
    function Square() {
    }
    Square.prototype.draw = function () {
        console.log("Draw Square");
    };
    return Square;
}());
var ShapeDrawer = /** @class */ (function () {
    function ShapeDrawer() {
    }
    ShapeDrawer.prototype.draw = function (shape) {
        shape.draw();
    };
    return ShapeDrawer;
}());
///////////////////////
var Vehicle = /** @class */ (function () {
    function Vehicle() {
    }
    return Vehicle;
}());
var EngineVehicle = /** @class */ (function (_super) {
    __extends(EngineVehicle, _super);
    function EngineVehicle() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    EngineVehicle.prototype.startEngine = function () {
        console.log("Engine started");
    };
    return EngineVehicle;
}(Vehicle));
var Car = /** @class */ (function (_super) {
    __extends(Car, _super);
    function Car() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return Car;
}(EngineVehicle));
var Bicycle = /** @class */ (function (_super) {
    __extends(Bicycle, _super);
    function Bicycle() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return Bicycle;
}(Vehicle));
var BasicPrinter = /** @class */ (function () {
    function BasicPrinter() {
    }
    BasicPrinter.prototype.print = function () {
        console.log("Printing...");
    };
    return BasicPrinter;
}());
var FileLogger = /** @class */ (function () {
    function FileLogger() {
    }
    FileLogger.prototype.log = function (msg) {
        console.log("File log:", msg);
    };
    return FileLogger;
}());
var ConsoleLogger = /** @class */ (function () {
    function ConsoleLogger() {
    }
    ConsoleLogger.prototype.log = function (msg) {
        console.log("Console log:", msg);
    };
    return ConsoleLogger;
}());
var App = /** @class */ (function () {
    function App(logger) {
        this.logger = logger;
    }
    App.prototype.run = function () {
        this.logger.log("Running...");
    };
    return App;
}());
//////////////////////
var Config = /** @class */ (function () {
    function Config(settings) {
        if (settings === void 0) { settings = {}; }
        this.settings = settings;
    }
    Config.getInstance = function () {
        if (!Config.instance) {
            Config.instance = new Config();
        }
        return Config.instance;
    };
    return Config;
}());
var EmailNotification = /** @class */ (function () {
    function EmailNotification() {
    }
    EmailNotification.prototype.send = function (msg) {
        console.log("Email:", msg);
    };
    return EmailNotification;
}());
var SMSNotification = /** @class */ (function () {
    function SMSNotification() {
    }
    SMSNotification.prototype.send = function (msg) {
        console.log("SMS:", msg);
    };
    return SMSNotification;
}());
var PushNotification = /** @class */ (function () {
    function PushNotification() {
    }
    PushNotification.prototype.send = function (msg) {
        console.log("Push:", msg);
    };
    return PushNotification;
}());
var NotificationFactory = /** @class */ (function () {
    function NotificationFactory() {
    }
    NotificationFactory.create = function (type) {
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
    };
    return NotificationFactory;
}());
var HTMLBuilder = /** @class */ (function () {
    function HTMLBuilder() {
        this.card = {};
    }
    HTMLBuilder.prototype.setTitle = function (title) {
        this.card.title = title;
        return this;
    };
    HTMLBuilder.prototype.setImage = function (image) {
        this.card.image = image;
        return this;
    };
    HTMLBuilder.prototype.setDescription = function (description) {
        this.card.description = description;
        return this;
    };
    HTMLBuilder.prototype.build = function () {
        return this.card;
    };
    return HTMLBuilder;
}());
