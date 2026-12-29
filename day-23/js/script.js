
// A function that greets
function greeting(name){
    console.log(`Hello!  ${name}, you are welcome`);
}
greeting('Aloyius');
greeting('Melody')

// A function that add and uses return to give back the sum
function add(a, b){
    return a + b;
}
let sum = add(20, 30)
console.log(`When you sum 20 and 30, the answer is ${sum}`);

// A discount calculator
function calculateDiscount(price, percent){
    return discount = price - price * (percent/100);
    
}

let finalPrice = calculateDiscount(100, 20);
console.log('The Discount of 20% 0n 100Naira is: ', finalPrice)

// Function that returns true or false

// function isAdult(age){
//     if (age >= 18){
//         return 'True, you are above 18';  
//     }else{
//         return 'False, you are below 18'
//     }
// }
// console.log(isAdult(23));
// console.log(isAdult(17));

//Rewriting one of my function as an arrow function

const isAdult = (age) => {
    if (age >= 18){
        return 'True, you are above 18';  
    }else{
        return 'False, you are below 18';
    }
};
console.log(isAdult(23));
console.log(isAdult(17));
