/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

//Floyd's Cycle Detection Algorithm.

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var detectCycle = function(head) {
    let slow = head;
    let fast = head;

    while(fast !== null && fast.next !== null){
        slow = slow.next
        fast = fast.next.next

        if(slow === fast){
            slow = head

            while(slow !== fast){
                slow = slow.next
                fast = fast.next
            }
            return slow
        }
    }
    return null
};

// 142 — Linked List Cycle II
// - First, detect the cycle using fast and slow pointers.
// - When they meet, reset slow = head.
// - Move both pointers 1 step at a time.
// - Their next meeting point is the starting node of the cycle.
// - Return null if no cycle exists.
// - Time: O(n) | Space: O(1)

// 142. Linked List Cycle II
// - Time: O(n) — First, we detect the cycle in O(n), then find its starting node in O(n). Total: O(n) + O(n) = O(n).
// - Space: O(1) — Only two pointers are used, without extra data structures.