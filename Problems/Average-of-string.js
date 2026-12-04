function averageString(str) {
  const words = str.split(" ");
  const numbers = [];
  console.log(words);
  for(let word of words){
    switch(word){
      case 'zero':
        numbers.push(0);
        break;
      case 'one':
        numbers.push(1);
        break;
      case 'two':
        numbers.push(2);
        break;
      case 'three':
        numbers.push(3);
        break;
      case 'four':
        numbers.push(4);
        break;
      case 'five':
        numbers.push(5);
        break;
      case 'six':
        numbers.push(6);
        break;
      case 'seven':
        numbers.push(7);
        break;
      case 'eight':
        numbers.push(8);
        break;
      case 'nine':
        numbers.push(9);
        break;
      default :
        return 'n/a';
    }
  }
  const average = Math.floor((numbers.reduce((acc,cur) => acc+cur,0))/numbers.length);
    switch(average){
      case 0:
        return 'zero';
        break;
      case  1:
        return 'one';
        break;
      case 2:
        return 'two';
        break;
      case 3:
        return 'three' ;
        break;
      case 4:
        return 'four';
        break;
      case 5:
        return 'five';
        break;
      case 6:
        return 'six';
        break;
      case 7:
        return 'seven';
        break;
      case 8:
        return 'eight';
        break;
      case 9:
        return 'nine' ;
        break;
      default :
        return 'n/a';
    }

}
console.log(averageString("zero nine five two"));
console.log(averageString("four six two three"));
//console.log(averageString(""));

//the best practice

/*
function averageString(str) {
  num = {
    zero: 0,
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
  };
  str = str.split(" ");
  result =
    Object.keys(num)[
      Math.floor(
        str.reduce((acc, cur) => {
          return acc + num[cur];
        }, 0) / str.length,
      )
    ];
  return result ? result : "n/a";
}
*/