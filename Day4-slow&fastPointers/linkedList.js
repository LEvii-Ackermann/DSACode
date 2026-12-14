class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

// Create 3 nodes
let node1 = new Node(10);
let node2 = new Node(20);
let node3 = new Node(30);

// Connect the nodes
node1.next = node2;
node2.next = node3;

// Head points to the first node
let head = node1;


// Traversing a Linked List in JavaScript
// To traverse means visiting every node one by one.

const traverse = (head) => {
    let current = head;

    while (current !== null) {
        console.log(current.val);
        current = current.next;
    }
}



//Insert at First 
const insertAtFirst = (head) => {
    let newNode = new Node(4)

    newNode.next = head
    head = newNode

    return head
}

//Insert at Second 
const insertAtSecond = (head) => {
    let newNode = new Node(5)

    if(head === null){
        return head
    }

    newNode.next = head.next
    head.next = newNode

    return head
}

//Insert at last
const insertAtLast = (head) => {
    let newNode = new Node(6)

    // to handle empty lists
    if(head === null){
        return newNode
    } 

    let current = head
    while(current.next !== null){
        current = current.next
    } 

    current.next = newNode

    return head
}

//Insert at K
const insertAtK = (head, k) => {
    let newNode = new Node(100)

    if(k < 1){
        return head
    }

    if(k===1){
        newNode.next = head
        head = newNode
        return head
    }

    let count = 1
    let current = head

    while(current !== null && count < k-1){
        current = current.next
        count++
    }

    if(current === null) {
        return head
    }    

    newNode.next = current.next
    current.next = newNode

    return head
}
    

head = insertAtFirst(head)
head = insertAtSecond(head)
head = insertAtLast(head)
head = insertAtK(head, 4)
traverse(head)

