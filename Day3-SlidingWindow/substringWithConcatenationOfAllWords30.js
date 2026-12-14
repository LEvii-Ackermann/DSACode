//Remember: LC 438 and LC 567 use character frequencies. LC 30 uses word frequencies.

var findSubstring = (s, words) => {
    let low = 0;

    let joinedString = words.join("")
    let high = joinedString.length - 1

    let need = new Map()
    let window = new Map()

    let ans = []

    if (high >= s.length) return ans

    // Function to check the correctness of the substring
    const checkValid = (need, window) => {
        for(let [word, freq] of need) {
            if(window.get(word) !== freq){
                return false
            }
        }
        return true
    }

    // Frequency Map for required words
    for(let word of words){
        need.set(word, (need.get(word) || 0) + 1)
    }

    let wordLength = words[0].length

    // Frequency Map for the first window
    for(let i = 0; i <= high; i += wordLength){
        let str = s.slice(i, i + wordLength)
        window.set(str, (window.get(str) || 0) + 1)
    }

    while(high < s.length){
        if(checkValid(need, window)){
            ans.push(low)
        }

        // Slide
        low++
        high++

        if(high < s.length){
            // Rebuild the next window
            window.clear()

            for(let i = low; i <= high; i += wordLength){
                let str = s.slice(i, i + wordLength)
                window.set(str, (window.get(str) || 0) + 1)
            }
        }
    }

    return ans
}

const result = findSubstring(
    "barfoofoobarthefoobarman",
    ["bar","foo","the"]
)

console.log(result) // [6, 9, 12]

// LC 30 — Substring with Concatenation of All Words (Notes)
// Pattern: Sliding Window + HashMap (Word Frequency)

// Key Points:
// 1. All words have the same length.
// 2. The substring must contain every word with the correct frequency.
// 3. Words can appear in any order but must be consecutive.
// 4. We compare whole words, not individual characters.
// Approach 1: Brute Force + Fixed Window (Our Solution)
// - Window size = words.length * words[0].length.
// - Move the window by 1 character.
// - Split each window into complete words using slice().
// - Build a frequency Map and compare it with need.
// - Store valid starting indices.
// Approach 2: Optimized Sliding Window (Revise Later)
// - Process each starting offset from 0 to wordLength - 1.
// - Move pointers by wordLength instead of 1.
// - Maintain word frequencies incrementally.
// - Shrink when a word occurs more often than required.
// - No need to rebuild the Map for every window.
// Complexity:
// - Brute force: O(n × m × L)
// - Optimized: O(n × L) with JavaScript substring copying, excluding result sorting.
