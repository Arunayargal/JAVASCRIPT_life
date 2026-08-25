
//~ methods of object.
//& craeting an object
let person={
    "frist name" : "aruna",
    age:22,
    gender: "female",
    mail: "arunayargal8@gmail.com",
    "*":"pinky",
    "455" : "dinku",
    skills: ["html", "css","javascript"],
    print: function(){
        console.log("hello i am method(function inside a object)");
        return 1
    },
    adress:{
        pincode: 585101,
        houseno: 14562
    },
}

//& 1. Object.keys(obj_reference/obj_name)
console.log(Object.keys(person));


//& 2. Object.values(obj_reference/obj_name)
console.log(Object.values(person));

//& 3. OBJECT.ASSIGN()
let per1={
    name : "aruna",
    age : 21,
    flag : true,
    a : "b"
}
let person2={
    name : "amit",
    age : 25,
    flag : true,
    IsLoggedIn : false
}
let res = Object.assign({},per1,person2);
console.log(res);


let person1={
    name : "aruna",
    age : 21,
    flag : true,
    a : "b"
}
delete person1.a //*del
person1.name = "pinku"//*modification
person1.address = "pune"
console.log(person1);


//& 4. Object.preventExtensions

Object.preventExtensions(person1)
let secure = Object.isExtensible(person1)
person1.address = "xyz"
person1.address = fgfch = "gyhcn"
delete person1.name
console.log(person1);
console.log(Object.isExtensible(person1));

//& 5. Object.seal()         ---> Only modification is possible 
person1.name = 'rai'
console.log(person1)
console.log(Object.isSealed(person1));
console.log(Object.isFrozen(person1));


person1.name = 'rai'
console.log(person1)
console.log(Object.isFrozen(person1));

//& 6. Object.entries() --> Doesnt change the original object
console.log(Object.entries(person1));

//& 7. Object.fromEntries() --> convert nested array object to an  actual object

let person3={
    name : "aruna yargal",
    age : 21,
    flag : true,
    a : "I am a frontend Developer"
}

let NewNestedArray = Object.entries(person3)
console.log(NewNestedArray);

let data1 =  Object.fromEntries(NewNestedArray);
console.log(data1)


//& 8. Object.defineProperty() --> we can target multiple propertiess
let person4={
    name : "param",
    age : 32,
    flag : true,
    a : " he is a Software Developer"
}

let data = Object.defineProperty(person4,"password",{
    value:"xyz",
    writable: true,
    enumerable: true,
    configurable: false
})
console.log(data.flag2);
data.flag2 = 'ramuu'
console.log(data.flag2);

console.log(Object.keys(data));
delete person4.flag2
console.log(person4.flag2);

//& 9. Object.hasOwn() --> checks whether it is owning that property or not....
let person5={
    name : "ankita hiremath",
    age : 22,
    flag : true,
    a : "she is a backend Developer"
}
console.log(Object.hasOwn(person5,"name"));
console.log(Object.hasOwn(person5,"gender"));
console.log(Object.hasOwn(person5,"age"));
console.log(Object.hasOwn(person5,"flag"));

//& 10. Object.is() -->  it basically helps us to compares property 1 with property 2
let person6={
    name : "pinky choudhary",
    age : 25,
    flag : true,
    a : "she is a Software Developer"
}
console.log(Object.is(90,person6.age));
console.log(Object.is(22,person6.age));