const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

let index = 0;

while (index < lines.length) {
    const N = parseInt(lines[index++]);
    if (isNaN(N)) break;
    
    const words = [];
    for (let i = 0; i < N; i++) {
        words.push(lines[index++]);
    }
    
    const Q = parseInt(lines[index++]);
    if (isNaN(Q)) break;
    
    for (let i = 0; i < Q; i++) {
        if (index >= lines.length) break;
        const query = lines[index++];
        if (query === undefined) break;
        
        const matches = [];
        for (const word of words) {
            if (word && typeof word === 'string' && word.startsWith(query)) {
                matches.push(word);
            }
        }
        
        if (matches.length === 0) {
            console.log(-1);
        } else {
            let maxLength = 0;
            for (const word of matches) {
                const len = word.length;
                if (len > maxLength) {
                    maxLength = len;
                }
            }
            console.log(matches.length, maxLength);
        }
    }
}
