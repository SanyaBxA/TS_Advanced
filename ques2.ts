


// 2. Sum Numbers in an Array
// Assignment: Add proper types to the array and function.
function sumArray(nums: number[]):number {
  return nums.reduce((acc:number, num:number) => acc + num, 0);
}

const nums = [3, 7, 9];
const tot= sumArray(nums);

console.log(tot);
