function hammingDistance(a, b) {
  const xor = a ^ b;
  let count = 0;
  const re = xor
    .toString(2)
    .split("")
    .forEach((str) => {
      if (str == 1) {
        count++;
      }
    });
  return count;
}
//console.log(hammingDistance(25, 87));
