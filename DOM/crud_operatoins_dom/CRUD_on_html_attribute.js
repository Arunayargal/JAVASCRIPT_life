let body=document.body;
// ! task1
//  create h1 tag
let h1=document.createElement("h1");
h1.innerHTML="i am heading 1";

// add attribute id="heading1"
h1.setAttribute('id', "heading1");

// add attribute style="color:red"
h1.setAttribute('style', "color:red");

// add attribute title="master class" 
h1.setAttribute('title', "master class");

// push into body 
body.append(h1);


console.log(h1);

// ! task2:
// create p tag
let p= document.createElement('p');
p.innerHTML='i am a paragraph';


// add attribute ---> id="para1"
p.setAttribute('id', 'para1')


// add attribute ---> class="info"
p.setAttribute('class', 'info')


// add attribute ---> style="color:white; background-color: blue;"
p.setAttribute('style', 'color:white; background-color: blue;')

// push into body
body.append(p)

console.log(p)

// ! -----------------=read -------------------
// get id value of h1
console.log(h1.getAttribute('id'))


// get id value of p
console.log(p.getAttribute('id'))


// get style value of h1
console.log(h1.getAttribute('style'))


// ! -------------------update--------------------
// update "master class" with " pro class" in title of of h1 tag
h1.setAttribute('title','pro class');

// upadte "color:red"; with "color: hotpink" in style of h1 tag
h1.setAttribute('style','color:hotpink')
console.log(h1.getAttribute('color'))


// !-------------------delete---------------------
// remove style attribute of p
p.removeAttribute('style')

p.removeAttribute('class')

h1.removeAttribute('title')
h1.removeAttribute('style')