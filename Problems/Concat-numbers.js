function CombineNumbers(arr){
  const even = arr.filter(e=> e%2 == 0).join('');
  const odd = arr.filter(e=> e%2 !== 0).join('');
  let result = [even , odd];
  console.log(result);
}
CombineNumbers([1,2,3,4,5,6]);