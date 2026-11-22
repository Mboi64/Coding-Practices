// Learn how to make a Linked List in JavaScript

function initList() {
  return {
    head: null,
    length: 0,
  };
}

function isEmpty(list) {
  return list.length === 0;
}

function add(list, element) {
  const node = { element, next: null };

  if (isEmpty(list)) {
    list.head = node;
  } else {
    let current = list.head;
    while (current.next !== null) {
      current = current.next;
    }
    current.next = node;
  }

  list.length++;
}

function remove(list, element) {
  let previous = null;
  let current = list.head;

  while (current !== null && current.element !== element) {
    previous = current;
    current = current.next;
  }

  if (current === null) return;

  if (previous !== null) {
    previous.next = current.next;
  } else {
    list.head = current.next;
  } // if

  list.length--;
} // remove

function contains(list, element) {
  if (isEmpty(list)) return false;

  if (list.head.element === element) return true;

  let current = list.head;
  while (current !== null) {
    if (current.element === element) {
      return true;
    } // if
    current = current.next;
  } // while
  return false;
} // contains

function getAt(list, index) {
  if (index >= list.length || index < 0) {
    return undefined;
  } // if

  let current = list.head;
  let i = 0;
  while (i !== index && current !== null) {
    current = current.next;
    i++;
  }
  return current.element;
}

function insertAt(list, index, element) {
  if (index > list.length || index < 0) return;

  if (isEmpty(list)) {
    list.head = {
      element: element,
      next: null,
    };
    list.length++;
    return;
  }

  if (index === 0) {
    let node = {
      element: element,
      next: list.head,
    };
    list.head = node;
  } else {
    let prev = null;
    let current = list.head;
    let i = 0;
    while (i < index && current !== null) {
      prev = current;
      current = current.next;
      i++;
    }
    if (prev !== null) {
      let node = {
        element: element,
        next: current,
      };
      prev.next = node;
    }
  }

  list.length++;
}

function removeAt(list, index) {
  if (index >= list.length || index < 0) return;

  if (index === 0) {
    list.head = list.head.next;
  } else {
    let prev = null;
    let current = list.head;
    let i = 0;
    while (i < index && current !== null) {
      prev = current;
      current = current.next;
      i++;
    }
    if (prev !== null) {
      prev.next = current.next;
    }
  }

  list.length--;
}

function clear(list) {
  list.head = null;
  list.length = 0;
}

let stuff = initList();
console.log(stuff);
add(stuff, 4);
add(stuff, 3);
add(stuff, 2);
add(stuff, 6);
console.log(JSON.stringify(stuff, null, 1))
console.log("The element at index 3: " + getAt(stuff, 3));
insertAt(stuff, 3, 1);
console.log(JSON.stringify(stuff, null, 1));
removeAt(stuff, 1);
console.log(JSON.stringify(stuff, null, 1));
clear(stuff);
console.log("Cleared inventory:" + JSON.stringify(stuff));
