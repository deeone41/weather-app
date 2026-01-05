// variabies
var name = 'dayo'
var age = 50;
var surname = 'jacobs';

// let

let academy = 'atibyan';


academy = 'orisirisi'
// const;

const estate = 'Abimbola estate';




function myName(){
    let newName = 'Olaniran';
};


let myNum = 20;
let num1 = 20.25;

console.log(typeof  num1)


let laptop = 'hp';

const samsung = "jacob's phone";

console.log(typeof laptop)


const isStudent = true;

const isInstructor = false;

console.log(typeof isStudent);


let newVar = null;

console.log(typeof newVar)


let phone = Symbol('Iphone');

const newPhone = 'tecno';


const myCar = {
    name: "Toyota",
    Color: 'Green',
    year: 2016,
}

console.log(myCar.Color, myCar.name);


// const fruits = ['Apple', 'Orange', 'water melon', 'Golden melon']


// console.log(fruits[1])


function sumNum(myName){
    console.log(myName)
}

sumNum('Dayo');
sumNum("Ayo");

const sum = ()=>{
    const value =3+2;
    return value;
}

const minus = (num1, num2)=>{
    const output = num2 - num1
    return output;
}

console.log(minus(3,7))

const add = (num1, num2)=>{
    const output = num1 + num2;
    return output;
}

console.log(add(3,2))

const divide = (num1, num2)=>{
    const output = num1 / num2;
    return output;
}
console.log(divide(6,3))

const multiply= (num1, num2)=>{
    const output = num1 * num2;
    return output;
}
console.log(multiply(4,2))


let number = 20;

console.log(number == '20');

console.log(number === '20');

console.log(number != '20');

console.log(number !== '20');

console.log(number > '30');

console.log(number >= '20');

console.log(number <= '20');

if(number < 10){
    console.log('yes')

}else if(number == 20){
    console.log('number is equals to the number used')
}
else{
    console.log('number is not less than the number used')
}

for(var x = 0; x < 5; x++){
    console.log(x)
}

let isAdult = number >- 18 ? "testing" : false 

console.log(isAdult)

for(var x = 0; x < 5; x++ ){
   console.log(x) 
}

const fruits = ['apple','banana','paw paw','pineapple']

for(const fruit of fruits ){
    console.log(fruit)
}

while (age < 25) {
    console.log(age);
    age++;
}

const paragraph = document.getElementById('paragraph')
console.log(paragraph);

paragraph.style.color = 'red';

paragraph.textContent = 'this was changed using javascript'
