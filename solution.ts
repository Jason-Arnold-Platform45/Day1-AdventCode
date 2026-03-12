import * as fs from 'fs';

const lines = fs.readFileSync('input.txt', 'utf-8').trim().split('\n');

const CYCLE = 100;
let position = 50;
let zeroCrossings = 0;

for (const line of lines) {
  const dir = line[0];
  const dist = parseInt(line.slice(1), 10);

  if (dir === 'R') {
    zeroCrossings += Math.floor((position + dist) / CYCLE);
    position = (position + dist) % CYCLE;
  } else {
    const distToZero = position === 0 ? CYCLE : position;
    zeroCrossings += dist >= distToZero ? Math.floor((dist - distToZero) / CYCLE) + 1 : 0;
    position = ((position - dist) % CYCLE + CYCLE) % CYCLE;
  }
}

console.log('Password:', zeroCrossings);
