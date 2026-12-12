const fs = require('fs');

const connections = fs.readFileSync('data.txt', 'utf8').trim().split("\n");

const mapping = {}

const addConnection = (number, connection) => {
    if (!mapping[number]) mapping[number] = [];
    if (!mapping[number].includes(connection)) mapping[number].push(connection);
};

connections.forEach((connection) => {
    const [number, connected_str] = connection.split("-");
    const connected_numbers = connected_str.split(",");
    connected_numbers.forEach((c) => {
        addConnection(number, c)
        addConnection(c, number)
    });
});


const furthest_link = (number) => {
    const dist = { [number]: 0 };
    const number_list = [number];
    let max = 0;

    for (let i = 0; i < number_list.length; i++) {
        const number = number_list[i];
        for (const next of mapping[number]) {
            if (dist[next] === undefined) {
                dist[next] = dist[number] + 1;
                if (dist[next] > max) max = dist[next];
                number_list.push(next);
            }
        }
    }

    return max;
}

const stepMapping = {};
Object.keys(mapping).forEach((number) => {
    stepMapping[number] = furthest_link(number);
})

const middle = Object.entries(stepMapping).reduce(
    (lowest, [number, steps]) => (steps < lowest[1] ? [number, steps] : lowest)
);

console.log("middle: ", middle)
