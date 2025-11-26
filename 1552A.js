const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

let index = 0;
const C = parseInt(lines[index++]);

for (let caso = 0; caso < C; caso++) {
    const n = parseInt(lines[index++]);
    const x = [];
    const y = [];
    
    for (let i = 0; i < n; i++) {
        const parts = lines[index++].split(' ');
        x[i] = parseInt(parts[0]);
        y[i] = parseInt(parts[1]);
    }
    
    const dist = Array(n).fill(Infinity);
    const visitado = Array(n).fill(false);
    dist[0] = 0;
    let somaDistancia = 0;
    
    for (let iter = 0; iter < n; iter++) {
        let u = -1;
        let minDist = Infinity;
        
        for (let i = 0; i < n; i++) {
            if (!visitado[i] && dist[i] < minDist) {
                minDist = dist[i];
                u = i;
            }
        }
        
        visitado[u] = true;
        somaDistancia += dist[u];
        
        for (let v = 0; v < n; v++) {
            if (!visitado[v]) {
                const dx = x[v] - x[u];
                const dy = y[v] - y[u];
                const d = Math.sqrt(dx * dx + dy * dy);
                if (d < dist[v]) {
                    dist[v] = d;
                }
            }
        }
    }
    
    const resultadoMetros = somaDistancia / 100.0;
    console.log(resultadoMetros.toFixed(2));
}

