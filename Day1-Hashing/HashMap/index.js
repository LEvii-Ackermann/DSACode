const map = new Map()

map.set("name", "Naved")
map.set("age", 15)
map.set("duplicate", 1)

console.log(map)

for( let key of map ){
    console.log(key)
}

for(let entry of map){
    let key = entry[0]
    let value = entry[1]

    console.log(key)
    console.log(value)
} 


console.log(map.get("age"))


console.log(map.has("name"))
console.log(map.size)

console.log(map)

map.set("duplicate", map.get("duplicate") + 5)

console.log(map)