// console.log("hello")
// ? we can set custom date and time with the help of date object.
// let mydate=new Date()
// console.log(mydate)
// console.log(mydate.toString())
// console.log(mydate.toLocaleDateString())
// console.log(mydate.toTimeString())

// & set the date
// let mydate=new Date("2025-01-20") //? if we give the date in string format then month will start with 1 ,,, without string month will start will start with 0 
// let mydate=new Date(2025,0,20)
// console.log(mydate)
// console.log(mydate.toString())
// console.log(mydate.toLocaleDateString())

// let mydate=new Date(2004,9,24,20,00,30)
// console.log(mydate.toLocaleDateString())
// console.log(mydate.toTimeString())


// & getter method of the date
// let mydate=new Date()
// console.log(mydate.getFullYear())
// console.log(mydate.getDate())
// console.log(mydate.getDay())
// console.log(mydate.getHours())
// console.log(mydate.getMilliseconds())
// console.log(mydate.getMonth())
// console.log(mydate.getSeconds())
// console.log(mydate.getTime())
// console.log(mydate.getTimezoneOffset())
// console.log(mydate.getUTCFullYear())
// console.log(mydate.getUTCDate())
// console.log(mydate.getVarDate)

// & setter method to set the date
let mydate=new Date()
console.log(mydate.setFullYear(2025))
console.log(mydate.setMonth(1))
console.log(mydate.setHours(12))
console.log(mydate.setMinutes(30))
console.log(mydate.setSeconds(5))
// console.log(mydate.setTime(10))
console.log(mydate.toString())
