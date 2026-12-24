function sum(a, b) {
  setTimeout(() => {
    const res = a + b;
    display(res);
  }, 3000);
}

// console.log(sum(10, 30));

function display(res) {
  console.log(res);
}

// passing display as a callback function
sum(2, 3);
