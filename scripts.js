//document.write("Hello, World!")
//alert("This is a simple script.")

const a1=1232
console.log(typeof a1)

var myName
myName = "Hari"

let profession = "Software Engineer"


console.log(100/4)
console.log(100%5)

let a=5
a+=3
console.log(a)

let b=10
let c="10"

console.log(b==c)
console.log(b===c)//value and type 

let y=12
let x=10


let time=new Date().getHours()
console.log(time)


if(time<12){
    console.log("Good morning")
}
else if(time>12){
    console.log("Good Afternoon")
}
else
{
    console.log("Good Evening")
}


let sum=0
for(let i=0;i<=10;i++)
{
    sum+=i
}
console.log(sum)



let s=0
for(let i=0;i<=10;i+=2)
{
    s+=i
}
console.log("even sum is "+s)

let student={
    name:"Hari",
    age:22,
    hobby:"Reading"

}
console.log(student)
console.log(student.name)

//arrays

let seasons=["Spring","Summer","Autumn","Winter"]
console.log(seasons)
console.log(seasons.length)
console.log(seasons[1])

for(let i=0;i<seasons.length;i++)
{
    console.log(seasons[i])
}



function evenNumbers(n)
{
    let s=0
    for(let i=0;i<=10;i+=2)
    {
         s+=i
    }
    console.log("even sum is "+s)
    return sum
}
evenNumbers(10)


function yo(age)
{
   if(age>=18)
   {
     return console.log("Person can vote")
   }
   else
   {
    return console.log("Person cannot vote")
   }
}

result=yo()
console.log(result)

yo(22)

//array of objets
const employees=[
    {name:"Hari", age:22},
    {name:"Sita", age:25},
    {name:"Gita", age:28}
]
//for each 
employees.forEach(display)

function display(val)
{
    console.log(val.name)
}

let numbers=[10,20,30,40,50]

const display2=(val)=> console.log(val+5)
numbers.forEach(display2)



//arrow fuctions
/*
function add(a,b)
{
    return a+b
}
*/

const add=(a,b)=> a+b
console.log(add(5,10))    

                                                                
const evenNumbers2=(n)=>
{
    let s=0
    for(let i=0;i<=n;i+=2)
    {
         s+=i
    }
    console.log("even sum is "+s)
    return s
}
evenNumbers2(10)



//document.getElementById("demo").innerText = "Hello, World!"
const X =document.getElementsByClassName("hari")

document.getElementById("demo").innerText = 'This is first paragraph\n' + X[0].innerText

const A=document.querySelector("#output")
A.textContent="This is HAVELLS."

displayDate = () => {
    document.getElementById("ka").innerHTML = Date()
}



    