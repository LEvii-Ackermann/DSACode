/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */
var findAnagrams = function(s, p) {
    let low = 0
    let high = p.length - 1
    let need = new Map()
    let window = new Map()
    let ans = []

    const checkValid = (need, window) => {
        for(let [char, freq] of need){
            if(window.get(char) !== freq){
                return false
            }
        }
        return true
    }

    for(let char of p){
        need.set(char, (need.get(char) || 0) + 1)
    }

    for(let i = 0; i <= high; i++){
        window.set(s[i], (window.get(s[i]) || 0) + 1)
    }

    while(high < s.length){
        if(checkValid(need, window)){
            ans.push(low)
        }

        low++
        high++

        window.set(s[low-1], window.get(s[low-1]) - 1)
        if(window.get(s[low-1]) === 0){
            window.delete(s[low-1])
        }

        if(high < s.length){
            window.set(s[high], (window.get(s[high]) || 0) + 1)
        }
    }
    return ans    
};


// Same idea as the question 567 
// also remember to add if (p.length > s.length) return []; this at the top to cover this edge case