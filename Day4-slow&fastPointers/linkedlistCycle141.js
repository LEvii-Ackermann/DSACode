/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function(head) {
    let slow = head
    let fast = head

    while(fast !== null && fast.next !== null){
        slow = slow.next
        fast = fast.next.next

        if(slow === fast){
            return true
        }
    }
    return false
};

// 141 — Linked List Cycle
// - Slow moves 1 step, fast moves 2 steps.
// - If slow === fast, a cycle exists.
// - If fast === null or fast.next === null, no cycle exists.
// - Time: O(n) | Space: O(1)

// 141. Linked List Cycle
// - Time: O(n) — Fast and slow pointers traverse at most O(n) nodes before detecting a cycle or reaching the end.
// - Space: O(1) — Only two pointers are used.