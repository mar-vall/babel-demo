import { add, multiply } from './math.js';

class Calculator {
  constructor(name) {
    this.name = name;
  }

  showResults() {
    console.log(`${this.name} Results:`);
    console.log(`2 + 3 = ${add(2, 3)}`);
    console.log(`4 × 5 = ${multiply(4, 5)}`);
  }
}

const calc = new Calculator('Babel Demo');
calc.showResults();
