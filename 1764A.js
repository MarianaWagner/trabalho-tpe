const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

let index = 0;

function find(p, x) {
    if (p[x] !== x) {
        p[x] = find(p, p[x]);
    }
    return p[x];
}

function union(p, r, x, y) {
    const px = find(p, x);
    const py = find(p, y);
    
    if (px === py) return false;
    
    if (r[px] < r[py]) {
        p[px] = py;
    } else if (r[px] > r[py]) {
        p[py] = px;
    } else {
        p[py] = px;
        r[px]++;
    }
    
    return true;
}

while (index < lines.length) {
    const [M, N] = lines[index++].split(' ').map(Number);
    
    if (M === 0 && N === 0) break;
    
    const edges = [];
    
    for (let i = 0; i < N; i++) {
        const [X, Y, Z] = lines[index++].split(' ').map(Number);
        edges.push({ u: X, v: Y, weight: Z });
    }
    
    edges.sort((a, b) => a.weight - b.weight);
    
    const parent = Array(M).fill(0).map((_, i) => i);
    const rank = Array(M).fill(0);
    
    let mstSum = 0;
    let edgesUsed = 0;
    
    for (let i = 0; i < edges.length && edgesUsed < M - 1; i++) {
        const { u, v, weight } = edges[i];
        if (union(parent, rank, u, v)) {
            mstSum += weight;
            edgesUsed++;
        }
    }
    
    console.log(mstSum);
}

