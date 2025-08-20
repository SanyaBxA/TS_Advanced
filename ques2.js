// 2. Sum Numbers in an Array
// Assignment: Add proper types to the array and function.
function sumArray(nums) {
    return nums.reduce(function (acc, num) { return acc + num; }, 0);
}
var nums = [3, 7, 9];
var tot = sumArray(nums);
console.log(tot);
