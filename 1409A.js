const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

let index = 0;

while (true) {
    const [M, N, G, K] = lines[index++].split(' ').map(Number);
    
    if (M === 0 && N === 0 && G === 0 && K === 0) {
        break;
    }
    
    const spells = [];
    for (let i = 0; i < M; i++) {
        const [mana, damage] = lines[index++].split(' ').map(Number);
        spells.push({ mana, damage });
    }
    
    const graph = Array(N + 1).fill(null).map(() => []);
    for (let i = 0; i < G; i++) {
        const [A, B] = lines[index++].split(' ').map(Number);
        graph[A].push(B);
        graph[B].push(A);
    }
    
    const monsters = Array(N + 1).fill(null).map(() => []);
    for (let i = 0; i < K; i++) {
        const [salon, hp] = lines[index++].split(' ').map(Number);
        monsters[salon].push(hp);
    }
    
    const maxHP = 1000;
    const minMana = Array(maxHP + 1).fill(Infinity);
    minMana[0] = 0;
    
    for (let hp = 1; hp <= maxHP; hp++) {
        for (const spell of spells) {
            const remainingHP = Math.max(0, hp - spell.damage);
            minMana[hp] = Math.min(minMana[hp], spell.mana + minMana[remainingHP]);
        }
    }
    
    const salonCost = Array(N + 1).fill(0);
    for (let i = 1; i <= N; i++) {
        for (const hp of monsters[i]) {
            salonCost[i] += minMana[hp];
        }
    }
    
    const dist = Array(N + 1).fill(Infinity);
    const visited = Array(N + 1).fill(false);
    const pq = [];
    
    dist[1] = salonCost[1];
    pq.push([dist[1], 1]);
    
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
        const [cost, salon] = heapPop(pq);
        
        if (visited[salon]) continue;
        visited[salon] = true;
        
        if (salon === N) {
            break;
        }
        
        for (const neighbor of graph[salon]) {
            const newCost = cost + salonCost[neighbor];
            
            if (!visited[neighbor] && newCost < dist[neighbor]) {
                dist[neighbor] = newCost;
                heapPush(pq, [newCost, neighbor]);
            }
        }
    }
    
    const answer = dist[N];
    console.log(answer === Infinity ? -1 : answer);
}

