const arr = [1, 2, 3, 4, 5, 6];

const total = arr.reduce((total, ele) => total + ele);

console.log(total); //21

const alp = ["a", "b", "f", "h", "v", "b", "s", "a", "f", "a"];
const frequency = {};

const mostOcc = alp.reduce((most, ele) => {
  frequency[ele] = (frequency[ele] || 0) + 1;

  return frequency[ele] > (frequency[most] || 0) ? ele : most;
}, "");

console.log(mostOcc); //a
