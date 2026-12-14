let wordLength = 3;
let high = 5;
let s = "barfoofoobarthefoobarman";
let windowMap = new Map();

// Use += to update i
for (let i = 0; i <= high; i += wordLength) {
    let str = s.slice(i, i + wordLength);
    windowMap.set(str, (windowMap.get(str) || 0) + 1);
}

console.log(windowMap)
