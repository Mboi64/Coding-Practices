// Created a stack in JavaScript

const initStack = () => {
  return { collection: [] }; // the top is at the end of the array
};

const push = (stack, element) => stack.collection.push(element);

const pop = (stack) => stack.collection.pop();

const isEmpty = (stack) => stack.collection.length === 0;

const peek = (stack) => stack.collection.at(-1); // automatically returns undefined if nothing is inside

const clear = (stack) => (stack.collection = []);

let stuff = initStack();

push(stuff, 1);
push(stuff, 2);
push(stuff, 3);

console.log(stuff);

pop(stuff);
console.log(stuff);

console.log("The top item: " + peek(stuff));

clear(stuff);
console.log("Inventory cleared: " + JSON.stringify(stuff, null, 1));
