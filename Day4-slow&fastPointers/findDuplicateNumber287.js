/**
 * @param {number[]} nums
 * @return {number}
 */
var findDuplicate = function(nums) {
    let slow = 0
    let fast = 0

    while(true){
        slow = nums[slow]
        fast = nums[fast]
        fast = nums[fast]

        if(slow === fast){
            slow = 0

            while(slow !== fast){
                slow = nums[slow]
                fast = nums[fast]
            }
            return slow
        }
    }
};


//brute force 
// var findDuplicate = function(nums) {
//     for (let i = 0; i < nums.length; i++) {
//         for (let j = i + 1; j < nums.length; j++) {
//             if (nums[i] === nums[j]) {
//                 return nums[i];
//             }
//         }
//     }
// };


// Approach	                            Time	  Space
// Brute Force (Nested Loops)	        O(n²)	  O(1)
// Hash Set	O(n)                        average	  O(n)
// Floyd's Cycle Detection	            O(n)	  O(1)