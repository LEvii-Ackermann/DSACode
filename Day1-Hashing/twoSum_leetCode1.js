const arr = [2, 7, 11, 15]

// 1st try
const map = new Map()
const target = 9

for(let i = 0; i < arr.length; i++){              // create a map of arr
    map.set(arr[i], i)
}

console.log(map)

for(let [key, value] of map){                     // in this compare and find the ans   
    const ans = target - key                       

    if(map.has(ans) && value !== map.get(ans)){
        console.log(value, map.get(ans))
        break
    }
}


// 2nd try
function twoSum2(arr, target) {
    const map2 = new Map()
    for(let i = 0; i < arr.length; i++) {
        let complement = target - arr[i]

        if(map2.has(complement)){
            return [map2.get(complement), i];
        }

        map2.set(arr[i], i)
    }
}

const ans2 = twoSum2([2, 7, 11, 15], 9)
console.log(ans2)



/*
TWO SUM HASHMAP APPROACH

1. Loop through array.
2. Find complement:
   complement = target - arr[i]

3. Check if complement already exists in map.
   if (map.has(complement))
      return [map.get(complement), i]

4. If not found, store current number and its index.
   map.set(arr[i], i)

Why store after checking?
To avoid using the same element twice.

Example:
arr = [2, 7, 11, 15]
target = 9

i = 0
complement = 7
map = {}
store 2 => 0

i = 1
complement = 2
map has 2
return [0, 1]

Pattern to Remember:

complement = target - arr[i]

if (map.has(complement)) {
    return [map.get(complement), i]
}

map.set(arr[i], i)

*/