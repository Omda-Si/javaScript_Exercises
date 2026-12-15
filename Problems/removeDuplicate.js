function phoneNumberValidator(str) {
  if (str.length !== 10 && str.length !== 12) return false;
  if (str.length === 12) {
    const validSep = (str[3] === '-' && str[7] === '-') || (str[3] === ' ' && str[7] === ' ');
    if (!validSep) return false;
  }

  for (let i = 0; i < str.length; i++) {
    if (str.length === 12 && (i === 3 || i === 7)) continue;
    if (str[i] < '0' || str[i] > '9') {
      return false;
    }
  }

  return true;
}

console.log(phoneNumberValidator("1234567890"));   // true
console.log(phoneNumberValidator("123-456-7890")); // true
console.log(phoneNumberValidator("123 456 7890")); // true
console.log(phoneNumberValidator("123-45-67890")); // should be false
