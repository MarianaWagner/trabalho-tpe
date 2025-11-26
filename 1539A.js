const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

let index = 0;

while (true) {
    const N = parseInt(lines[index++]);
    
    if (N === 0) break;
    
    const antennas = [];
    for (let i = 0; i < N; i++) {
        const [X, Y, R] = lines[index++].split(' ').map(Number);
        antennas.push({ x: X, y: Y, r: R });
    }
    
    const graph = Array(N).fill(null).map(() => []);
    
    for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
            if (i === j) continue;
            
            const dx = antennas[i].x - antennas[j].x;
            const dy = antennas[i].y - antennas[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance <= antennas[i].r) {
                graph[i].push({ to: j, dist: distance });
            }
        }
    }
    
    const C = parseInt(lines[index++]);
    
    for (let q = 0; q < C; q++) {
        const [A1, A2] = lines[index++].split(' ').map(Number);
        const start = A1 - 1;
        const end = A2 - 1;
        
        const dist = Array(N).fill(Infinity);
        const visited = Array(N).fill(false);
        dist[start] = 0;
        
        const pq = [{ node: start, dist: 0 }];
        
        while (pq.length > 0) {
            let minIdx = 0;
            for (let i = 1; i < pq.length; i++) {
                if (pq[i].dist < pq[minIdx].dist) {
                    minIdx = i;
                }
            }
            
            const { node: u, dist: d } = pq.splice(minIdx, 1)[0];
            
            if (visited[u]) continue;
            visited[u] = true;
            
            if (u === end) break;
            
            for (const edge of graph[u]) {
                const v = edge.to;
                const newDist = d + edge.dist;
                
                if (!visited[v] && newDist < dist[v]) {
                    dist[v] = newDist;
                    pq.push({ node: v, dist: newDist });
                }
            }
        }
        
        if (dist[end] === Infinity) {
            console.log(-1);
        } else {
            console.log(Math.floor(dist[end]));
        }
    }
}

