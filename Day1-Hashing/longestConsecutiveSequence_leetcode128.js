function firstTry(nums) {
    nums.sort((a,b) => a-b);

    let count = 1;
    let max = Number.MIN_SAFE_INTEGER
    for(let i = 0; i < nums.length-1; i++ ){
        if(nums[i+1] === nums[i]){
            continue;
        }
        if((nums[i+1] - nums[i]) !== 1){
            if(max < count){
                max = count
            }
            count = 1;
        }
        else{
            count++
        }
    }
    if(max < count){
        max = count
    }
    return max
}

const ans = firstTry([1,0,1,2])
// console.log(ans)


console.log("-------secondTry--------")
// second try

function secondTry(nums) {
    const set = new Set(nums)
    let max = 1

    for(let elem of set) {
        if(!set.has(elem-1)){
            let count = 1;
            let current = elem;
            while(set.has(current+1)){
                count++;
                current++
            }
            max = Math.max(max, count);
        }
    }
    return max
}

const second = secondTry([0,3,7,2,5,8,4,6,0,1])
console.log(second)