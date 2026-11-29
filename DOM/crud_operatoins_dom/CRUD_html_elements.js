// CRUD on HTML Elements

// !--------------------------Create-------------------------------
// ?task 1:
// create h1 tag
let h1 = document.createElement('h1');
// console.log(h1)

//* add text - "hello Javascript Developers!!!"
h1.innerText="Hello Developers!!!"
console.log(h1);

//* push into #box1
let box1 = document.getElementById('box1');
box1.appendChild(h1);

// *task2
// create h2, h3, h4 tags
let h2 = document.createElement('h2');
console.log(h2)

//* add text - "hello Javascript Developers!!!"
h2.innerText="Hello Pro Developers!!!"
console.log(h2);

//* push into #box1
let box2 = document.getElementById('box2');
box2.appendChild(h2);



// let h3 = document.createElement('h3');

let h3 = document.createElement('h3');
console.log(h3)

//* add text - "hello Javascript Developers!!!"
h3.innerText="Hello Pro Developers!!!"
console.log(h3);

//* push into #box1
let box3 = document.getElementById('box2');
box3.appendChild(h3);


// let h4 = document.createElement('h4');
let h4 = document.createElement('h4');
console.log(h4)

//* add text - "hello Javascript Developers!!!"
h4.innerText="Hello Pro Developers!!!"
console.log(h4);

//* push into #box1
let box4 = document.getElementById('box2');
box4.appendChild(h4);

//*add text -"Hello Pro(u) Developers 1,2,3"
h2.innerHTML='Hello <u>Pro</u> Developers 1';
h3.innerHTML='Hello <u>Pro</u> Developers 2';
h4.innerHTML='Hello <u>Pro</u> Developers 3';

console.log(h2,h3,h4);


//*push into #box2
let box5 = document.getElementById("box2");
box2.appendChild(h2);
box2.appendChild(h3);
box2.appendChild(h4);
box2.append(h2,h3,h4);


//!-----------update--------------------------
//?------------content update--------------
//update "Hello Developers!!!" with "Welcome Test"
h1.innerText = "Welcome Test Engineers!!!"
            
//update "Hello Pro Developers 2 " with "Hello Pro"
h3.innerHTML="Hello <u>Pro</u> Devops";

// ?------------node update--------------------
//replace h2 tag with p tag in #box2
let p = document.createElement("p");
p.innerHTML="Hello iam Paragraph";
box2.replaceChild(p,h2);


//replace h4 tag with i tag in #box2
let i = document.createElement("i")
i.innerHTML = "Hello Nikita"
box2.replaceChild(i,h4);

// //!-------------delete--------------
// // box1.removeChild(h1)
// // box2.removeChild(i)
// // p.remove();
// // box2.remove();