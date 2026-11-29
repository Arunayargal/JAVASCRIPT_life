// ? window is only exists in browser,,,,,, out of the browser it is not possible
// ? in nodejs we can use global and globalThis(introduced in new version bcz it will work on all the environment) instead of window
// ? node----> each and every part of dom
// console.log(window)
// console.log(global)
// console.log(globalThis)



/*
*  DOM selectors (selection phase)
- document.getElementById()
- document.getElementsByClassName()
- document.getElementByTagName()
- document.querySelector()
- document.querySelectorAll()
*/

// ! id
// ? It will target an element by id.
// ? It will return only the 1st matching element/node.
// let p1= document.getElementById('para1')
// console.log(p1);

// let p2= document.getElementById('para2')
// console.log(p2);

// let p3= document.getElementById('para3')
// console.log(p3);

// ! class name
// ? It will target an element based on the class name.
// ? It will return all the matching elements/nodes.
// let d1= document.getElementsByClassName('demo1');
// console.log(d1);

// let d2= document.getElementsByClassName('demo2');
// console.log(d2);


// ! tag name
// ? It will target an element based on the tag name.
// ? It will return all the matching elements/nodes.
// let bTags= document.getElementsByTagName('b');
// console.log(bTags); 

// let iTags= document.getElementsByTagName('i')[2];
// console.log(iTags);

// let uTags= document.getElementsByTagName('u');
// console.log(uTags);

// let pTags= document.getElementsByTagName('p');
// console.log(pTags);

// ! querySelector()
// ~ id
// let qsId= document.querySelector('#para2');
// console.log(qsId);

// // ~ class
// let qsClass= document.querySelector('.demo1');
// console.log(qsClass);

// // ~ tag
// let qsTag= document.querySelector('b');
// console.log(qsTag);


// ! querySelectorAll()
// ~ id
// let qsaId= document.querySelectorAll('#para2');
// console.log(qsaId);

// // ~ class
// let qsaClass= document.querySelectorAll('.demo1');
// console.log(qsaClass);

// // ~ tag
// let qsaTag= document.querySelectorAll('b');
// console.log(qsaTag);


// * manipulation phase
// & textcontent---> getting and setting the text from the html
// // let data= document.getElementById("para")
// // console.log(data.textContent)

// // data.textContent= "i enjoy learning web technology"

// & innerHtml-----> it will extract(get and set) the complete element
// // let data= document.getElementById("para")
// // console.log(data.innerHTML)
// // data.innerHTML="<h1> i learnt html </h1>"

// & innertext------> used to extract the visible content 
// let data= document.getElementById("para")
// console.log(data.innerText)              //?  innertext hidden content will not be displayed 
// console.log(data.textContent)

// * attribute phase
//! 1. getAttribute
// let img= document.getElementsByTagName("img")[0]
// let data = img.getAttribute("src")
// // let data = img.getAttribute("sc")               //!o/p==> null
// console.log(data)

// let para=document.getElementsByTagName("p")

//! 2. setAttribute("attribute", "value")
// img.setAttribute("title","nature image") 

//! 3. remove
// let rem = img.removeAttribute("alt")
// console.log(rem)

//! 4. hasAttribute
// let has=img.hasAttribute("alt")
// console.log(has)

// * styling phase
// ~ syntax===>    element.style.......(it will apply inline styling)\

let box=document.getElementsByTagName("div")[0]
console.log(box)

box.style.backgroundColor="hotpink"
box.style.width="100px"
box.style.height="200px"
box.style.alignContent="center"