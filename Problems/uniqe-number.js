// this approch have big time complexity O(n^2)

// function findUnique(numbers) {
// return numbers.find((num => {
//   if(numbers.indexOf(num) === numbers.lastIndexOf(num)) return num;
//  }));
// }

// console.log(findUnique([ 1, 8, 4, 4, 6, 1, 8 ]));
// console.log(findUnique([ 1, 4, 4, 5, 5, 3, 3, 2, 2 ]));
// console.log(findUnique([ 3, 5, 5, 4, 4, 3, 2, 2, 9 ]));

//The second approch

// function findUnique(numbers){
//  const counts = new Map();

//  for(const num of numbers){
//     counts.set(num , (counts.get(num) || 0 ) + 1);
//  }

//  for(const num of numbers){
//     if(counts.get(num) === 1 ){
//         return num;
//     }
//  }
// }

// the therd apporch

function findUnique(numbers) {
  let result = 0;

  for (let i = 0; i < numbers.length; i++) {
    result ^= numbers[i];
  }
  
  return result;
}

console.log(findUnique([1, 8, 4, 4, 6, 1, 8]));
console.log(findUnique([1, 4, 4, 5, 5, 3, 3, 2, 2]));
console.log(findUnique([3, 5, 5, 4, 4, 3, 2, 2, 9]));
