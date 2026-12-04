function combineNumbers(arr){
  const even = arr.filter(e=> e%2 == 0).join('');
  const odd = arr.filter(e=> e%2 !== 0).join('');
  let result = [even , odd];
  console.log(result);
}
combineNumbers([1,2,3,4,5,6]);
combineNumbers([1, 3, 5, 4, 9, 6, 45, 11, 8, 22]);