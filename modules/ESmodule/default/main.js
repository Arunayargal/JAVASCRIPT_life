import impdato from "./dummy.js"
console.log(impdato)

// ? variable name can be changed while importing
// ?` inthe same line we can not destructure like we have done in commanjs if we want to do 
// ? destructuring then we should be 1st stored that in a variable and we can do the destructuring`

//import {impdata,data} from "./dummy.js";        //❌❌❌❌
import obj from "./dummy.js"

let {impdata,data}=obj
console.log(obj)