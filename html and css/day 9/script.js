//functions declaration
function myfunction(a,b){
    console.log(a-b)
}
function myfunction(a,b){
    console.log(a+b)
}
myfunction(3,1)
//function expression
const fun = function(a,b){
    console.log(a+b)
}
fun(12,13)
//arrow function
const hfun = (a,b) => {
    return a+b
}
console.log(hfun(1,2))
const hhfun = (a,b) => a+b
console.log(hfun(1,2))

//arrays
let data1=[12,"gun","ece",99]
let data2=[1,"bun","a1",11]
let newdata=[2003,...data1,"history",...data2,"hello"]
console.log(newdata)
for (let i=0;i<data1.length;i++) {
    console.log(data1[i])
}
//add and remove from only last of list
data1.push(100)
console.log(data1)
data1.pop()
console.log(data1)
//add and remove from only first of list
data1.unshift(0)
console.log(data1)
data1.shift()
console.log(data1)

//objects(json or dictionary)
let data=[
    {
        id:412,
        name:"ganesh",
        age:22,
        course:["python","ai"]
    },
    {
        id:416,
        name:"nikhil",
        age:21, 
    }
]
console.log(data[0])
console.log(data[0].course[1])