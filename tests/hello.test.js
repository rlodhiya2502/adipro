"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const hello_1 = require("../src/hello");
test('sayHello returns correct greeting', () => {
    expect((0, hello_1.sayHello)('World')).toBe('Hello, World!');
});
