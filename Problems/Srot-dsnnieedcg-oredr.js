function sortTheInnerContent(words) {
  
   const wordsArr=  words.split(" ").map(word=>{
      if(word.length < 3) return word;
    const first = word[0];
    const last = word[word.length -1];
    const sortedMiddle = word.slice(1,word.length -1).split("").sort().reverse().join("");

    return first + sortedMiddle + last;

  }).join(" ");
  

  return wordsArr;
}
console.log(sortTheInnerContent("sort the inner content in descending order"));
console.log(sortTheInnerContent("zwwhecan yvkjiecab fzxrpgfr ftnlj wurlhl il rmn vv ee' to equal 'zwwhecan yvkjiecab fzxrpgfr ftnlj wurlhl il rmn v e"));
