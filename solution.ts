import * as fs from 'fs';

const input = fs.readFileSync('input.txt', 'utf-8').trim().split('\n');

let position = 50;
let zeroCount = 0;

for (const rotation of input) {
  const dir = rotation[0];
  const dist = parseInt(rotation.slice(1), 10);
  console.log(`Rotating ${dir}${dist}, current position: ${position}`);

  if (dir === 'R') {
    zeroCount += Math.floor((position + dist) / 100);
    position = (position + dist) % 100;
  } else {
    const firstHit = position === 0 ? 100 : position;
    zeroCount += dist >= firstHit ? Math.floor((dist - firstHit) / 100) + 1 : 0;
    position = ((position - dist) % 100 + 100) % 100;
  }
}

console.log('Password:', zeroCount);