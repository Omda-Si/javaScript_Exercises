function wheatFromChaff(values) {
  const result = [...values];
  let left = 0;
  let right = result.length - 1;

  while (left < right) {
    if (result[left] < 0) {
      left++;
    } else if (result[right] > 0) {
      right--;
    } else {
      [result[left], result[right]] = [result[right], result[left]];
      left++;
      right--;
    }
  }

  return result;
}

console.log(wheatFromChaff([-25, -48, -29, -25, 1, 49, -32, -19, -46, 1]));