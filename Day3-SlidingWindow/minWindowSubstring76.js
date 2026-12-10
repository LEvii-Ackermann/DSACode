var minWindow = function(s, t) {
    let high = 0;
    let low = 0;
    let need = new Map();
    let window = new Map();
    let ans = "";
    let min = Infinity;

    for (let char of t) {
        need.set(char, (need.get(char) || 0) + 1);
    }

    const checkValidity = (window, need) => {
        for (let [char, freq] of need) {
            if ((window.get(char) || 0) < freq) {
                return false;
            }
        }
        return true;
    };

    while (high < s.length) {
        window.set(s[high], (window.get(s[high]) || 0) + 1);

        while (checkValidity(window, need)) {
            let length = high - low + 1;

            if (length < min) {
                min = length;
                ans = s.slice(low, high + 1);
            }

            window.set(s[low], window.get(s[low]) - 1);

            if (window.get(s[low]) === 0) {
                window.delete(s[low]);
            }

            low++;
        }

        high++;
    }

    return ans;
};

console.log(minWindow("ADOBECODEBANC", "ABC")); // "BANC"


// This solution is right but not the optimal one because we are scanning the map after evey checkValidity function call
// We can avoid this and use a different approach 

// In which we can maintain a matched variable and increment it if the char which is added with s[high] is in need and decrement it 
// in shrinking loop if the char removed with the help of low is in need
// And shrinking loop condition will be (matched === need.size) Now if you think need.size will cause a problem it will not 
// Remember: need.size = number of distinct required characters, and matched = number of distinct characters whose frequency requirements are satisfied.

// That's why duplicates don't cause any problem.


var minWindow2 = function(s, t) {
    let high = 0;
    let low = 0;
    let need = new Map();
    let window = new Map();
    let ans = "";
    let min = Infinity;
    let matched = 0;

    for (let char of t) {
        need.set(char, (need.get(char) || 0) + 1);
    }

    while (high < s.length) {
        window.set(s[high], (window.get(s[high]) || 0) + 1);

        if(need.has(s[high]) && window.get(s[high]) === need.get(s[high])){
            matched++
        }

        while (matched === need.size) {
            let length = high - low + 1;

            if (length < min) {
                min = length;
                ans = s.slice(low, high + 1);
            }

            window.set(s[low], window.get(s[low]) - 1);

            if(need.has(s[low]) && window.get(s[low]) < need.get(s[low])){
                matched--
            }

            if (window.get(s[low]) === 0) {
                window.delete(s[low]);
            }            

            low++;
        }

        high++;
    }

    return ans;
};


/*
LC 76 - Minimum Window Substring
Approach: Sliding Window + Two Frequency Maps

TIME COMPLEXITY:
n = s.length
m = t.length
d = number of distinct characters in t

1. Building need Map -> O(m)
2. high pointer -> O(n)
3. low pointer -> O(n) total (never moves backward)
4. checkValidity() -> O(d) per call
5. Validity checked O(n) times

Total TC = O(m + n*d)

For LC 76, d <= 52 (fixed alphabet).
Therefore TC = O(n + m).

SPACE COMPLEXITY:
- need Map -> O(d)
- window Map -> O(distinct characters in s)
- Other variables -> O(1)
- Answer substring -> O(n)

For LC 76:
Auxiliary SC = O(1)
Including answer = O(n)

OPTIMIZATION:
Use a matched counter instead of scanning need Map.
This makes each validity check O(1).
*/


/*
LC 76 - Minimum Window Substring (Optimized)
Approach: Sliding Window + 2 Maps + matched counter

TIME COMPLEXITY:
n = s.length
m = t.length

1. Building need Map -> O(m)
2. high pointer -> O(n)
3. low pointer -> O(n) total
4. matched validity check -> O(1)
5. Map get/set/has -> O(1) average

Total TC = O(n + m)

SPACE COMPLEXITY:
- need Map -> O(distinct characters in t)
- window Map -> O(distinct characters in s)
- Other variables -> O(1)
- ans substring -> O(n)

For LC 76 (52 possible characters):
Auxiliary SC = O(1)
Including answer = O(n)

KEY OPTIMIZATION:
Instead of scanning the entire Map to check validity,
maintain a matched counter.

Increment matched when a character reaches its
required frequency.

Decrement matched when removing a character makes
its frequency fall below the requirement.

Window is valid when matched === need.size.
*/