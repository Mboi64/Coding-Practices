function spookify(boo) {
  let result = "";
  let j = 0;
  for (let i = 0; i < boo.length; i++) {
    if (!(boo[i] === "_" || boo[i] === "-")) {
      j++;
      result += j % 2 == 1 ? boo[i].toUpperCase() : boo[i].toLowerCase();
    } else {
      result += "~";
    }
  }
  return result;
}

console.log(spookify("hello_world"));
console.log(spookify("Spooky_Case"));
console.log(spookify("c_a-n_d-y_-b-o_w_l"));
console.log(spookify("TRICK-or-TREAT"));
console.log(spookify("thE_hAUntEd-hOUsE-Is-fUll_Of_ghOsts"));
