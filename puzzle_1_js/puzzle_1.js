const fs = require('fs');

const numbers = fs.readFileSync('puzzle_1.txt', 'utf8').trim().trim().split("\n").map(Number);

const most_common_numbers = {};
numbers.map((num) => {
  most_common_numbers[num] = (most_common_numbers[num] || 0) + 1;
});

const most_common = Object.entries(most_common_numbers).sort((a, b) => b[1] - a[1]);
console.log("most_common", most_common);

const top_3 = most_common.slice(0, 3).map((item) => item[0]);

console.log("top_3", top_3);

const times = top_3[0] * top_3[1] * top_3[2];

console.log("times", times);