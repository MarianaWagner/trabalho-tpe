const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let expectingN = true;
let N = 0;

rl.on('line', (line) => {
    if (expectingN) {
        N = parseInt(line);
        expectingN = false;
    } else {
        const cards = line.split(' ').map(Number);
        
        const getIndex = (left, right) => left * N + right;
        const dp = new Int32Array(N * N);
        
        for (let len = 1; len <= N; len++) {
            for (let left = 0; left <= N - len; left++) {
                const right = left + len - 1;
                const idx = getIndex(left, right);
                const removed = N - len;
                
                let pickLeft, pickRight;
                
                if (removed % 2 === 0) {
                    pickLeft = cards[left] + (left + 1 <= right ? dp[getIndex(left + 1, right)] : 0);
                    pickRight = cards[right] + (left <= right - 1 ? dp[getIndex(left, right - 1)] : 0);
                    dp[idx] = Math.max(pickLeft, pickRight);
                } else {
                    pickLeft = left + 1 <= right ? dp[getIndex(left + 1, right)] : 0;
                    pickRight = left <= right - 1 ? dp[getIndex(left, right - 1)] : 0;
                    dp[idx] = Math.min(pickLeft, pickRight);
                }
            }
        }
        
        process.stdout.write(dp[getIndex(0, N - 1)] + '\n');
        expectingN = true;
    }
});

