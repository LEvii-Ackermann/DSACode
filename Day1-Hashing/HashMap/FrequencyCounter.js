// If there is a duplicate

const arr = [1, 2, 1, 3, 2, 1];
const map = new Map()

function count() {
    for(let key of arr){
        if(map.has(key)){
            console.log("It has a duplicate")
            return true;
        }

        map.set(key, true)
    }
    console.log("It has no duplicates")
}

const map1 = new Map()

function countFre() {
    for(let key of arr){
        if(map1.has(key)){
            map1.set(key, map1.get(key) + 1)
        }

        else {
            map1.set(key, 1)
        }

    } 
}

count()
countFre()
for(let key1 of map1){
    let key = key1[0]
    let value = key1[1]

    console.log(key, value)
}

// Because in JavaScript, when you loop through a Map using for...of, each iteration returns a [key, value] pair as an array.

// Example:
// let map1 = new Map([
//     [1, "Apple"],
//     [2, "Banana"]
// ]);

// for (let key1 of map1) {
//     console.log(key1);
// }