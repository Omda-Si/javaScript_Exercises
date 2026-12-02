function isTriangleNumber(number) {
  if (number == 0 || number == 1) return true;
  const num = number * 8 + 1;
  const Square = Math.sqrt(num);
  return Number.isInteger(Square);
}

console.log(isTriangleNumber(5));
console.log(isTriangleNumber(8));
console.log(isTriangleNumber(149331));
console.log(isTriangleNumber(946980));
