// 1
// function combineNames(...names){
//  return names.map(e => e);
// }

// console.log(combineNames('David') )// return 'David'
// console.log(combineNames('John', 'Doe')) // return 'John DOE'
// combineNames('Jean', 'Marie', 'Vianney') // return 'Jean Marie VIANNEY' 
// combineNames('Neymar', 'Silva', 'Santos', 'Junior') // return 'Neymar Silva Santos JUNIOR'



//2
// const john = {
// 	age:20,
// 	address: {
// 		country: 'USA',
// 		city: 'New York'
// 	}
// }

// const mark = {
// 	age:20,
// 	address: john.address
// }

// mark.address.city = 'Frolida'

// console.log(john)
// console.log(mark)

//3
// function createDeveloper(level) {
//   return function (name) {
//     return level + ' ' + name;
//   };
// }

// const createSenior = createDeveloper('Senior');
// const createJunior = createDeveloper('Junior');

// console.log(createSenior('Eric'));
// console.log(createJunior('Edson'));

// /*
// this is cluse when the inner functin remember the value of the outer funcion 
// and the key piint that the root funcion everytime create a sapare scope so the
// two console.log doe't overwire or effect each others
// we can also call them like this : 
// createDeveloper('Senior')('Eric'); 
// */

//4
/*
const isRaining = new Boolean(false);
console.log(isRaining);
if (isRaining.value) {
  console.log("Take the umbrella");
} else {
	console.log("Enjoy the sun");
}
// the out put will be 
[Boolean: false]
Enjoy the sun
*/
