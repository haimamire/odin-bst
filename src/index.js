export function Tree(array) {
  let root = initializeTree(array);

  function Node(d, left = null, right = null) {
    let data = d;
    let leftChild = left;
    let rightChild = right;
    return {
      data,
      leftChild,
      rightChild,
    };
  }

  function initializeTree(arr) {
    if (!Array.isArray(arr))
      throw new TypeError("The tree must be initialized with an array.");
    if (arr.length <= 0) throw new Error("Array must not be empty");

    const sortedArr = arr.toSorted((a, b) => a - b);
    const uniqueSortedArr = sortedArr.filter(
      (element, index) => sortedArr.indexOf(element) === index,
    );

    return buildTree(uniqueSortedArr, 0, uniqueSortedArr.length - 1);
  }

  function buildTree(arr, start, end) {
    if (start > end) return null;

    const mid = Math.floor((start + end) / 2);
    const newNode = Node(
      arr[mid],
      buildTree(arr, start, mid - 1),
      buildTree(arr, mid + 1, end),
    );
    return newNode;
  }

  function includes(value) {
    if (typeof value !== "number")
      throw new TypeError("Value must be a number.");

    return !findValue(value) ? false : true;
  }

  function findValue(value, node = root) {
    if (!node) return;
    if (node.data === value) return node;

    if (value < node.data) return findValue(value, node.leftChild);
    else return findValue(value, node.rightChild);
  }

  function insert(value) {
    if (typeof value !== "number")
      throw new TypeError("Value must be a number.");
    if (includes(value)) return;

    insertAt(value);
  }

  function insertAt(value, node = root) {
    if (value < node.data) {
      if (node.leftChild === null) {
        node.leftChild = Node(value);
        return;
      }
      insertAt(value, node.leftChild);
    } else {
      if (node.rightChild === null) {
        node.rightChild = Node(value);
        return;
      }
      insertAt(value, node.rightChild);
    }
  }

  function deleteItem(value) {
    if (typeof value !== "number")
      throw new TypeError("Value must be a number.");
    if (!includes(value)) return;

    if (value === root.data) {
      deleteRoot();
      return;
    }

    const { parent, childIsLeft } = getParent(value);
    const childPosition = childIsLeft ? "leftChild" : "rightChild";
    const itemToDelete = parent[childPosition];

    if (isLeaf(itemToDelete)) {
      parent[childPosition] = null;
    } else if (hasOneChild(itemToDelete)) {
      parent[childPosition] = itemToDelete.leftChild
        ? itemToDelete.leftChild
        : itemToDelete.rightChild;
    } else {
      const largestLeftChild = getLargestNode(itemToDelete.leftChild);

      deleteItem(largestLeftChild.data);

      Object.assign(largestLeftChild, {
        leftChild: itemToDelete.leftChild,
        rightChild: itemToDelete.rightChild,
      });
      parent[childPosition] = largestLeftChild;
    }
  }

  function deleteRoot() {
    if (isLeaf(root)) {
      root = null;
    } else if (hasOneChild(root)) {
      root = root.leftChild ? root.leftChild : root.rightChild;
    } else {
      const largestLeftChild = getLargestNode(root.leftChild);
      deleteItem(largestLeftChild.data);

      Object.assign(largestLeftChild, {
        leftChild: root.leftChild,
        rightChild: root.rightChild,
      });
      root = largestLeftChild;
    }
  }

  function getParent(value, node = root) {
    if (node.leftChild) {
      if (node.leftChild.data === value)
        return { parent: node, childIsLeft: true };
    }
    if (node.rightChild) {
      if (node.rightChild.data === value)
        return { parent: node, childIsLeft: false };
    }

    if (value < node.data) return getParent(value, node.leftChild);
    else return getParent(value, node.rightChild);
  }

  function getLargestNode(currentNode = root) {
    if (!currentNode.rightChild) return currentNode;

    return getLargestNode(currentNode.rightChild);
  }

  function isLeaf(node) {
    return !node.leftChild && !node.rightChild;
  }

  function hasOneChild(node) {
    return (
      (node.leftChild && !node.rightChild) ||
      (!node.leftChild && node.rightChild)
    );
  }

  function levelOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback is required.");

    const queue = [root];
    let currentNode;
    while (true) {
      currentNode = queue.shift();
      callback(currentNode.data);

      if (currentNode.leftChild) queue.push(currentNode.leftChild);
      if (currentNode.rightChild) queue.push(currentNode.rightChild);

      if (queue.length <= 0) break;
    }
  }

  function preOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback is required.");

    preOrderTraversal(callback);
  }

  function preOrderTraversal(callback, node = root) {
    if (!node) return null;

    callback(node.data);
    preOrderTraversal(callback, node.leftChild);
    preOrderTraversal(callback, node.rightChild);
  }

  function inOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback is required.");

    inOrderTraversal(callback);
  }

  function inOrderTraversal(callback, node = root) {
    if (!node) return null;

    inOrderTraversal(callback, node.leftChild);
    callback(node.data);
    inOrderTraversal(callback, node.rightChild);
  }

  function postOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback is required.");

    postOrderTraversal(callback);
  }

  function postOrderTraversal(callback, node = root) {
    if (!node) return null;

    postOrderTraversal(callback, node.leftChild);
    postOrderTraversal(callback, node.rightChild);
    callback(node.data);
  }

  function height(value) {
    if (typeof value !== "number")
      throw new TypeError("Value must be a number.");

    const targetNode = findValue(value);
    if (!targetNode) return;

    return getHeight(targetNode);
  }

  function getHeight(node = root) {
    if (!node) return -1;
    const leftHeight = getHeight(node.leftChild);
    const rightHeight = getHeight(node.rightChild);

    return leftHeight > rightHeight ? leftHeight + 1 : rightHeight + 1;
  }

  function depth(value) {
    if (typeof value !== "number")
      throw new TypeError("Value must be a number.");

    const targetNode = findValue(value);
    if (!targetNode) return;

    return getDepth(targetNode.data);
  }

  function getDepth(value, node = root) {
    if (node.data === value) return 0;

    if (value < node.data) return getDepth(value, node.leftChild) + 1;
    else return getDepth(value, node.rightChild) + 1;
  }

  function isBalanced(node = root) {
    if (!node) return true;

    const heightDifference = Math.abs(
      getHeight(node.leftChild) - getHeight(node.rightChild),
    );
    if (heightDifference > 1) return false;

    return isBalanced(node.leftChild) && isBalanced(node.rightChild);
  }

  function rebalance() {
    if (isBalanced()) return;

    const arr = [];
    inOrderForEach((data) => arr.push(data));
    root = initializeTree(arr);
  }

  function printPreOrderTraversal() {
    if (!root) return null;

    const arr = [];
    preOrderForEach((data) => arr.push(data));
    return arr;
  }

  function printPretty() {
    prettyPrint(root);
  }

  function prettyPrint(node, prefix = "", childIsLeft = true) {
    if (node === null || node === undefined) {
      return;
    }

    prettyPrint(
      node.rightChild,
      `${prefix}${childIsLeft ? "│   " : "    "}`,
      false,
    );
    console.log(`${prefix}${childIsLeft ? "└── " : "┌── "}${node.data}`);
    prettyPrint(
      node.leftChild,
      `${prefix}${childIsLeft ? "    " : "│   "}`,
      true,
    );
  }

  return {
    includes,
    insert,
    deleteItem,
    levelOrderForEach,
    inOrderForEach,
    preOrderForEach,
    postOrderForEach,
    height,
    depth,
    isBalanced,
    rebalance,
    printPreOrderTraversal,
    printPretty,
  };
}

// const tree1 = Tree([0]);
// const tree2 = Tree([-3, 0, 2, 3, 1, -1, -2]);
// const tree3 = Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
// tree1.printPretty();
// tree2.printPretty();
// tree3.printPretty();
