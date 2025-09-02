// var a = 10;
// if (a > 5) {
//   document.write("a is greater than 5");
// } else {
//   document.write("a is not greater than 5");
// }

// (a > 5)
//   ? (a == 7)
//     ? document.write("a is equal to 7")
//     : document.write("a is greater than 5")
//   : document.write("a is not greater than 5");

// immediately invoked function expression (IIFE)
(function square_number(num) {
  document.write("Square of " + num + " is: " + num * num + "<br>");
})(5);

// Function example
function area(length, width) {
  return length * width;
}
b = area(5, 10);
document.write(
  "Area of rectangle with length 5 and width 10 is: " + b + "<br>"
);

// Array example
let arr = new Array();
arr[0] = "Hello";
arr[1] = "World";
document.write("Array elements: " + arr[0] + " " + arr[1] + "<br>");

firstArray = [1, 2, 3, 4, 5];
secondArray = [6, 7, 8, "hello", 10];
firstArray = firstArray.concat(secondArray);

firstArray.shift(); // remove first element
firstArray.pop(); // remove last element
firstArray.unshift(0); // add element at the beginning
firstArray.push(11); // add element at the end
firstArray.splice(2, 1, 9); // replace element at index 2 with 9
firstArray.slice(1, 3); // extract elements from index 1 to 3

// loop
// for (let i = 0; i < firstArray.length; i++) {
//   document.write(firstArray[i] + "+");
// }

num = [1, 2, 3, 11, 34, 4, 5, 6, 7, 8, 9, 10];
num.sort((a, b) => a - b); // sort array in ascending order
document.write("Sorted array: " + num.join(", ") + "<br>");

// concatenate array
document.write("Concatenated array: " + firstArray.join(", ") + "<br>");

var arr2d = [
  [1, "a"],
  [2, "b"],
  [3, "c"],
];

for (let i = 0; i < arr2d.length; i++) {
  for (let j = 0; j < arr2d[i].length; j++) {
    document.write(arr2d[i][j] + " ");
  }
  document.write("<br>");
}
