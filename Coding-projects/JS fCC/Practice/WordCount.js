function countWords(sentence) {
  let count = 1;
  for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] === " ") {
      count++;
    }
  }
  return count;
}

console.log(countWords("Hello world"));
console.log(countWords("The quick brown fox jumps over the lazy dog."));
console.log(countWords("I like coding challenges!"));
console.log(countWords("Complete the challenge in JavaScript and Python."));
console.log(countWords("The missing semi-colon crashed the entire internet."));
