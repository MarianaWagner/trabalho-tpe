const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

let index = 0;

while (true) {
    const [V, N] = lines[index++].split(' ').map(Number);
    
    if (V === 0 && N === 0) break;
    
    const coins = lines[index++].split(' ').map(Number);
    
    const dp = Array(V + 1).fill(false);
    dp[0] = true;
    
    for (const coin of coins) {
        for (let i = V; i >= coin; i--) {
            if (dp[i - coin]) {
                dp[i] = true;
            }
        }
    }
    
    console.log(dp[V] ? 'sim' : 'nao');
}

