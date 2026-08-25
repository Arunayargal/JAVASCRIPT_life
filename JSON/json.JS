//! json is in the form of "key" : "value" pair
//! difference between object and json
//! object cann't understandable by all the servers/system and heavier in the weight
//~ json is way to showcase the data and is less weight compared to object.     -----> in json double quotes are mandatory.

// let jsondata={
//     "name": "aruna",
//     "age":21,
//     "isstudent": false,
//     "flag": null,
// "flag1": undefined,             //~ undefined, function and date method are not acceptable in json.
//     "skills":["js","html","css"],
//     "address":{
//         "street":"123hwesg",
//         "pincode": 585101,
//         "city":"pune"
//     }
// }
// console.log(jsondata);
// console.log(typeof jsondata);


//& methods
//~ 1.json.parse()------> converts a JSON string to a Javascript object.
//~ 2. json.stringify()-----> converts a JSON object to a Javascript strings.

let userdata={
    name: "aruna",
    age: 21,
    flag: false
}
let jsonconvdata= JSON.stringify(userdata)
console.log(userdata);
console.log("converting object to json");
console.log(jsonconvdata);
console.log(JSON.stringify(typeof jsonconvdata));

let jparsedata= JSON.parse(jsonconvdata)
console.log(jsonconvdata);
console.log("converting back to objecct"); 
console.log(jparsedata);
console.log(JSON.stringify(typeof jparsedata));