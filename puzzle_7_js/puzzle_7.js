const fs = require('fs');

const cordinates = fs.readFileSync('data.txt', 'utf8').trim().split("\n");

const cordinate_mapping = Object.fromEntries(cordinates.map(c => c.split(" is ")));
const cordinate_mapping_reverse = Object.fromEntries(
  cordinates.filter(c => c.includes(" from "))
    .map(s => {
      const [to, from] = s.split(" from ");
      const [name, change] = to.split(" is ");
      return [from, { name, change }];
    })
);

const toPoint = (s) => s.split(',').map(n => Number(n.trim()));
const toMiddlePoint = (point_1, point_2) => (point_1 + point_2) * 0.5;

const find_cordinate = (name) => {
  if (
    !(name in cordinate_mapping)
    && name in cordinate_mapping_reverse
  ) {
    const { name: other, change } = cordinate_mapping_reverse[name];
    const [change_x, change_y] = toPoint(change);
    const [x, y] = find_cordinate(other);
    return [x - change_x, y - change_y];
  }

  const desc = cordinate_mapping[name];

  let point;

  const from_split = desc.split(" from ");
  const between_split = desc.split("between ");
  if (from_split.length == 2) {
    const [change, next_cordinate] = from_split;
    const [change_x, change_y] = toPoint(change);
    const [x, y] = find_cordinate(next_cordinate);
    point = [x + change_x, y + change_y];
  } else if (between_split.length == 2) {
    const and_split = between_split[1].split(" and ");
    const [a, b] = and_split;
    const [x1, y1] = find_cordinate(a);
    const [x2, y2] = find_cordinate(b);
    point = [toMiddlePoint(x1, x2), toMiddlePoint(y1, y2)];
  } else if (desc.startsWith("at ")) {
    point = toPoint(desc.replace("at", ""));
  } 

  return point;
}

const cordinate = find_cordinate("SHOVEL");
console.log(`${cordinate[0]},${cordinate[1]}`);

const cordinate_x = find_cordinate("X");
console.log(`${cordinate_x[0]},${cordinate_x[1]}`);