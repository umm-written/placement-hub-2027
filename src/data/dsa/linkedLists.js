
export const linkedListsTopic = {
  id: "linked-lists",
  title: "Linked Lists",
  description:
    "Understand node-based data structures, pointer traversal, insertion, deletion, reversal and common linked list interview techniques.",
  totalProblems: 8,
  problems: [
    {
      id: "ll-01",
      title: "Traverse a Linked List",
      difficulty: "Easy",
      description:
        "Given the head of a singly linked list, return a list containing the values of all nodes in their original order.",
      examples: [
        {
          input: "head = [1, 2, 3, 4, 5]",
          output: "[1, 2, 3, 4, 5]",
          explanation: "The values are collected by visiting each node from the head to the end."
        },
        {
          input: "head = [7, 9]",
          output: "[7, 9]",
          explanation: "The linked list contains two nodes."
        }
      ],
      constraints: [
        "0 <= number of nodes <= 10^4",
        "-10^5 <= Node.val <= 10^5"
      ],
      hints: [
        "The head points to the first node of the linked list.",
        "Each node contains a value and a reference to the next node.",
        "Keep moving to the next node until the current node becomes None."
      ],
      solution: `def traverse_linked_list(head):
    result = []
    current = head

    while current is not None:
        result.append(current.val)
        current = current.next

    return result`,
      explanation: [
        "Create an empty list to store the node values.",
        "Start a pointer called current at the head.",
        "While current is not None, append its value to the result.",
        "Move current to the next node.",
        "Stop when the end of the linked list is reached.",
        "Return the collected values."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n) for the result"
    },
    {
      id: "ll-02",
      title: "Count Nodes in a Linked List",
      difficulty: "Easy",
      description:
        "Given the head of a singly linked list, count and return the total number of nodes. Return 0 if the linked list is empty.",
      examples: [
        {
          input: "head = [1, 2, 3, 4]",
          output: "4",
          explanation: "The linked list contains four nodes."
        },
        {
          input: "head = []",
          output: "0",
          explanation: "An empty linked list contains no nodes."
        }
      ],
      constraints: [
        "0 <= number of nodes <= 10^5",
        "-10^5 <= Node.val <= 10^5"
      ],
      hints: [
        "You need to visit every node exactly once.",
        "Maintain a counter while traversing the linked list.",
        "Increase the counter whenever you visit a node."
      ],
      solution: `def count_nodes(head):
    count = 0
    current = head

    while current is not None:
        count += 1
        current = current.next

    return count`,
      explanation: [
        "Initialise a counter to zero.",
        "Start traversing from the head.",
        "For every existing node, increment the counter.",
        "Move to the next node.",
        "When current becomes None, return the counter."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "ll-03",
      title: "Search in a Linked List",
      difficulty: "Easy",
      description:
        "Given the head of a singly linked list and a target value, return the zero-based index of the first node containing the target. Return -1 if the target does not exist.",
      examples: [
        {
          input: "head = [10, 20, 30, 40], target = 30",
          output: "2",
          explanation: "The value 30 is present at index 2."
        },
        {
          input: "head = [5, 8, 12], target = 7",
          output: "-1",
          explanation: "The value 7 does not appear in the linked list."
        }
      ],
      constraints: [
        "0 <= number of nodes <= 10^5",
        "-10^5 <= Node.val, target <= 10^5"
      ],
      hints: [
        "Start searching from the head node.",
        "Compare the current node's value with the target.",
        "Keep track of the current index as you move through the list."
      ],
      solution: `def search_linked_list(head, target):
    current = head
    index = 0

    while current is not None:
        if current.val == target:
            return index

        current = current.next
        index += 1

    return -1`,
      explanation: [
        "Start at the head with index zero.",
        "Compare the current node's value with the target.",
        "If they match, return the current index.",
        "Otherwise, move to the next node and increment the index.",
        "Return -1 if the traversal finishes without finding the target."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "ll-04",
      title: "Reverse a Linked List",
      difficulty: "Easy",
      description:
        "Given the head of a singly linked list, reverse the linked list and return the new head. You must reverse the links between nodes rather than creating a new linked list.",
      examples: [
        {
          input: "head = [1, 2, 3, 4, 5]",
          output: "[5, 4, 3, 2, 1]",
          explanation: "The links are reversed so that the original last node becomes the new head."
        },
        {
          input: "head = [1, 2]",
          output: "[2, 1]",
          explanation: "The two nodes exchange their positions in the linked list."
        }
      ],
      constraints: [
        "0 <= number of nodes <= 5000",
        "-5000 <= Node.val <= 5000"
      ],
      hints: [
        "Each node currently points towards the next node.",
        "You need to change every next reference to point towards the previous node.",
        "Maintain three pointers: previous, current and next_node, so you do not lose the remaining list."
      ],
      solution: `def reverse_list(head):
    previous = None
    current = head

    while current is not None:
        next_node = current.next

        current.next = previous

        previous = current
        current = next_node

    return previous`,
      explanation: [
        "Initialise previous as None because the new tail must point to None.",
        "Start current at the original head.",
        "Save current.next in next_node so the remaining list is not lost.",
        "Reverse the current node's link by pointing it towards previous.",
        "Move previous to current and current to next_node.",
        "Repeat until every link has been reversed.",
        "Return previous, which now points to the new head."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "ll-05",
      title: "Find the Middle of a Linked List",
      difficulty: "Medium",
      description:
        "Given the head of a non-empty singly linked list, return the middle node. If the list contains an even number of nodes, return the second middle node.",
      examples: [
        {
          input: "head = [1, 2, 3, 4, 5]",
          output: "[3, 4, 5]",
          explanation: "The middle node contains 3."
        },
        {
          input: "head = [1, 2, 3, 4, 5, 6]",
          output: "[4, 5, 6]",
          explanation: "There are two middle nodes, 3 and 4. The second middle node is returned."
        }
      ],
      constraints: [
        "1 <= number of nodes <= 10^5",
        "1 <= Node.val <= 10^5"
      ],
      hints: [
        "Try using two pointers that move at different speeds.",
        "The slow pointer moves one node at a time.",
        "The fast pointer moves two nodes at a time. When fast reaches the end, slow will be at the middle."
      ],
      solution: `def middle_node(head):
    slow = head
    fast = head

    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next

    return slow`,
      explanation: [
        "Initialise both slow and fast at the head.",
        "Move slow forward by one node.",
        "Move fast forward by two nodes.",
        "Continue while fast and fast.next are not None.",
        "When fast reaches the end, slow points to the middle node.",
        "For an even-length list, this approach naturally returns the second middle node."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "ll-06",
      title: "Detect a Cycle in a Linked List",
      difficulty: "Medium",
      description:
        "Given the head of a singly linked list, determine whether the linked list contains a cycle. A cycle exists when a node's next pointer connects to a previously visited node instead of None.",
      examples: [
        {
          input: "head = [3, 2, 0, -4], tail connects to index 1",
          output: "True",
          explanation: "The last node points back to the node containing 2, forming a cycle."
        },
        {
          input: "head = [1, 2, 3, 4], no cycle",
          output: "False",
          explanation: "The last node points to None, so the linked list terminates normally."
        }
      ],
      constraints: [
        "0 <= number of nodes <= 10^4",
        "-10^5 <= Node.val <= 10^5",
        "The linked list may contain a cycle."
      ],
      hints: [
        "A cycle causes traversal to continue indefinitely if you use only one pointer.",
        "Use two pointers moving at different speeds.",
        "If the fast and slow pointers meet, a cycle exists. If fast reaches None, no cycle exists."
      ],
      solution: `def has_cycle(head):
    slow = head
    fast = head

    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next

        if slow is fast:
            return True

    return False`,
      explanation: [
        "Initialise slow and fast pointers at the head.",
        "Move slow one node at a time.",
        "Move fast two nodes at a time.",
        "If the linked list contains a cycle, fast will eventually meet slow.",
        "Use identity comparison with is because both pointers must refer to the same node.",
        "If fast reaches None or its next pointer is None, the list has no cycle."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "ll-07",
      title: "Merge Two Sorted Linked Lists",
      difficulty: "Medium",
      description:
        "Given the heads of two singly linked lists sorted in non-decreasing order, merge them into one sorted linked list. Reuse the existing nodes and return the head of the merged list.",
      examples: [
        {
          input: "list1 = [1, 2, 4], list2 = [1, 3, 4]",
          output: "[1, 1, 2, 3, 4, 4]",
          explanation: "The nodes from both lists are combined in sorted order."
        },
        {
          input: "list1 = [], list2 = [0]",
          output: "[0]",
          explanation: "An empty list merged with another list returns the non-empty list."
        }
      ],
      constraints: [
        "0 <= number of nodes in each list <= 50",
        "-100 <= Node.val <= 100",
        "Both linked lists are sorted in non-decreasing order."
      ],
      hints: [
        "Since both lists are sorted, compare only their current nodes.",
        "Use a dummy node to simplify construction of the merged list.",
        "Attach the smaller node to the merged list and move the corresponding pointer forward."
      ],
      solution: `def merge_two_lists(list1, list2):
    dummy = ListNode()
    current = dummy

    while list1 is not None and list2 is not None:
        if list1.val <= list2.val:
            current.next = list1
            list1 = list1.next
        else:
            current.next = list2
            list2 = list2.next

        current = current.next

    if list1 is not None:
        current.next = list1
    else:
        current.next = list2

    return dummy.next`,
      explanation: [
        "Create a dummy node to act as the starting point of the merged list.",
        "Maintain a current pointer at the end of the merged portion.",
        "Compare the current nodes of both lists.",
        "Attach the smaller node to current.next.",
        "Move forward in the list from which the node was selected.",
        "Move current forward after each attachment.",
        "When one list becomes empty, attach the remaining nodes of the other list.",
        "Return dummy.next, which points to the actual merged list."
      ],
      timeComplexity: "O(n + m)",
      spaceComplexity: "O(1) auxiliary"
    },
    {
      id: "ll-08",
      title: "Remove Nth Node from End",
      difficulty: "Hard",
      description:
        "Given the head of a singly linked list and an integer n, remove the nth node from the end of the list and return the new head. Assume n is valid.",
      examples: [
        {
          input: "head = [1, 2, 3, 4, 5], n = 2",
          output: "[1, 2, 3, 5]",
          explanation: "The second node from the end is 4, so it is removed."
        },
        {
          input: "head = [1], n = 1",
          output: "[]",
          explanation: "The only node is removed, leaving an empty linked list."
        }
      ],
      constraints: [
        "1 <= number of nodes <= 10^5",
        "1 <= n <= number of nodes",
        "0 <= Node.val <= 10^5"
      ],
      hints: [
        "Use two pointers to maintain a fixed gap between them.",
        "Move the fast pointer n steps ahead of the slow pointer.",
        "Use a dummy node before the head to handle the case where the original head must be removed."
      ],
      solution: `def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    slow = dummy
    fast = dummy

    # Create a gap of n nodes
    for _ in range(n):
        fast = fast.next

    # Move both pointers until fast reaches the last node
    while fast.next is not None:
        slow = slow.next
        fast = fast.next

    # Remove the target node
    slow.next = slow.next.next

    return dummy.next`,
      explanation: [
        "Create a dummy node pointing to the original head.",
        "Initialise slow and fast at the dummy node.",
        "Move fast forward n steps to create a gap between the pointers.",
        "Move both pointers together until fast reaches the last node.",
        "At this point, slow is immediately before the node that must be removed.",
        "Change slow.next to skip the target node.",
        "Return dummy.next because the original head may have been removed."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    }
  ]
};
