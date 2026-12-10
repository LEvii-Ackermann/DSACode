/**
 * @param {string} s
 * @param {number} k
 * @returns {number}
 */

// Pattern: Variable Sliding Window + HashMap

// Approach:
// 1. Expand window using high and store character frequencies.
// 2. If distinct characters > k, shrink window using low.
// 3. Decrease frequency when removing a character.
// 4. Delete character from Map when frequency becomes 0.
// 5. When map.size === k, update maximum length.
// 6. Return -1 if no valid substring exists.

// Key Concept:
// map.size = Number of distinct characters
// high - low + 1 = Current window length

// Time Complexity: O(n)
// Space Complexity: O(k)

class Solution {
    longestKSubstr(s, k) {
        // code here
        let low = 0
        let high = 0
        let map = new Map()
        let max = -Infinity
        
        // Handling case distinct elements smaller than 3(outer loop)
        while(high < s.length){
            map.set(s[high], (map.get(s[high]) || 0) + 1)
            
            // Handling case distinct elements greater than 3
            while(map.size > k) {
                low++
                map.set(s[low - 1], map.get(s[low - 1]) - 1)
                
                if(map.get(s[low-1]) === 0){
                    map.delete(s[low-1])
                }
            }
            
            // Handling case distinct elements equal to 3 and calculating max
            if(map.size === k){
                let length = high - low + 1
                max = Math.max(max, length)
            } 
            
            high++
        }
        
        if(max === -Infinity){
            return -1
        }
        
        return max
    }
}

// Complexity
// - Time: O(n)
// - Space: O(k)
// Pattern: Variable Sliding Window + Frequency Map.

// Your shrinking logic is correct, including decreasing frequency before deleting the key.

// One small improvement: You can initialize max = -1 and directly return max, removing the final if.

// You've understood the three important conditions:
// - map.size < k → Keep expanding.
// - map.size > k → Shrink the window.
// - map.size === k → Calculate maximum length.
// This is an optimal solution.
