function verify(message, key, signature) {
  const secretKey = new Map([
    ["a", 1],
    ["b", 2],
    ["c", 3],
    ["d", 4],
    ["e", 5],
    ["f", 6],
    ["g", 7],
    ["h", 8],
    ["i", 9],
    ["j", 10],
    ["k", 11],
    ["l", 12],
    ["m", 13],
    ["n", 14],
    ["o", 15],
    ["p", 16],
    ["q", 17],
    ["r", 18],
    ["s", 19],
    ["t", 20],
    ["u", 21],
    ["v", 22],
    ["w", 23],
    ["x", 24],
    ["y", 25],
    ["z", 26],
    ["A", 27],
    ["B", 28],
    ["C", 29],
    ["D", 30],
    ["E", 31],
    ["F", 32],
    ["G", 33],
    ["H", 34],
    ["I", 35],
    ["J", 36],
    ["K", 37],
    ["L", 38],
    ["M", 39],
    ["N", 40],
    ["O", 41],
    ["P", 42],
    ["Q", 43],
    ["R", 44],
    ["S", 45],
    ["T", 46],
    ["U", 47],
    ["V", 48],
    ["W", 49],
    ["X", 50],
    ["Y", 51],
    ["Z", 52],
  ]);
  let countMessage = 0;
  let countKey = 0;
  for (let i = 0; i < message.length; i++) {
    if (secretKey.has(message[i])) {
      countMessage += secretKey.get(message[i]);
    }
  }
  for (let i = 0; i < key.length; i++) {
    if (secretKey.has(key[i])) {
      countKey += secretKey.get(key[i]);
    }
  }
  return countMessage + countKey === signature;
}

console.log(verify("foo", "bar", 57));
console.log(verify("foo", "bar", 54));
console.log(verify("freeCodeCamp", "Rocks", 238));
console.log(verify("Is this valid?", "No", 210));
console.log(verify("Is this valid?", "Yes", 233));
console.log(
  verify("Check out the freeCodeCamp podcast,", "in the mobile app", 514),
);
