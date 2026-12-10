const set = new Set()

set.add(1)
set.add("naved")

console.log(set)

for(let element of set){
    console.log(element)
}


//Create a array of this 
const arr = []

for(let element of set){
    arr.push(element)
}

console.log(arr)
for(let element of arr){
    console.log(element)
}