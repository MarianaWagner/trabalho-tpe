const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

let index = 0;
const [C, V] = lines[index++].split(' ').map(Number);

const graph = Array(C + 1).fill(null).map(() => []);

for (let i = 0; i < V; i++) {
    const [C1, C2, G] = lines[index++].split(' ').map(Number);
    graph[C1].push({ neighbor: C2, cost: G });
    graph[C2].push({ neighbor: C1, cost: G });
}

const dist = Array(C + 1).fill(null).map(() => [Infinity, Infinity]);
const visited = Array(C + 1).fill(null).map(() => [false, false]);

const pq = [];
dist[1][0] = 0;
pq.push([0, 1, 0]);

function heapPush(heap, item) {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
        const parent = Math.floor((i - 1) / 2);
        if (heap[parent][0] <= heap[i][0]) break;
        [heap[parent], heap[i]] = [heap[i], heap[parent]];
        i = parent;
    }
}

function heapPop(heap) {
    if (heap.length === 0) return null;
    if (heap.length === 1) return heap.pop();
    
    const top = heap[0];
    heap[0] = heap.pop();
    let i = 0;
    
    while (true) {
        let smallest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        
        if (left < heap.length && heap[left][0] < heap[smallest][0]) {
            smallest = left;
        }
        if (right < heap.length && heap[right][0] < heap[smallest][0]) {
            smallest = right;
        }
        
        if (smallest === i) break;
        [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
        i = smallest;
    }
    
    return top;
}

while (pq.length > 0) {
    const [cost, city, parity] = heapPop(pq);
    
    if (visited[city][parity]) continue;
    visited[city][parity] = true;
    
    if (city === C && parity === 0) {
        break;
    }
    
    for (const edge of graph[city]) {
        const nextCity = edge.neighbor;
        const nextParity = 1 - parity;
        const newCost = cost + edge.cost;
        
        if (!visited[nextCity][nextParity] && newCost < dist[nextCity][nextParity]) {
            dist[nextCity][nextParity] = newCost;
            heapPush(pq, [newCost, nextCity, nextParity]);
        }
    }
}

const answer = dist[C][0];
console.log(answer === Infinity ? -1 : answer);

