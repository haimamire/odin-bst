import { Tree } from "./bst.js";

function createRandomArray() {
  const arr = [];
  const length = 10;
  for (let i = 0; i < length; i++) {
    arr.push(Math.round(Math.random() * 100));
  }
  return arr;
}
const tree = Tree(createRandomArray());
console.log(tree.isBalanced());

let levelOrderArr = [];
let preOrderArr = [];
let inOrderArr = [];
let postOrderArr = [];

tree.levelOrderForEach((data) => levelOrderArr.push(data));
tree.preOrderForEach((data) => preOrderArr.push(data));
tree.inOrderForEach((data) => inOrderArr.push(data));
tree.postOrderForEach((data) => postOrderArr.push(data));

tree.printPretty();
console.log(levelOrderArr);
tree.printPretty();
console.log(preOrderArr);
tree.printPretty();
console.log(inOrderArr);
tree.printPretty();
console.log(postOrderArr);

tree.insert(101);
tree.insert(102);
tree.insert(103);
tree.insert(104);
tree.insert(105);
tree.printPretty();
console.log(tree.isBalanced());
tree.rebalance();

tree.printPretty();
console.log(tree.isBalanced());

levelOrderArr = [];
preOrderArr = [];
inOrderArr = [];
postOrderArr = [];

tree.levelOrderForEach((data) => levelOrderArr.push(data));
tree.preOrderForEach((data) => preOrderArr.push(data));
tree.inOrderForEach((data) => inOrderArr.push(data));
tree.postOrderForEach((data) => postOrderArr.push(data));

console.log(levelOrderArr);
console.log(preOrderArr);
console.log(inOrderArr);
console.log(postOrderArr);
