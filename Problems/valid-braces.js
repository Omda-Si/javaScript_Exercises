function validBraces(braces) {
  const stack = [];
  const pairs = {
    ")": "(",
    "]": "[",
    "}": "{",
  };
  
  for (let i = 0; i < braces.length; i++) {
    const char = braces[i];

    if (char === "(" || char === "[" || char === "{") {
      stack.push(char);
    } else if (char in pairs) {
      const top = stack.pop();
      if (top !== pairs[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

console.log(validBraces(")(())]")); // false
console.log(validBraces("(){}[]")); // true
console.log(validBraces("([{}])")); // true
console.log(validBraces("(}"));     // false
console.log(validBraces("[(])"));   // false
