// ? Import
let data= require("./dummy.js")
// let print= require("./dummy.js")

// console.log(data)
// print()

// ? receiving data in the form of object
// let object= require("./dummy.js")
// console.log(object)
// console.log(object.Impdata)
// object.print();


// ! instead of using dot and square bracket notation to macces the data we can do destructuring. 
// & destructuring syntax:
// * let obj=> { name= "aruna", age=20}        
// * let {name,age}=obj;
let {Impdata,print,value}= require("./dummy.js")
console.log(Impdata,value)
// console.log(value)
print()