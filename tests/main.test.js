import { Tree } from "../src";

describe("BST setup", () => {
  test("throws error if not initialized using an array", () => {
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

    expect(tree1.printTraversal()).toEqual([2, 1, 3]);
    expect(tree2.printTraversal()).toEqual([4, 2, 1, 3, 6, 5, 7]);
    expect(tree3.printTraversal()).toEqual([
      8, 4, 1, 3, 5, 7, 67, 9, 23, 324, 6345,
    ]);
  });
});

describe("BST manipulation", () => {
  const tree = Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
  beforeEach(() => {});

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
});
