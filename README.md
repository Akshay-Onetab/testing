# Calculator Module (Node + Jest)

This repository includes a simple calculator utility with the following functions:

- add(a, b)
- subtract(a, b)
- multiply(a, b)
- divide(a, b) — throws an Error on division by zero

Getting started
- Install dependencies: `npm install`
- Run tests with coverage: `npm test`

Usage example
```js
const { add, subtract, multiply, divide } = require('./src/utils/calculator');
console.log(add(2, 3)); // 5
```

Project layout
- src/utils/calculator.js: implementation
- __tests__/calculator.test.js: Jest unit tests
