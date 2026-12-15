var str = "";
const LIMIT = 100000;
const isComposite = new Uint8Array(LIMIT + 1);

for (let i = 2; i <= LIMIT; i++) {
  if (!isComposite[i]) {
    str += i;
    for (let j = i * i; j <= LIMIT; j += i) isComposite[j] = 1;
  }
}

function solve(a, b) {
  return str.slice(a, a + b);
}
console.log(solve(12, 8));
