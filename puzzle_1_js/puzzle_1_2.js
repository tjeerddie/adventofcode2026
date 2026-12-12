const fs = require('fs');

const numbers = fs.readFileSync('puzzle_1_2.txt', 'utf8').trim().split("\n").map(Number);

const most_common_numbers = {};
numbers.map((num) => {
  most_common_numbers[num] = (most_common_numbers[num] || 0) + 1;
});

const most_common = Object.entries(most_common_numbers).sort((a, b) => b[1] - a[1]);
const least_common = Object.entries(most_common_numbers).sort((a, b) => a[1] - b[1]);
console.log("most_common", most_common);
console.log("least_common", least_common);

const top_3 = most_common.slice(0, 3).map((item) => item[0]);
const top_3_least = least_common.slice(0, 3).map((item) => item[0]);

console.log("top_3", top_3);
console.log("top_3_least", top_3_least);

const times = top_3[0] * top_3[1] * top_3[2];
const times_least = top_3_least[0] * top_3_least[1] * top_3_least[2];

console.log("times", times);
console.log("times_least", times_least);