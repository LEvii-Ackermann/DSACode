
// this is the set approach but not optimal because we have to do space complexity O(1)
var removeDuplicates = function(nums){
    const set = new Set(nums)

    let i = 0;
    for(let value of set){
        nums[i++] = value
    }

    return set.size
}

// const ans = removeDuplicates([0,0,1,1,1,2,2,3,3,4])
// console.log(ans)


// this is the optimal approach usign two pointers
function removeDuplicates2(nums){

    let slow = 0;
    let fast = 1;

    while(fast < nums.length){
        if(nums[slow] === nums[fast]){
            fast++;
        }
        else{
            nums[slow+1] = nums[fast]
            slow++;
            fast++;
        }
    }
    return slow+1
}

const ans2 = removeDuplicates2([0,0,1,1,1,2,2,3,3,4])
console.log(ans2)

// APPROACH
// 1. Slow points to last unique element
// 2. Fast explores the array
// 3. If new element found, place it after slow
// 4. Move slow and fast
// 5. Return number of unique elements

// TC: O(n)
// SC: O(1)

// Pattern:
// Two Pointers (Same Direction)


/*
Why do we also write:

nums[slow + 1] = nums[fast];
What's the purpose of that assignment?


"We overwrite the array so that all unique elements are stored in the first k positions. The slow pointer marks the last unique element, and whenever fast finds a new unique value, we copy it to slow + 1. This compresses the array in-place without using extra space."
*/


