/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {boolean}
 */
var isPalindrome = function(head) {
    let slow = head
    let fast = head

    while(fast !== null && fast.next !== null){
        slow = slow.next
        fast = fast.next.next
    }
    if(fast !== null){
        slow = slow.next
    }

    //Now reverse the 2nd half
    let prev = null
    let curr = slow

    while(curr !== null){
        let nextNode = curr.next
        curr.next = prev

        prev = curr
        curr = nextNode
    }

    //Now compare
    let first = head 
    let second = prev

    while (second !== null) {
        if (first.val !== second.val) {
            return false;
        }

        first = first.next;
        second = second.next;
    }

    return true;
};

// Complexity
// - Time: O(n) — Finding the middle, reversing the second half, and comparing both halves.
// - Space: O(1) — Only a fixed number of pointers are used.


// LeetCode 234 — Array Approach
// Approach: Store all node values in an array, then use Two Pointers to check whether it is a palindrome.