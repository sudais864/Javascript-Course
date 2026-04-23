// //Primitive



// // 7 Types :String ,Number,Boolean,Null,undefined,Symbol(unique),Bigint

// const score = 100
// const scoreValue = 100.3

// const isloggedIn = false
// const outsideTemp = null
// let userEmail;

// // const id = Symbol('123')
// // const anotherId = Symbol('123')

// // console.log(id === anotherId);


// // const bigNumber = 121312432132n

// //Reference types (Non Primitive)

// // Array ,Objects ,Fuctions

// // const heros = ["ALi","Ahmad","Ajmal"]
// // let myObj = {
// //     name : "Saadi",
// //     age:21, 
// // }

// const myFuction = function(){
//     console.log("hello Saadi");
// }

// console.log(typeof outsideTemp)



// Stack (Primitive)
//Heap (Non Primitive)

let myName = "Saadi"

let anothername = "khan"

console.log(myName);

console.log(anothername);

let userOne = {
    email:"abc@gmail.com",
    gmail:"user@gmail.com"
}

let usertwo = userOne

usertwo.email = "saadi@google.com"
console.log(userOne.email);
console.log(usertwo.email);

