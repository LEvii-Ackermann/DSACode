/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */
var reorderList = function(head) {
    let slow = head 
    let fast = head

    while(fast.next !== null && fast.next.next !== null){
        slow = slow.next
        fast = fast.next.next
    }

    let curr = slow.next
    slow.next = null           // To break the two lists
    
    let prev = null

    while(curr !== null){
        let nextNode = curr.next

        curr.next = prev

        prev = curr
        curr = nextNode
    }


    //Now create new one
    let slow2 = head
    let fast2 = prev

    while(fast2 !== null){
        let nextNode1 = slow2.next
        let nextNode2 = fast2.next

        slow2.next = fast2
        fast2.next = nextNode1

        //move
        slow2 = nextNode1
        fast2 = nextNode2
    }
};


// In Reorder List, we need slow to stop at the last node
// of the first half, instead of the start of the second half.

// Therefore, use:
// fast.next !== null && fast.next.next !== null

// This allows us to disconnect both halves easily.
// let curr = slow.next;
// slow.next = null;

// Now reverse the second half and merge both halves.
// Disconnecting prevents a cycle during merging.