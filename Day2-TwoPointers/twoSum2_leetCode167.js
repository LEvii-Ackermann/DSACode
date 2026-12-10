function twoSum(arr, target){
    let start = 0
    let end = arr.length - 1

    while(end > start) {
        let sum = arr[start] + arr[end]
        if(sum === target){
            return [start+1, end+1]
        }
        else if(sum > target) {
            end--
        }
        else{
            start++
        }
    }
    return 0
}

const ans = twoSum([0, 2, 3, 7], 9)
console.log(ans)


// Two Sum (Unsorted)  -> HashMap
// Two Sum II (Sorted) -> Two Pointers

// Opposite Direction
// sum < target -> left++
// sum > target -> right--
// sum == target -> return answer

// TC: O(n)
// SC: O(1)



// -------------Leetcode ans-------------
/**
//  * @param {number[]} numbers
//  * @param {number} target
//  * @return {number[]}
//  */
// var twoSum = function(numbers, target) {
//     let start = 0
//     let end = numbers.length - 1

//     while (end > start){
//         let sum = numbers[end] + numbers[start]
//         if(sum < target){
//             start++
//         }
//         else if(sum > target){
//             end--
//         }
//         else{
//             return [start+1, end+1]
//         }
//     } 
// };