// REGULAR FUNCTION DECLARATION
function product(a, b) {
  const res = a * b;
  return res;
}

const x = product(2, 5);
console.log(x);
// 10

// FUNCTION EXPRESSION
const mul = function (a, b) {
  return a * b;
};

console.log(mul(3, 4));
// 12
