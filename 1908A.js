const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

let index = 0;
const [N, K] = lines[index++].split(' ').map(Number);

const linesByCampus = Array(N + 1).fill(null).map(() => []);
const campusSets = [];

for (let i = 0; i < K; i++) {
    const parts = lines[index++].split(' ').map(Number);
    const lineLength = parts[0];
    const campuses = parts.slice(1);
    
    campusSets.push(new Set(campuses));
    
    for (let j = 0; j < campuses.length; j++) {
        linesByCampus[campuses[j]].push(i);
    }
}

const dist = Array(N + 1).fill(Infinity);
const usedLines = Array(K).fill(false);
const queue = [];

dist[1] = 0;
queue.push(1);

while (queue.length > 0) {
    const current = queue.shift();
    
    if (current === N) break;
    
    for (const lineId of linesByCampus[current]) {
        if (usedLines[lineId]) continue;
        usedLines[lineId] = true;
        
        for (const campus of campusSets[lineId]) {
            if (dist[campus] === Infinity) {
                dist[campus] = dist[current] + 1;
                queue.push(campus);
            }
        }
    }
}

console.log(dist[N]);

