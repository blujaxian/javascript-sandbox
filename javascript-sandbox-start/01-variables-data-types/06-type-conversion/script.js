let amount = 'hello';

// change string to number
amount = parseInt(amount);
// amount = +amount;
// amount = Number(amount);

// change number to string
// amount = amount.toString();
// amount = String(amount);

// change string to decimal number
// amount = parseFloat(amount);

// convert number to boolean
// amount = Boolean(amount);
console.log(Math.sqrt(-1)); // NaN
console.log(1 + NaN); // NaN
console.log(undefined + undefined); // NaN
console.log('foo' / 3); // NaN

console.log(amount, typeof amount);
