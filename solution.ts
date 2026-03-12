import * as fs from 'fs';

const input = fs.readFileSync('input.txt', 'utf-8').trim().split('\n');

let position = 50;
let zeroCount = 0;

for (const rotation of input) {
  const dir = rotation[0];
  const dist = parseInt(rotation.slice(1), 10);
  console.log(`Rotating ${dir}${dist}, current position: ${position}`);

  if (dir === 'R') {
    position = (position + dist) % 100;
  } else {
    position = ((position - dist) % 100 + 100) % 100;
  }

  if (position === 0) zeroCount++;
}

console.log('Password:', zeroCount);