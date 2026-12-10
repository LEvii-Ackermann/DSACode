//first try is wrong because in this we are not checking the duplicates
function firstTry(s1, s2){
    const map1 = new Map()
    const map2 = new Map()

    for(let i = 0; i < s1.length; i++){
        map1.set(s1[i], i)
    }
    console.log(map1)
    for(let i = 0; i < s2.length; i++){
        map2.set(s2[i], i)
    }
    console.log(map2)

    for(let key of map1.keys()){
        if(!map2.has(key)){
            return false
        }
    }
    return true
}

const ans = firstTry("anagram", "nagaram")
console.log(ans)


// 2nd try
console.log("--------Second--------")
function secondTry(s1, s2){
    const map1 = new Map()
    const map2 = new Map()

    if (s1.length !== s2.length) {
        return false;
    }

    for(let i = 0; i < s1.length; i++){
        if(map1.has(s1[i])){
            map1.set(s1[i], map1.get(s1[i]) + 1)
        }

        else{
            map1.set(s1[i], 1)
        }
    }

    for(let i = 0; i < s2.length; i++){
        if(map2.has(s2[i])){
            map2.set(s2[i], map2.get(s2[i]) + 1)
        }

        else{
            map2.set(s2[i], 1)
        }
    }

    console.log(map1)
    console.log(map2)

    for(let [key, value] of map1){
        if((map2.has(key) && map2.get(key) !== value) || !map2.has(key)){
            return false
        }
    }
    return true
}

const ans2 = secondTry("anagram", "nagapam")
console.log(ans2)


/*
Valid Anagram

Approach 1:
- Create frequency map for both strings.
- Compare frequencies.

Time: O(n)
Space: O(n)

Approach 2 (Better):
- Create frequency map for first string.
- Decrease counts using second string.
- If char missing or count < 0 => false.

Time: O(n)
Space: O(n)

Pattern:
Count from first string.
Subtract from second string.
*/



/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t) {
    const map = new Map()
    if(s.length !== t.length){
        return false
    }

    for(let elem of s) {
        map.set(elem, (map.get(elem) || 0) + 1)
    }

    for(let elem of t){
        if(!map.has(elem)){
            return false
        }

        map.set(elem, map.get(elem) - 1)

        if(map.get(elem) < 0){
            return false
        } 
    }

    return true
};