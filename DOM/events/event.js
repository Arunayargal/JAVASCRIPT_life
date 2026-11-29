// ? events in dom
// & types of handling events
// ~ 1. inline event

// function sayhello(){
//     alert("hello miss👋👋👋")
// } 

// ~ 2. handling the event by dom
// let btn=document.getElementById("btn")
// btn.onclick=function(){
//     alert("hello aruna")
// }


// ~ 3. using addEventyListener
// let btn=document.getElementById("btn")
// btn.addEventListener("click",()=>{
//     alert("hello")
// })

// ? creation phase
// * createElement
// let div=document.createElement("div")
// let h1=document.createElement("h1")
// console.log(div)
// console.log(h1)
// h1.textContent="welcome to js"
// document.body.append(h1)

let img= document.createElement("img")
console.log(img)
img.setAttribute("alt","nature image")
img.setAttribute("src","https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-44947671.jpg")
document.body.append(img)
img.style.height="200px"
img.style.width="200px"
img.style.paddingLeft="600px "
img.style.paddingTop="250px "