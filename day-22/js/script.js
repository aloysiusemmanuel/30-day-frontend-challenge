//Arrays of 5 hobbies

const hobbies =['Football', 'Watching Cartoons', 'Reading', 'Designing web pages', 'Playing Scrabble']
console.log(hobbies[0]);    //printing the first item
console.log(hobbies.length); //printing the number of items

//Adding an item
hobbies.push('Travelling')
console.log(hobbies)

//Removing the last item
hobbies.pop(4)
console.log(hobbies)

//for loop that prints the number 1 to 10
for (let n = 1; n <= 10; n++){
    console.log(n);
}

//loop to times table
const seven = 7
for (let i = 1; i <= 12; i++){
    console.log(`${i}. ${seven} x ${i} = ${seven * i}`)
}

//using a for...of loop to print every hobby
let n = 1;
for (const i of hobbies){
        console.log(`${n}. ${i}`);
        n++;
    }  

//while loop that counts downward

let x = 5;
while (x >= 1){
    console.log(x);
    x--;
}
console.log('GO!');
