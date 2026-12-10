//1st try
function firstTry(strs) {
    const arr = []
    for(let i = 0; i < strs.length; i++){

        let duplicate = false
        for(let group of arr){
            if(group.includes(strs[i])){
                duplicate = true
                break
            }
        }
        if(duplicate){
            continue;
        }

        const map = new Map()
        const arr2 = []
        for(let char of strs[i]){
            if(map.has(char)){
                map.set(char, map.get(char) + 1)
            }
            else{
                map.set(char, 1)
            }
        }
        console.log(map)
        arr2.push(strs[i])

        for(let j = i+1; j < strs.length; j++){
            const copyMap = new Map(map)
            let valid = true
            for(let char of strs[j]){
                if(strs[i].length !== strs[j].length){
                    valid = false
                    break
                }
                if(!copyMap.has(char)){
                    valid = false
                    break
                }
                copyMap.set(char, copyMap.get(char) - 1)
                if(copyMap.get(char) < 0){
                    valid = false
                    break
                }
            }
            if(valid){
                arr2.push(strs[j])
            }    
        }
        arr.push(arr2) 

    }
    console.log(arr)
}

const ans = firstTry(["eat","tea","tan","ate","nat","bat"])


// BRUTE FORCE APPROACH
// 1. Pick one string
// 2. Create frequency map of characters
// 3. Compare with remaining strings
// 4. If character frequency matches -> anagram
// 5. Add valid anagrams to same group
// 6. Skip already grouped words

// TC: O(n² * k)
// n = number of strings
// k = average string length

// Pattern Used:
// HashMap (frequency counting)


//2nd try
console.log("--------Second--------")

function secondTry(strs) {
    const map = new Map();

    for(let elem of strs) {
        const sortedElem = elem.split("").sort().join("");
        if(map.has(sortedElem)){
            map.get(sortedElem).push(elem)
        }
        else {
            map.set(sortedElem, [elem])
        }
    }

    return Array.from(map.values());
}

const ans2 = secondTry(["eat","tea","tan","ate","nat","bat"])
console.log(ans2)

// OPTIMIZED APPROACH
// 1. Sort each string to create a common key
// 2. Same sorted key => same anagram group
// 3. Store groups using HashMap

// TC: O(n * k log k)
// n = number of strings
// k = average string length

// Pattern:
// HashMap + Sorting



//return Array.from(map.values()); in place of this 
// const ans = [];

// for (let value of map.values()) {
//     ans.push(value);
// }

// return ans;



// Why?
// - split() → Keeps the entire string as one element: ["eat"]
// - split("") → Splits into characters: ["e", "a", "t"]
// - sort() → Sorts characters: ["a", "e", "t"]
// - join("") → Combines them: "aet"