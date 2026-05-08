import { Tree } from "../src/bst";

describe("BST setup", () => {
  test("throws error if not initialized using an initialArray", () => {
    expect(() => Tree()).toThrow();
    expect(() => Tree(1)).toThrow();
    expect(() => Tree(null)).toThrow();
    expect(() => Tree({})).toThrow();
    expect(() => Tree(NaN)).toThrow();
    expect(() => Tree([])).toThrow();
    expect(() => Tree([1])).not.toThrow();
  });

  test("builds tree properly", () => {
    const tree1 = Tree([1, 2, 3]);
    const tree2 = Tree([1, 2, 3, 4, 5, 6, 7]);
    const tree3 = Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);

    expect(tree1.printPreOrderTraversal()).toEqual([2, 1, 3]);
    expect(tree2.printPreOrderTraversal()).toEqual([4, 2, 1, 3, 6, 5, 7]);
    expect(tree3.printPreOrderTraversal()).toEqual([
      8, 4, 1, 3, 5, 7, 67, 9, 23, 324, 6345,
    ]);
  });
});

describe("BST manipulation", () => {
  let tree;
  beforeEach(() => {
    tree = Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
  });

  test("finds a specified value inside the tree", () => {
    expect(() => tree.includes()).toThrow();
    expect(() => tree.includes("1")).toThrow();
    expect(() => tree.includes([1])).toThrow();
    expect(() => tree.includes(1)).not.toThrow();

    expect(tree.includes(1)).toBeTruthy();
    expect(tree.includes(0)).toBeFalsy();
    expect(tree.includes(9)).toBeTruthy();
    expect(tree.includes(23)).toBeTruthy();
    expect(tree.includes(67)).toBeTruthy();
    expect(tree.includes(6345)).toBeTruthy();
    expect(tree.includes(6344)).toBeFalsy();
    expect(tree.includes(-1)).toBeFalsy();
  });

  test("should not insert certain values", () => {
    expect(() => tree.insert("1")).toThrow();
    expect(() => tree.insert()).toThrow();
    expect(() => tree.insert([])).toThrow();

    const originalArr = tree.printPreOrderTraversal();
    tree.insert(8);
    tree.insert(4);
    tree.insert(6345);
    expect(tree.printPreOrderTraversal()).toEqual(originalArr);
  });

  test("inserts value in the correct place", () => {
    tree.insert(6);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 4, 1, 3, 5, 7, 6, 67, 9, 23, 324, 6345,
    ]);
    tree.insert(2);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 4, 1, 3, 2, 5, 7, 6, 67, 9, 23, 324, 6345,
    ]);
    tree.insert(10);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 4, 1, 3, 2, 5, 7, 6, 67, 9, 23, 10, 324, 6345,
    ]);
    tree.insert(68);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 4, 1, 3, 2, 5, 7, 6, 67, 9, 23, 10, 324, 68, 6345,
    ]);
    tree.insert(6346);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 4, 1, 3, 2, 5, 7, 6, 67, 9, 23, 10, 324, 68, 6345, 6346,
    ]);
  });

  test("deletes a leaf item", () => {
    tree.deleteItem(7);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 4, 1, 3, 5, 67, 9, 23, 324, 6345,
    ]);
    tree.deleteItem(5);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 4, 1, 3, 67, 9, 23, 324, 6345,
    ]);
    tree.deleteItem(3);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 4, 1, 67, 9, 23, 324, 6345,
    ]);
    tree.deleteItem(6345);
    expect(tree.printPreOrderTraversal()).toEqual([8, 4, 1, 67, 9, 23, 324]);
  });

  test("deletes an item with only one child", () => {
    tree.deleteItem(5);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 4, 1, 3, 7, 67, 9, 23, 324, 6345,
    ]);
    tree.deleteItem(324);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 4, 1, 3, 7, 67, 9, 23, 6345,
    ]);
    tree.deleteItem(9);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 4, 1, 3, 7, 67, 23, 6345,
    ]);
  });

  test("deletes an item with two children", () => {
    tree.deleteItem(4);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 3, 1, 5, 7, 67, 9, 23, 324, 6345,
    ]);
    tree.deleteItem(67);
    expect(tree.printPreOrderTraversal()).toEqual([
      8, 3, 1, 5, 7, 23, 9, 324, 6345,
    ]);
  });

  test("deletes root item", () => {
    tree.deleteItem(8);
    expect(tree.printPreOrderTraversal()).toEqual([
      7, 4, 1, 3, 5, 67, 9, 23, 324, 6345,
    ]);
    tree.deleteItem(7);
    expect(tree.printPreOrderTraversal()).toEqual([
      5, 4, 1, 3, 67, 9, 23, 324, 6345,
    ]);

    tree = Tree([1]);
    tree.deleteItem(1);
    expect(tree.printPreOrderTraversal()).toBeNull();

    tree = Tree([1, 2]);
    tree.deleteItem(1);
    expect(tree.printPreOrderTraversal()).toEqual([2]);
  });

  test("doesn't accept anything that is not a callback", () => {
    expect(() => {
      tree.levelOrderForEach();
    }).toThrow();
    expect(() => {
      tree.levelOrderForEach(1);
    }).toThrow();
    expect(() => {
      tree.levelOrderForEach("");
    }).toThrow();
    expect(() => {
      tree.levelOrderForEach([]);
    }).toThrow();
    expect(() => {
      tree.levelOrderForEach({});
    }).toThrow();
    expect(() => {
      tree.levelOrderForEach(null);
    }).toThrow();
    expect(() => {
      tree.levelOrderForEach(undefined);
    }).toThrow();
    expect(() => {
      tree.levelOrderForEach(() => {});
    }).not.toThrow();
    expect(() => {
      tree.levelOrderForEach(function () {});
    }).not.toThrow();
  });

  test("returns an array of the values using level order traversal", () => {
    const arr = [];
    tree.levelOrderForEach((data) => arr.push(data));
    expect(arr).toEqual([8, 4, 67, 1, 5, 9, 324, 3, 7, 23, 6345]);
  });

  test("returns an array of the values using pre order traversal", () => {
    const arr = [];
    tree.preOrderForEach((data) => arr.push(data));
    expect(arr).toEqual([8, 4, 1, 3, 5, 7, 67, 9, 23, 324, 6345]);
  });

  test("returns an array of the values using in order traversal", () => {
    const arr = [];
    tree.inOrderForEach((data) => arr.push(data));
    expect(arr).toEqual([1, 3, 4, 5, 7, 8, 9, 23, 67, 324, 6345]);
  });

  test("returns an array of the values using post order traversal", () => {
    const arr = [];
    tree.postOrderForEach((data) => arr.push(data));
    expect(arr).toEqual([3, 1, 7, 5, 4, 23, 9, 6345, 324, 67, 8]);
  });

  test("returns the height of the node", () => {
    expect(tree.height(6)).toBeUndefined();

    expect(tree.height(4)).toBe(2);
    expect(tree.height(8)).toBe(3);
    expect(tree.height(1)).toBe(1);
    expect(tree.height(3)).toBe(0);
    expect(tree.height(67)).toBe(2);

    tree.insert(7.5);
    expect(tree.height(4)).toBe(3);
  });

  test("returns the depth of the node", () => {
    expect(tree.depth(6)).toBeUndefined();

    expect(tree.depth(4)).toBe(1);
    expect(tree.depth(8)).toBe(0);
    expect(tree.depth(7)).toBe(3);

    tree.insert(7.5);
    expect(tree.depth(7.5)).toBe(4);
  });

  test("checks if the tree is balanced", () => {
    expect(tree.isBalanced()).toBeTruthy();
    tree.insert(7.5);
    expect(tree.isBalanced()).toBeFalsy();

    tree = Tree([0]);
    expect(tree.isBalanced()).toBeTruthy();
    tree.insert(1);
    tree.insert(2);
    tree.insert(3);
    tree.insert(-1);
    tree.insert(-2);
    tree.insert(-3);
    expect(tree.isBalanced()).toBeFalsy();
  });

  test("checks if the tree is rebalanced correctly", () => {
    tree = Tree([0]);
    tree.insert(1);
    tree.insert(2);
    tree.insert(3);
    tree.insert(-1);
    tree.insert(-2);
    tree.insert(-3);
    tree.rebalance();
    expect(tree.isBalanced()).toBeTruthy();
    expect(tree.printPreOrderTraversal()).toEqual([0, -2, -3, -1, 2, 1, 3]);
  });
});
