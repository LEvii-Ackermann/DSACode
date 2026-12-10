var minSubArrayLen = function(target, nums) {
    let minLength = Infinity
    let low = 0
    let high = 0

    let sum = 0

    while(high < nums.length){
        sum += nums[high]

        while (sum >= target){
            let length = high - low + 1
            minLength = Math.min(minLength, length)

            low++
            sum = sum - nums[low-1]
        }
        high++
    }

    if(minLength === Infinity){
        return 0
    }

    return minLength
};

const ans = minSubArrayLen(4, [1,4,4])
console.log(ans)