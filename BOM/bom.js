// ? BOM methods
// & 1. window.alert()
// window.alert("hello i am BOM ")
// alert("hello krishna")

// & 2. window.confirm()
// let flag=confirm("are u free now")
// console.log(flag)


// & 3. window.promt()
// console.log(prompt("enter any value: "))


// let num1= prompt("enter 1st value: ")               //promt always returns string
// let num2= prompt("enter 2nd value: ")
// function mul(num1,num2){
//     let res=num1*num2
//     console.log(res)
// }
// mul(num1,num2)


// let num1= Number(prompt("enter 1st value: "))               
// let num2= Number(prompt("enter 2nd value: "))
// function add(num1,num2){
//     let res=num1+num2
//     console.log(res)
// }
// add(num1,num2)

// let mypage;
// function openpage(){
//     window.open("https://google.com")
// }

// function closepage(){
//     window.close(mypage)
//     console.log("task done")
// }


// function prevpage(){
//     window.open("https://youtube.com")
// }
// function nextpage(){
//     window.open("https://instagam.com")
// }


// ? storage
// ! local storage
// function storedata(){
//     localStorage.setItem("name","aruna")
//     localStorage.setItem("age",21)
//     console.log("task done")
// }
// let data=localStorage.getItem("name")
// console.log(data)


// function remove(){
// localStorage.removeItem("age")
// }


// ! session storage 
function storedata(){
    sessionStorage.setItem("name","aruna")
    sessionStorage.setItem("age",21)
    console.log("task done")
}
let data=sessionStorage.getItem("name")
console.log(data)


function remove(){
sessionStorage.removeItem("age")
}