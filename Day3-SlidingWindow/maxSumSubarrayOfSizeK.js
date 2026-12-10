/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */

class Solution {
    maxSubarraySum(arr, k) {
        // code here
        let low = 0;
        let high = k-1;
        let sum = 0;
        
        //Calculate data for first window
        for(let i = low; i <= high; i++){
            sum += arr[i]
        }
        
        let max = sum
        
        while (high < arr.length) {
            // shift the window
            low++
            high++
            
            if(high === arr.length){
                break;
            }
            
            //Finding max sum
            sum = sum - arr[low -1]
            sum = sum + arr[high]
            max = Math.max(max, sum)
        }
        
        return max
    }
}
