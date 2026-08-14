// single quotes
// let a='aruna';
// console.log(a);
// console.log(typeof a);


//& typeof---> it will act as both keyword and method also in method the expressions are written 
// double quotes
// let b="aruna";
// console.log(b);
// console.log(typeof b);


//& backtiks
// let c=`aruna`;
// console.log(c);
// console.log(typeof c);


//& advantages of backtiks------> we can write multiple lines of string using backtiks.
//^ imp.... string interpolation---> ${}
// let name='aruna';
// let age=21;
// console.log("hai my name is",name, "my age is ",age);
// console.log(`hai my name is ${name} and my age is ${age}`);             //---->template literal 


//& string constructor
//& auto boxing-----> process of converting the normal string into object string using string constructor.
// let text=new String("pinku")
// console.log(text);
// console.log(typeof text);


// let data=`javascrip
// hfhdxgtcgn
// jgfhfjyg
// gvhgvt`
// console.log(data.length);
// console.log(data.length-1);



//^ string methods-----static method
// 1. fromCharcode----> unicode=ascivalue
// let code=String.fromCharCode(72,69,76,76,79)
// console.log(code);

// console.log(String.fromCharCode(128583));
// console.log(String.fromCodePoint(128583));
// console.log(String.fromCharCode(74,97,118,97,83,99,114,105,112,116));


// let str=String.raw`hello\n world ${4+6}`
// console.log(str);

// instance method
// let data="JavaScript";
// let data1="is a good language"

//&at()
// console.log(data.at(3));
// console.log(data.at(-3));

// &charAt()
// console.log(data.charAt(3));
// console.log(data.charAt(-3));

// &charCodeAt
// console.log(data.charCodeAt(1));

//&concat()
// console.log(data.concat(" ", data1));

let data2="i am going to class "
// & includes()----> it accepts substring and returns boolean value
// console.log(data2.includes("to"));
// console.log(data2.includes("to",12));

// &index()----> it accepts substring and returns index value if the substring is not present in the string then it will return -1.
// console.log(data2.indexOf("class",20));


// & lastindex()
// let data3="welcome to javascript to";
// console.log(data3.lastIndexOf("to"));

// &spilt()----> used to convert string into array.
// let data4="welcome to javascript to";
// console.log(data4.split());
// console.log(data4.split(""));               //-----> 1 1 character acts as a item in a array
// console.log(data4.split(" "));               //-----> 1 1 word acts as a item in a array
// console.log(data4.split("a"));
// console.log(data4.toUpperCase());
// console.log(data4.toLowerCase());
// console.log(data4.toLocaleLowerCase());
// console.log(data4.toLocaleUpperCase());

//* difference between touppercase() and tolocaluppercase()

// &trim()-----> it will remove all the whitespaces from the string from left and right side.     and it will not modify the original string instead 
// let string="    aruna   ";
// console.log(string.length);
// console.log(string.trim().length);
// console.log(string);
// console.log(string.trimStart());
// console.log(string.trimStart().length);
// console.log(string.trimEnd());
// console.log(string.trimEnd().length);


// &startswith----> it will give boolean output
// let data3="welcome to javascript javascript to";
// console.log(data3.startsWith("welcome"));
// console.log(data3.startsWith("welcome",2));

// &endswith
// console.log(data3.endsWith(" welcome ",4));
// console.log(data3.endsWith(" to "));

// &repeat
// console.log(data3.repeat(8));

// &padstart
// console.log(data3.padStart(30,"0"));                //*o/p===> 000000welcome to javascript to

// &padend
// console.log(data3.padEnd(30,2));                //*o/p===> welcome to javascript to222222

// &replace()
// console.log(data3.replace("javascript","React"));     

// &replaceall()
// console.log(data3.replaceAll("javascript","React"));                

// &search
// console.log(data3.search(/to/));
// console.log(data3.match(/to/));
// console.log(data3.matchAll("to"));


// &tostring()
// let str=new String("hiii aruna")
// console.log(typeof str);
// console.log(str.toString());
// console.log(typeof str.toString());

// &slice()
// let value= "welcome to javascript life";
// console.log(value.slice(5));                   //^ o/p====> me to javascript life
// console.log(value.slice(5,21)); 
// console.log(value.slice(-5,-2)); 
// console.log(value.slice(21,8));                 //~ if the s.i> e.i then it will give the o/p as empty string



// &substring()
// console.log(value.substring(5,21));                   
// console.log(value.substring(-5)); 
// console.log(value.substring(-5,-2));                   
// console.log(value.substring(21,8));                //~ if the s.i> e.i then it will give the o/p as swap the string


let val= "welcome to javascript life";
// ! Q). remove all the spaces from the string.
// console.log(val.replaceAll(" ",""));


// ! Q). remove wel from the string.
// console.log(val.slice(3));

// ! Q). remove 1st and last character from the string.
// console.log(val.slice(1,25));


// ! Q). check whether the 1st character and last character are same.

console.log(val.at(0) && val.at(-1));

// ! Q). count how many 'a' is available in string.
let count=0;
let character="a";
for (let i of val){
    if (i==character){
        count++;
    }
}
console.log(count);

// ^ Q). replace space with backslash.
console.log(val.replaceAll(" ", "\\" ));

// ~ Q). find the middle character of the string.
console.log(val.length);
console.log(val.slice(val.length/2,val.length/2+1));


// & Q). change only the 1st character to uppercase.
console.log(val.at(0).toUpperCase()+val.slice(1) );


// * Q). swap the 1st and last character.
console.log(val.at(-1)+val.slice(1,-1)+val[0]);
