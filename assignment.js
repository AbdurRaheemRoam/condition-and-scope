let r=14
let s= 25
const sum = Number(r) + Number(s)
 console.log("The sumation of all is" + sum ) 

 let first ="marketDay"
let value ="Tuesday"

console.log("the next" +  first + "is" +  value)

alert("if not javascript what other language do you want to learn")
alert("why pressing any key.. please dont")

alert("dont press any key here")

//data type in exidstence are string Number, null, boolean, unbdefined and symbol which is not coomon

let name="AbdurRaheem";
let age=22;
let score="4.3";
let baby=""
let coolBath= true;
//boolean datatype is either true or false not yes or no

console.log (name + "is" + age + "score" + "won scholarshi to study abroaad")
console.log(typeof  name)
console.log(typeof coolBath)
// concatenation is use to build up long information involvinng many variables and written words

console.log('my nmae is + name+ and im +age+ years old')
// thre above doesnt see variable because all are seen as string
console.log('my nmae is' + name+ 'and im' +age+ 'years old')
// The above appears well because only the string are put in string
console.log('my name is ${name} and i am ${age} years old')
// it doesnt still show because its not the right way .. see the correct form above
console.log(`my name is ${name} and i am ${age} year old`)
 // template string
 const hello = `my name is ${name} and i am ${age} year old`
 console.log(hello  )
 console.log(name.toUpperCase())
 console.log(name.toLowerCase())
 console.log(name.substring(0,5))
 console.log(name.split(""))
  let bee = "phone, laptop, building, houses, technology, cctv, camera"
  console.log(bee.toString(","))
  // array methods. for every method it must end with bracket()

  let food = ["yam","beans","rice", "eba", "Amala", "potatos" ]
  console.log(food)
  console.log(food.lenght)
  food.push("semo")
  //push unshift, pop, indexof shift.
  food.push("friedYam")
    food.unshift("Moimoi")
    food.pop();
    food.shift();
 // shift to remove the first, unshift to add the first, pop to removw the last and push to add the last

  console.log(food)

  //move to object, we can have set of array in an object.
  const person = {
    firstName: "Olalekan",
    lastName:"AbdurRaheem",
    age:22,
    hobies:["football","tennnis","rugby", "Basketball"],
    address : {
        street:"no 45",
        city:"Ede",
        area: "Oke mapo Area",
    }
  }
person.email="abdulraheemolalekan6.gmail.com"

console.log(person)
//ADVANCE OBJECT REPRESENTATION
const{firstName, lastName,email} = person;
console.log(person);
console.log(person.email);
// in an object there could be several arrays
// also in an array, there could be some objects.
const team = [
  { name: "Alice", role: "Developer", age:21 },
  { name: "Bob", role: "Designer" },
  { name: "Charlie", role: "Manager" }
];
console.log(team)

const todoList =[
    {
        id:1,
        task: "develop a simple project",
        isCompleted: true
    },
    {
        id :2,
        task: "pick up the children in children",
        isCompleted: true
    },
    {
        id : 3,
        task: "reach out to dad in the night",
        isCompleted: false
    }
]
console.log(todoList.task)
// NOTE DATA IS RECIEVE AND SEND TO SERVER IN JSON FORMAT
//Exactly how to send data to a server
//iteration of old numbers
for (let i=1; i<50; i+=2){
    console.log(`these are stylishly known as prime mumber ${i}`);
    console.log(`these are prime numbers ${i}`);
}
const todoListJSON = JSON.stringify (todoList)

//console.log(todoListJSON)
//come back to check this line and its fault

//for loop in javascript for loop always have three conditions
// declaration, start point and loop through.

for( let i=2; i < 100; i++){
    console.log(i);
}

//there is for loop   and also while loop
// i have learnt that catenation can be done in two ways using plus + and dolar sign with curly bracket${}
for(let i=3; i<= 40; i++){
    console.log(`for loop number `+(i));
    console.log(`for loop number: ${i}`);
}
//as we know loop come with three conmditions the declaration, limit and iteration
let i=0;
while(i < 9){
    console.log(i);
    i++;
}
//how to loop through an array using a for loop
const todoLister =[
    {
        id:1,
        task: "develop a simple project",
        isCompleted: true
    },
    {
        id :2,
        task: "pick up the children in children",
        isCompleted: true
    },
    {
        id : 3,
        task: "reach out to dad in the night",
        isCompleted: false
    }
]
for (let i=0; i<todoLister.length; i++){
    console.log(todoLister[i]);
}
// what does this gives as result
 for (let t of todoLister){
    console.log(todoLister[1]);
 }
 // obssrevation shows that most time my .text doesnt work..nooo it work but there was no .text in the object .. Ans


 let a = 1;
 let b = 2;
 let c = 3;
 let d = 5;
 let e = 6;
 let f = 7;
 let g = 8;
 let h = 9;
 let j= 0;


const sumate = Number(a) + Number(b);
const divide = Number(h)/Number(c);
const minus = Number(f)-Number(c);
const times = Number(d) * Number (f);


console.log(sumate);
console.log(divide);
console.log(minus);
console.log(times);