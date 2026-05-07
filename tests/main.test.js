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

    // expect(tree1)
  });
});
