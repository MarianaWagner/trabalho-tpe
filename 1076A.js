const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

let index = 0;
const T = parseInt(lines[index++]);

for (let t = 0; t < T; t++) {
    const N = parseInt(lines[index++]);
    const [V, A] = lines[index++].split(' ').map(Number);
    
    const graph = Array(V).fill(0).map(() => []);
    const degree = Array(V).fill(0);
    
    for (let i = 0; i < A; i++) {
        const [u, v] = lines[index++].split(' ').map(Number);
        graph[u].push(v);
        graph[v].push(u);
        degree[u]++;
        degree[v]++;
    }
    
    const oddVertices = [];
    for (let i = 0; i < V; i++) {
        if (degree[i] % 2 === 1) {
            oddVertices.push(i);
        }
    }
    
    if (oddVertices.length === 0) {
        console.log(A);
        continue;
    }
    
    const dist = Array(oddVertices.length).fill(0).map(() => 
        Array(oddVertices.length).fill(Infinity)
    );
    
    for (let i = 0; i < oddVertices.length; i++) {
        const start = oddVertices[i];
        const queue = [start];
        const visited = Array(V).fill(false);
        const distance = Array(V).fill(Infinity);
        visited[start] = true;
        distance[start] = 0;
        
        while (queue.length > 0) {
            const u = queue.shift();
            
            for (const v of graph[u]) {
                if (!visited[v]) {
                    visited[v] = true;
                    distance[v] = distance[u] + 1;
                    queue.push(v);
                }
            }
        }
        
        for (let j = 0; j < oddVertices.length; j++) {
            dist[i][j] = distance[oddVertices[j]];
        }
    }
    
    const memo = new Map();
    
    function minMatching(mask) {
        if (mask === 0) return 0;
        if (memo.has(mask)) return memo.get(mask);
        
        let result = Infinity;
        const first = oddVertices.findIndex((_, i) => (mask & (1 << i)) !== 0);
        
        for (let second = first + 1; second < oddVertices.length; second++) {
            if ((mask & (1 << second)) !== 0) {
                const newMask = mask ^ (1 << first) ^ (1 << second);
                result = Math.min(result, dist[first][second] + minMatching(newMask));
            }
        }
        
        memo.set(mask, result);
        return result;
    }
    
    const matchingCost = minMatching((1 << oddVertices.length) - 1);
    console.log(A + matchingCost);
}

