// just using hashsets to solve this problem 
function firstTry(arr){
    const set = new Set()

    for(let element of arr){
        if(set.has(element)){
            return true
        }
        set.add(element)
    }
    return false    
} 

const ans = firstTry([1,2,3])
console.log(ans)
