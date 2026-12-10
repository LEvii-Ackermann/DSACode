/*
Approach: Variable Sliding Window + HashMap

- Map stores the frequency of each character.
- K = high - low + 1 (current window length).
- map.size = number of distinct characters.
- If map.size < K, duplicates exist in the window.
- Shrink from the left until map.size === K.
- Update max length after shrinking.

Time: O(n)
Space: O(min(n, k))
*/
// In this i do not have to check map.size > k condition because it is not posible map.size will always be less than windows length

var ansUsingMap = function(s) {
    let high = 0;
    let low = 0;
    let max = 0;
    const map = new Map()

    while(high < s.length){
        map.set(s[high], (map.get(s[high]) || 0) + 1)

        // Calculate length to use as k
        let K = high - low + 1

        while (map.size < K) { 
            low++
            map.set(s[low - 1], map.get(s[low - 1]) - 1)              // I am doing here low-1 you can also use low and then increment low at the end
            
            if(map.get(s[low-1]) === 0){
                map.delete(s[low-1])
            }

            K = high - low + 1
        }

        max = Math.max(K, max)

        high++
    } 
    return max
}


/*
Approach: Variable Sliding Window + HashSet

- Set stores unique characters in the current window.
- Before adding s[high], check if it already exists.
- If duplicate exists, remove characters from the left.
- Once duplicate is removed, add the current character.
- Update max length of the valid window.

Time: O(n)
Space: O(min(n, k))
*/

var ansUsingSet = function(s) {
    let high = 0
    let low = 0
    let max = 0
    const set = new Set()

    while (high < s.length) {

        while(set.has(s[high])){
            low++
            set.delete(s[low-1])
        }

        set.add(s[high])

        let length = high - low + 1
        max = Math.max(max, length)

        high++
    }

    return max
};