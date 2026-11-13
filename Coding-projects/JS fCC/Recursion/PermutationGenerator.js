function permuteString(str, prefix = "", result = []) {
  if (str === "") {
    result.push(prefix);
    return result;
  }

  for (let i = 0; i < str.length; i++) {
    let newString = str.slice(0, i) + str.slice(i + 1);
    permuteString(newString, prefix + str[i], result);
  }

  return result.filter((item, index) => result.indexOf(item) === index);
}

console.log(permuteString("cat"));
console.log(permuteString("far"));
console.log(permuteString("fcc"));
console.log(permuteString("p"));
console.log(permuteString("walk"));
