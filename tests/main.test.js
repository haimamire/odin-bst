import { Tree } from "../src";

describe("BST", () => {
  beforeEach(() => {});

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
