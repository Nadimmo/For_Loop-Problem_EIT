//Problem -1
for (let i = 1; i <= 10; i++) {
  console.log('Print of Number 1 to 10:', i)
}


//Problem -2
for (let x = 5; x <= 50; x+=5) {
  console.log('Multiplication Table of 5:', x)
}


//Problem -3
let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum += i;
}
console.log('Sum of First 10 Natural Number:', sum)


//Problem -4
for (let y = 1; y <= 20; y++) {
  if (y % 2 == 0) {
    console.log('Even Numbers Between 1-20:', y)
  }
}

//Problem -5
let numbers = [2,4,5,3,8,68];
for (let num of numbers) {
  console.log('Each Element of an Array:', num)
} 