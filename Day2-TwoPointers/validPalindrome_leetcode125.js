function validPalindrome(s){
    const str = s.toLowerCase().replace(/[^a-z0-9]/g, "")
    console.log(str)

    let start = 0;
    let end = str.length - 1;

    while(end > start){
        if(str[end] !== str[start]){
            return false
        }
        end--;
        start++;
    }
    return true
}

const ans = validPalindrome("A man, a plan, a canal: Panama")
console.log(ans)


// APPROACH
// 1. Convert string to lowercase
// 2. Remove non-alphanumeric characters
// 3. Use two pointers from both ends
// 4. Compare characters until pointers meet

// TC: O(n)
// SC: O(n)

// Pattern:
// Two Pointers (Opposite Direction)









// var isPalindrome = function(s) {

//     let left = 0;
//     let right = s.length - 1;

//     while (left < right) {

//         while (left < right && !isAlphaNumeric(s[left])) {
//             left++;
//         }

//         while (left < right && !isAlphaNumeric(s[right])) {
//             right--;
//         }

//         if (s[left].toLowerCase() !== s[right].toLowerCase()) {
//             return false;
//         }

//         left++;
//         right--;
//     }

//     return true;
// };

// function isAlphaNumeric(char) {
//     return /[a-z0-9]/i.test(char);
// }