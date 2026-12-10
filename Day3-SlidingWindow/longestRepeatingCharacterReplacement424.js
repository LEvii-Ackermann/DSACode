/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function(s, k) {
    let low = 0;
    let high = 0;
    let ans = 1;
    let maxFreq = 0;
    let map = new Map();

    while(high < s.length){
        map.set(s[high], (map.get(s[high]) || 0) + 1)

        maxFreq = Math.max(maxFreq, map.get(s[high]))          // Use to know the max frequency of a Character

        let length = high - low + 1;
        let diff = length - maxFreq;        

        while(diff > k){
            low++
            map.set(s[low-1], map.get(s[low-1]) - 1)

            if(map.get(s[low-1]) === 0){
                map.delete(s[low-1])
            }

            length = high - low + 1
            diff = length - maxFreq
        } 

        ans = Math.max(ans, length)
        high++
    } 
    return ans
};

//Space: O(1) — The Map contains at most 26 uppercase English letters.

/*
LC 424 - Why don't we recalculate maxFreq while shrinking?

- maxFreq stores the highest frequency seen so far.
- While expanding, update maxFreq if a higher frequency appears.
- While shrinking, decrease the Map frequency but NOT maxFreq.
- maxFreq may become stale (larger than the actual frequency).
- This may allow an invalid window, but it won't produce
  an incorrect larger answer.

WHY?
- Suppose maxFreq = 4 and k = 1.
- We have already found a valid window of length 5.
- Even if maxFreq becomes stale, the answer stays at most 5.
- To reach length 6, maxFreq must increase to at least 5.
- That requires a character to genuinely reach frequency 5.

KEY: We only need the longest LENGTH, not the actual substring.

Time: O(n)
*/



// Another approach using frequency array we will practise this later 
var characterReplacement = function(s, k) {
    let low = 0;
    let high = 0;
    let ans = 0;
    let maxFreq = 0;

    const freq = new Array(26).fill(0);

    while (high < s.length) {

        // Convert character to index (A = 0, B = 1, ...)
        let index = s.charCodeAt(high) - 65;

        freq[index]++;

        maxFreq = Math.max(maxFreq, freq[index]);

        // Shrink if replacements needed exceed k
        while ((high - low + 1) - maxFreq > k) {
            let leftIndex = s.charCodeAt(low) - 65;
            freq[leftIndex]--;
            low++;
        }

        ans = Math.max(ans, high - low + 1);

        high++;
    }

    return ans;
};