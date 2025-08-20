// 3. Find Maximum Value (with Nullable)
// Assignment: Add types for arrays and handle the nullable return value.
function findMax(arr) {
    if (arr.length === 0)
        return null;
    return Math.max.apply(Math, arr);
}
var values = [1, 5, 13, 6, 7];
var maxi = findMax(values);
if (maxi != null) {
    console.log(maxi);
}
else {
    console.log("there are no elements in array.");
}
