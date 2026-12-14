function fun(num) {                             //If num = 19
    let sum = 0;

    while(num > 0){                
        let d = num % 10                                      // d = 19%10 = 9  
        num = Math.floor(num / 10);                           // num = num/10 = 1.9 So, using floor here to get 1                              

        sum = sum + d*d                                       // sum = 0 + 9*9 = 81
    }
    return sum
}

let slow = n
let fast = n

while(fast !== 1){
    slow = fun(slow)
    fast = fun(fast)
    fast = fun(fast)

    if(slow === fast && slow !== 1){                //slow !== 1 is unnecessary because fast reaches 1 before slow, so they won't meet at 1 inside the loop
        return false
    }
}
return true