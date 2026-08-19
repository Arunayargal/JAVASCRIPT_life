//~ object---> programatical representation of real world entity.
//~ data will be stored in key value pairs.
//~ performing crud operation is easy compared to array
//~ difference between function and method
//~ method----> a function which is written inside a object.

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
console.log(person);
console.log(person.name);
console.log(person.mail);
console.log(person["gender"]);
console.log(person["frist name"]);
console.log(person["*"]);
console.log(person[455]);
console.log(person.skills[2]);
person.print()
console.log(person.adress.pincode);
person["print"]()
console.log(person["adress"]["pincode"]);


//~ methods of object.
//& 1. Object.keys(obj_reference/obj_name)
console.log(Object.keys(person));


//& 2. Object.values(obj_reference/obj_name)
console.log(Object.values(person));

//~ 