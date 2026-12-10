function mid(arr) {
  let res;

  for (let i = 1; i < arr.length - 1; i++) {
    const left = arr.slice(0, i);
    const right = arr.slice(i + 1);
    const maxInLeft = Math.max(...left);
    const minInRight = Math.min(...right);
    if (maxInLeft < arr[i] && minInRight > arr[i]) {
      res = arr[i];
    }
  }
  return res;
}

console.log(mid([4, 2, 5, 6, 7]));
console.log(mid([4, 9, 5, 6, 7]));
console.log(mid([73, 84, 29, 100, 97, 98, 98, 50, 61, 37]));
