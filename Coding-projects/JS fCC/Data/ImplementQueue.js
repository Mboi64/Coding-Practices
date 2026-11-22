// Created a Queue in JavaScript

function initQueue() {
  return {
    collection: [],
  };
}

const print = (queue) => console.log(queue.collection);

const enqueue = (queue, element) => queue.collection.push(element);

const dequeue = (queue) => queue.collection.shift();

const front = (queue) => queue.collection.at(0);

const size = (queue) => queue.collection.length;

const isEmpty = (queue) => size(queue) === 0;
