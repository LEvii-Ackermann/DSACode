var totalFruit = function(fruits) {
    let high = 0;
    let low = 0;
    let maxLength = 1;
    const map = new Map();

    while(high < fruits.length) {
        map.set(fruits[high], (map.get(fruits[high]) || 0) + 1)

        while(map.size > 2){
            low++

            map.set(fruits[low-1], map.get(fruits[low-1]) - 1)
            if(map.get(fruits[low-1]) === 0){
                map.delete(fruits[low-1])
            }
        }

        let length = high - low + 1;
        maxLength = Math.max(maxLength, length)

        high++
    }

    return maxLength
};

const ans = totalFruit([3,3,3,1,2,1,1,2,3,3,4])
console.log(ans)

// same approach as longest substring with k uniques 
// just here as we have at most 2 in the que 
// So, both map.size < 2, map.size === 2 can be the answers 

// Time Complexity: O(n) — Both high and low move forward at most n times. Even with nested while loops, it is O(n), not O(n²).
// Space Complexity: O(1) — The Map stores at most 3 distinct fruit types at any moment.