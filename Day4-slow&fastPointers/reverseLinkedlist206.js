/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function(head) {
    let curr = head 
    let prev = null

    while(curr !== null){
        // store the next node
        let nextNode = curr.next

        // change the direction of the arrow
        curr.next = prev

        // move pointers
        prev = curr
        curr = nextNode
    }

    return prev
};