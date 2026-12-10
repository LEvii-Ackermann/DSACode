var removeDuplicates = function(nums){
    const set = new Set(nums)

    return set.size
}

const ans = removeDuplicates([0,0,1,1,1,2,2,3,3,4])
console.log(ans)