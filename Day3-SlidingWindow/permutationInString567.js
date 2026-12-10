var checkInclusion = function(s1, s2) {
    if (s1.length > s2.length) return false;

    let low = 0;
    let high = s1.length - 1;
    let need = new Map();
    let window = new Map();

    const checkValid = (need, window) => {
        for (let [char, freq] of need) {
            if (window.get(char) !== freq) {
                return false;
            }
        }
        return true;
    };

    // Build need Map
    for (let char of s1) {
        need.set(char, (need.get(char) || 0) + 1);
    }

    // Build initial window Map
    for (let i = 0; i <= high; i++) {
        window.set(s2[i], (window.get(s2[i]) || 0) + 1);
    }

    while (high < s2.length) {
        if (checkValid(need, window)) {
            return true;
        }

        // Remove left character
        window.set(s2[low], window.get(s2[low]) - 1);

        if (window.get(s2[low]) === 0) {
            window.delete(s2[low]);
        }

        low++;
        high++;

        // Add right character if within bounds
        if (high < s2.length) {
            window.set(s2[high], (window.get(s2[high]) || 0) + 1);
        }
    }

    return false;
};

console.log(checkInclusion("ab", "eidbaooo")); // true
console.log(checkInclusion("ab", "eidboaoo")); // false


// - Time: O(n × k), where n = s2.length and k is the number of distinct characters in s1, because checkValid() scans the need Map for each window.
// - Space: O(k), assuming a fixed-size character alphabet.
// Since LeetCode 567 uses only lowercase English letters, k ≤ 26, making the effective time complexity O(n + m), where m = s1.length.
