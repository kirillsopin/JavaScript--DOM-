// // function createPage()
// // {
// // let h1 = document.createElement("H1");
// // h1.textContent = "Практична робота №2";
// // h1.style.textAlign = "center";
// // h1.style.color = "red";
 
 
 
// // let div = document.createElement("DIV");
// // div.id = "wrap";
// // div.style.cssText = `
// // text-align: center;
// // font-size: 18pt;
// // color: blue;
// // `;
// // let p = document.createElement("p");
// // p.textContent = "Я вмію створювати сторінки";
// // div.prepend(p);
 
 
 
// // document.body.prepend(div);
// // document.body.prepend(h1);
// // // let Div =...
// // // Div.id = "wrap"
// // document.body.innerHTML += `
// // <h1 style="text-align: center; color: red;">
// // Практична робота №2</h1>
// // <div id="wrap" style="text-align: center; font-size: 18pt; color: blue;">
// // <p>Я вмію створювати сторінки</p>
// // </div>
// // `
// // }
 
// // createPage()
 
 
// // /**
// //  * Традиційна - Function declaration
// //  * function fname()
// //  * {
// //  * }
// //  * fname()
// //  *
// //  */
// // function hello(name, lname, ...rest)//залишкові параметри
// // {
// //     name = name || "User";
// //     let str = ""+lname+" "+name;
// //     for(let i=0; i<rest.length;i++)
// //     {
// //         if(typeof rest[i] == "String")
// //         str+=' '+rest[i];
// //     }
// //     //alert(str)
// //     return str;
// // }
// // alert(hello("Anna", "Dobrenko","IT"))
 
// // //arguments
// // // let sum =0;
// // //  for(let i=0; i<arguments.length;i++)// name, lname, + ...rest
// // //     {
// // //         if(typeof arguments[i] == "Number")
// // //         sum += arguments[i]
// // //     }
// // //     return sum;
 
// // /**
// //  * Функціональний літерал
// //  * Function Expression
// //  *
// //  * let fName = function() ///При описі подій в JS
// //  * {
// //  *  return
// //  * }
// //  * alert(fName())
// //  *
// //  *
// //  */
 
// // /**
// //  * Стрілкові функції
// //  * Arrow function
// //  *
// //  * let func = (arg1,arg2, ...)=>expression
// //  */
 
// // let sum = (a,b)=>a+b;
// // alert(sum(2,6))//8
 
// // let age = prompt("Age??");
// // let welcome = (age<18)?()=>{alert("OK");alert("Student")}:()=>{alert("No")}
// // welcome(
// //
// // //rgb()
// // function rgb(){
// // var r=Math.floor(Math.random() * (256));
// // var g=Math.floor(Math.random() * (256));
// // var b=Math.floor(Math.random() * (256));
// // var c='#' + r.toString(16) + g.toString(16) + b.toString(16);
// // //return c;
 
// // встановити значення фону сторінки
// // body CSS background-color: c;
// //}
 
// //Вивести таблицю з кольором фону, подібним до шахової дошки. Код оформити у вигляді функції, яка буде приймати три аргументи: fcolor – перший колір таблиці, scolor – другий колір клітинок таблиці, contents – рядок заповнення клітинок, вміст якого має виводитися в таблиці
// // .
// function createTable(fcolor, scolor, content)
// {
//     // fcolor = fcolor || "black"
//     let table = document.createElement('table');
//     table.style.border = '2px solid black';
//     const rows = 8;
//     const cols = 8;
//     for(let i=0;i<rows;i++)
//     {
//         const tr = document.createElement('tr');
//         for(let j=0; j<cols; j++)
//         {
//             const td = document.createElement('td');
//             td.textContent = content;
//             // налаштування стилю
 
//             tr.appendChild(td)
//         }
//         table.appendChild(tr)
//     }
//     document.body.appendChild(table)
// }
// createTable("black", "white", "XXX")
 
 
 
 
//DATE!!
//структура
//YYYY-MM-DDThh:mm:ss.sssZ
/**
 * //властивості та методи
 * --create Date
 * 1. -> NOW
 * let nowDate = new Date()
 *
 * 2. -> КОНКРЕТНА ДАТА
 * nUMBER
 * let exDate = new Date(3120000000000023)
 *
 * 3 - > String
 * let str = "2026-02-19T16:54" // 1 -12
 * let esDate = new Date(str)
 *
 * 4. "Class" Date // 0-11
 * let exDate = new Date(yyyy,mm,dd,hh,mm,ss) // (2026)->
 */
 
//сьогодні
let now = new Date()
console.log(now);
let strBirthDate = "1990-12-06"
let birthDate = new Date(strBirthDate)
console.log(birthDate);
 
let diff = now- birthDate
console.log(parseInt(diff/(1000*60*60*24*365.24)))//роки
// new Date(1990,11,12)
// ДР
 
 
//створити програму, яка виведе скільки часу пройшло від відкриття
// сторінки до моменту коли коли користувач натиснув кнопку
 
const start = new Date();
let end = new Date();
 function myBtnClick()
 {
    end = new Date();
    console.log(`Time: ${parseInt((end-start)/1000)}`)
 }
 console.log(`Time: ${parseInt((end-start)/1000)}`)
 
 //Date -> String
 // toString() date, time
 //toTimeString()//time
 //toDateString()//Date - yyyy-mm-dd
 //toLocaleString()// locale
console.log(start.toDateString())
console.log(start.toTimeString())
console.log(start.toString())
console.log(start.toLocaleString())
// get, set
let today = new Date();
today.setDate(today.getDate()-1)
console.log(today)
//останній день поперед. місяця
today.setDate(0);
 
//let timer = setInterval("alert('Hello')",4000)
//
//clearTimeout(timer)
let clock = document.getElementById("clock");
let t_clock = new Date();
clock.textContent = t_clock.toLocaleTimeString()
 
 let interval = null;
 let stratInterval = ()=>
 {
    //interval = setInterval(setClock,1000)
    //interval = setInterval(function(){},1000)
    interval = setInterval(()=>{
        t_clock.setSeconds(t_clock.getSeconds()+1)
        clock.tetContent = t_clock.toLocaleTimeString()
    },1000)
    
 }
 stratInterval ();

 let stopClock = ()=> clearInterval(interval)
 