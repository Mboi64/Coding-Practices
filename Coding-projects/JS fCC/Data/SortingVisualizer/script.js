const generate = document.getElementById("generate-btn");
const startingArr = document.getElementById("starting-array");
const arrContainer = document.querySelector("#array-container");
const sortBtn = document.getElementById("sort-btn");

sortBtn.style.visibility = "hidden";
let genArray = null;

const generateElement = () => Math.floor(Math.random() * 100) + 1; // generateElement

const generateArray = () => {
  let arr = [];
  for (let i = 0; i < 5; i++) {
    arr.push(generateElement());
  } // for
  return arr;
}; // generateArray

const generateContainer = () => document.createElement("div"); // generateContainer

const fillArrContainer = (html, arr) => {
  for (const num of arr) {
    let child = document.createElement("span");
    child.innerText = num;
    html.appendChild(child);
  } // for
  return html;
}; // fillArrContainer

const isOrdered = (num1, num2) => num1 <= num2; // isOrdered

const swapElements = (arr, i) => {
  if (!isOrdered(arr[i], arr[i + 1])) {
    arr[i] = arr.splice(i + 1, 1, arr[i])[0];
    return true;
  } // if
  return false;
}; // swapElement

function highlightCurrentEls(html, i) {
  html.children[i].style.border = "dashed";
  html.children[i].style.borderColor = "red";
  html.children[i].style.borderWidth = "1px";
  html.children[i + 1].style.border = "dashed";
  html.children[i + 1].style.borderColor = "red";
  html.children[i + 1].style.borderWidth = "1px";
} // highlightCurrentEls

function bubbleVisualizer(arr) {
  sortBtn.style.visibility = "hidden";
  let first = true;

  for (let i = 0; i < arr.length - 1; i++) {
    if (i === 0 && first) {
      highlightCurrentEls(startingArr, i);
      first = false;
    } else {
      const container = generateContainer();
      const html = fillArrContainer(container, arr);
      highlightCurrentEls(html, i);
      arrContainer.append(html);
    } // if

    if (swapElements(arr, i)) {
      i = -1; // the i will increase to 0
    } // if
  } // for

  arrContainer.append(fillArrContainer(generateContainer(), arr));
  arrContainer.children[arrContainer.children.length - 1].style.border =
    "4px solid green";
  console.log(arr);
  return arr;
} // bubbleVisualizer

generate.addEventListener("click", () => {
  sortBtn.style.visibility = "visible";
  if (startingArr.children.length > 0) {
    startingArr.innerHTML = ``;
  } // if

  if (arrContainer.children.length > 1) {
    Array.from(arrContainer.children).forEach((element) => {
      if (element !== startingArr) {
        element.remove();
      }
    });
  } // if
  genArray = generateArray();
  fillArrContainer(startingArr, genArray);
}); // eventListener

sortBtn.addEventListener("click", () => bubbleVisualizer(genArray)); // eventListener
