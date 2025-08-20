// 3. Find Maximum Value (with Nullable)
// Assignment: Add types for arrays and handle the nullable return value.

function findMaxx(arr: number[]): number | null {
  if (arr.length === 0) return null;
  return Math.max(...arr);
}

const value: number[]=[1,5,13,6,7];
const max= findMaxx(value);

if(max!=null){
    console.log(max);
}
else{
    console.log("there are no elements in array.")
}

