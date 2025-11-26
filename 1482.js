const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

let index = 0;

while (true) {
    const N = parseInt(lines[index++]);
    
    if (N === 0) break;
    
    const visitTimes = lines[index++].split(' ').map(Number);
    
    const travelTime = [];
    for (let i = 0; i < N; i++) {
        travelTime.push(lines[index++].split(' ').map(Number));
    }
    
    const MAX_TIME = 420;
    
    let states = [];
    for (let i = 0; i < N; i++) {
        if (visitTimes[i] <= MAX_TIME) {
            states.push((1 << i) * 32 + i);
        }
    }
    
    let times = {};
    for (let i = 0; i < states.length; i++) {
        times[states[i]] = visitTimes[states[i] & 31];
    }
    
    let maxMuseums = states.length > 0 ? 1 : 0;
    
    for (let level = 1; level < N && states.length > 0; level++) {
        const nextStates = [];
        const nextTimes = {};
        
        for (let i = 0; i < states.length; i++) {
            const key = states[i];
            const mask = key >> 5;
            const last = key & 31;
            const time = times[key];
            
            for (let next = 0; next < N; next++) {
                if (mask & (1 << next)) continue;
                
                const newTime = time + travelTime[last][next] + visitTimes[next];
                
                if (newTime <= MAX_TIME) {
                    const newKey = ((mask | (1 << next)) << 5) | next;
                    const existing = nextTimes[newKey];
                    
                    if (existing === undefined || newTime < existing) {
                        if (existing === undefined) {
                            nextStates.push(newKey);
                        }
                        nextTimes[newKey] = newTime;
                    }
                }
            }
        }
        
        if (nextStates.length === 0) break;
        
        maxMuseums = level + 1;
        states = nextStates;
        times = nextTimes;
    }
    
    console.log(maxMuseums);
}


