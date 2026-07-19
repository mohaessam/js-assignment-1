///////////////////////q1-Convert the string "123" to a number and add 7.///////////////////////////
let str = "123";
console.log(Number(str) + 7);
//////////////////////q2-Check if the given variable is falsy and return "Invalid" if it is.///////////////////////////
let num = 0;
if (!num) {
  console.log("Invalid");
}
//////////////////////q3-Use for loop to print all numbers between 1 and 10, skipping even numbers using continue///////////////////////////
for(let i=1;i<=10;i=i+2){
  console.log(i);
}
////or///
for (let i = 1; i <= 10; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}
///////////////////////q4-Create an array of numbers and return only the even numbers using filter method.///////////////////////////
let numbers = [1, 2, 3, 4, 5,];
for(let i=0;i<numbers.length;i++){
  if(numbers[i]%2==0){
    console.log(numbers[i]);
  }
}
//////////////////////q5-Use the spread operator to merge two arrays, then return the merged array.////////////////////////////
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];

console.log(mergeArrays(array1, array2));
