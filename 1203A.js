const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

let index = 0;

while (index < lines.length) {
    const [R, K] = lines[index].split(' ').map(Number);
    index++;
    
    const graph = Array(R + 1).fill(0).map(() => []);
    
    for (let i = 0; i < K; i++) {
        const [A, B] = lines[index].split(' ').map(Number);
        graph[A].push(B);
        graph[B].push(A);
        index++;
    }
    
    const degrees = Array(R + 1).fill(0);
    for (let i = 1; i <= R; i++) {
        degrees[i] = graph[i].length;
    }
    
    let reachable = new Set([0]);
    
    for (let i = 1; i <= R; i++) {
        const newReachable = new Set(reachable);
        
        const reachableArray = Array.from(reachable);
        for (let j = 0; j < reachableArray.length; j++) {
            const sum = reachableArray[j];
            const newSum = sum + degrees[i];
            if (newSum <= K) {
                newReachable.add(newSum);
            }
        }
        
        reachable = newReachable;
        
        if (reachable.has(K)) {
            break;
        }
    }
    
    console.log(reachable.has(K) ? 'S' : 'N');
}
