export function Tree(array) {
  let root = initializeTree(array);

  function Node(d, left, right) {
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

    const sortedArr = arr.toSorted((a, b) => a - b);
    const uniqueSortedArr = sortedArr.filter(
      (element, index) => sortedArr.indexOf(element) === index,
    );

    return buildTree(uniqueSortedArr, 0, uniqueSortedArr.length - 1);
  }

  function buildTree(arr, start, end) {}

  return {};
}

const tree = Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
