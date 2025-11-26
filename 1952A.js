const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

let index = 0;
const [N, M, L] = lines[index++].split(' ').map(Number);
const [i1, j1, k1] = lines[index++].split(' ').map(Number);
const [i2, j2, k2] = lines[index++].split(' ').map(Number);

const moves = [];
const patterns = [
    [0, 1, 2], [0, 2, 1],
    [1, 0, 2], [1, 2, 0],
    [2, 0, 1], [2, 1, 0]
];

for (const pattern of patterns) {
    const [a, b, c] = pattern;
    
    const signsA = a === 0 ? [0] : (a === 1 ? [1, -1] : [2, -2]);
    const signsB = b === 0 ? [0] : (b === 1 ? [1, -1] : [2, -2]);
    const signsC = c === 0 ? [0] : (c === 1 ? [1, -1] : [2, -2]);
    
    for (const sa of signsA) {
        for (const sb of signsB) {
            for (const sc of signsC) {
                moves.push([sa, sb, sc]);
            }
        }
    }
}

const visited = Array(N + 1).fill(null).map(() => 
    Array(M + 1).fill(null).map(() => 
        Array(L + 1).fill(false)
    )
);
const queue = [];
let queueHead = 0;
queue.push([i1, j1, k1, 0]);
visited[i1][j1][k1] = true;

while (queueHead < queue.length) {
    const [i, j, k, movesCount] = queue[queueHead++];
    
    if (i === i2 && j === j2 && k === k2) {
        console.log(movesCount);
        break;
    }
    
    for (const [di, dj, dk] of moves) {
        const ni = i + di;
        const nj = j + dj;
        const nk = k + dk;
        
        if (ni >= 1 && ni <= N && nj >= 1 && nj <= M && nk >= 1 && nk <= L) {
            if (!visited[ni][nj][nk]) {
                visited[ni][nj][nk] = true;
                queue.push([ni, nj, nk, movesCount + 1]);
            }
        }
    }
}

