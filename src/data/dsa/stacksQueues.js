
export const stacksQueuesTopic = {
  id: "stacks-queues",
  title: "Stacks & Queues",
  description:
    "Learn to manage data using LIFO and FIFO principles. Practise stack operations, queue operations, expression evaluation and monotonic stack techniques.",
  totalProblems: 8,
  problems: [
    {
      id: "sq-01",
      title: "Implement a Stack Using a List",
      difficulty: "Easy",
      description:
        "Implement a stack using a Python list. Support four operations: push(x) adds an element to the top, pop() removes and returns the top element, peek() returns the top element without removing it, and is_empty() checks whether the stack is empty. Assume pop() and peek() are called only when the stack is not empty.",
      examples: [
        {
          input: 'push(10), push(20), push(30), peek(), pop(), peek()',
          output: "30, 30, 20",
          explanation: "30 is initially at the top. After removing it, 20 becomes the top element."
        },
        {
          input: 'push(5), is_empty(), pop(), is_empty()',
          output: "False, 5, True",
          explanation: "The stack becomes empty after removing its only element."
        }
      ],
      constraints: [
        "1 <= number of operations <= 10^5",
        "-10^9 <= x <= 10^9",
        "pop() and peek() are called only on a non-empty stack."
      ],
      hints: [
        "A stack follows the Last In, First Out (LIFO) principle.",
        "Python lists provide append() and pop() operations at the end.",
        "The last element of a list represents the top of the stack."
      ],
      solution: `class Stack:
    def __init__(self):
        self.items = []

    def push(self, value):
        self.items.append(value)

    def pop(self):
        return self.items.pop()

    def peek(self):
        return self.items[-1]

    def is_empty(self):
        return len(self.items) == 0`,
      explanation: [
        "Create a Stack class with an empty list called items.",
        "The push() method uses append() to insert an element at the end.",
        "The pop() method removes and returns the last element.",
        "The peek() method returns the last element without modifying the stack.",
        "The is_empty() method checks whether the list contains any elements.",
        "The end of the list represents the top of the stack."
      ],
      timeComplexity: "O(1) average per operation",
      spaceComplexity: "O(n)"
    },
    {
      id: "sq-02",
      title: "Implement a Queue Using a List",
      difficulty: "Easy",
      description:
        "Implement a queue using Python's collections.deque. Support enqueue(x), dequeue(), front() and is_empty(). Enqueue adds an element at the rear, dequeue removes and returns the front element, and front returns the first element without removing it. Assume dequeue() and front() are called only when the queue is not empty.",
      examples: [
        {
          input: "enqueue(10), enqueue(20), enqueue(30), front(), dequeue(), front()",
          output: "10, 10, 20",
          explanation: "The first element inserted is removed first, following FIFO order."
        },
        {
          input: "enqueue(5), is_empty(), dequeue(), is_empty()",
          output: "False, 5, True",
          explanation: "The queue becomes empty after its only element is removed."
        }
      ],
      constraints: [
        "1 <= number of operations <= 10^5",
        "-10^9 <= x <= 10^9",
        "dequeue() and front() are called only on a non-empty queue."
      ],
      hints: [
        "A queue follows the First In, First Out (FIFO) principle.",
        "Removing the first element of a regular Python list requires shifting the remaining elements.",
        "Use deque from collections, with append() and popleft() for efficient operations."
      ],
      solution: `from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()

    def enqueue(self, value):
        self.items.append(value)

    def dequeue(self):
        return self.items.popleft()

    def front(self):
        return self.items[0]

    def is_empty(self):
        return len(self.items) == 0`,
      explanation: [
        "Import deque from the collections module.",
        "Create a Queue class with an empty deque called items.",
        "The enqueue() method uses append() to add an element at the rear.",
        "The dequeue() method uses popleft() to remove the front element efficiently.",
        "The front() method returns the first element without removing it.",
        "The is_empty() method checks whether the queue contains any elements."
      ],
      timeComplexity: "O(1) per operation",
      spaceComplexity: "O(n)"
    },
    {
      id: "sq-03",
      title: "Valid Parentheses",
      difficulty: "Easy",
      description:
        "Given a string containing only the characters '(', ')', '{', '}', '[' and ']', determine whether the brackets are valid. Every opening bracket must be closed by the same type of bracket, and brackets must close in the correct order.",
      examples: [
        {
          input: '"()[]{}"',
          output: "True",
          explanation: "Every opening bracket has a matching closing bracket in the correct order."
        },
        {
          input: '"([)]"',
          output: "False",
          explanation: "The brackets are not closed in the correct order."
        }
      ],
      constraints: [
        "1 <= len(s) <= 10^4",
        "s contains only bracket characters."
      ],
      hints: [
        "The most recently opened bracket must be the first one to close.",
        "This behaviour matches the Last In, First Out principle.",
        "Push opening brackets onto a stack and match each closing bracket with the top element."
      ],
      solution: `def is_valid(s):
    stack = []

    matching = {
        ')': '(',
        '}': '{',
        ']': '['
    }

    for char in s:
        if char in matching:
            if not stack or stack[-1] != matching[char]:
                return False

            stack.pop()
        else:
            stack.append(char)

    return len(stack) == 0`,
      explanation: [
        "Create an empty stack to store opening brackets.",
        "Create a dictionary mapping each closing bracket to its corresponding opening bracket.",
        "Traverse the string character by character.",
        "If the character is an opening bracket, push it onto the stack.",
        "If it is a closing bracket, check whether the stack is empty or its top does not match.",
        "Return False immediately if a mismatch occurs.",
        "Otherwise, pop the matching opening bracket.",
        "At the end, the string is valid only if the stack is empty."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    },
    {
      id: "sq-04",
      title: "Implement a Min Stack",
      difficulty: "Medium",
      description:
        "Design a stack that supports push(value), pop(), top() and get_min(). All operations must run in constant time. get_min() returns the smallest element currently in the stack. Assume pop(), top() and get_min() are called only when the stack is not empty.",
      examples: [
        {
          input: "push(-2), push(0), push(-3), get_min(), pop(), top(), get_min()",
          output: "-3, 0, -2",
          explanation: "The minimum is initially -3. After removing it, the top is 0 and the minimum becomes -2."
        },
        {
          input: "push(5), push(3), push(7), get_min(), pop(), get_min()",
          output: "3, 3",
          explanation: "Removing 7 does not change the minimum because 3 is still present."
        }
      ],
      constraints: [
        "1 <= number of operations <= 3 * 10^4",
        "-2^31 <= value <= 2^31 - 1",
        "All operations are called according to their valid preconditions."
      ],
      hints: [
        "A normal stack can return the top element in constant time, but finding the minimum normally requires scanning.",
        "Maintain a second stack that tracks the minimum value at every level.",
        "Whenever you push a value, also push the smaller of that value and the current minimum."
      ],
      solution: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []

    def push(self, value):
        self.stack.append(value)

        if not self.min_stack:
            self.min_stack.append(value)
        else:
            current_min = min(value, self.min_stack[-1])
            self.min_stack.append(current_min)

    def pop(self):
        self.stack.pop()
        self.min_stack.pop()

    def top(self):
        return self.stack[-1]

    def get_min(self):
        return self.min_stack[-1]`,
      explanation: [
        "Maintain two stacks: one for actual values and another for minimum values.",
        "When pushing a value, add it to the main stack.",
        "For the minimum stack, push the smaller of the new value and the previous minimum.",
        "Both stacks always have the same number of elements.",
        "When popping, remove the top element from both stacks.",
        "The top of the minimum stack always stores the current minimum.",
        "This makes push(), pop(), top() and get_min() constant-time operations."
      ],
      timeComplexity: "O(1) per operation",
      spaceComplexity: "O(n)"
    },
    {
      id: "sq-05",
      title: "Next Greater Element",
      difficulty: "Medium",
      description:
        "Given an array of integers, return an array where each position contains the first element to its right that is strictly greater than the current element. If no greater element exists, use -1.",
      examples: [
        {
          input: "[4, 5, 2, 10, 8]",
          output: "[5, 10, 10, -1, -1]",
          explanation: "For 4 the next greater element is 5, while for 5 it is 10."
        },
        {
          input: "[3, 2, 1]",
          output: "[-1, -1, -1]",
          explanation: "No element has a greater value to its right."
        }
      ],
      constraints: [
        "1 <= len(nums) <= 10^5",
        "-10^9 <= nums[i] <= 10^9"
      ],
      hints: [
        "A brute-force approach checks every element to the right, but that can take O(n²) time.",
        "Maintain a stack of elements whose next greater element has not yet been found.",
        "When a larger element appears, it becomes the next greater element for smaller values waiting on the stack."
      ],
      solution: `def next_greater_elements(nums):
    result = [-1] * len(nums)
    stack = []

    for i in range(len(nums)):
        while stack and nums[i] > nums[stack[-1]]:
            index = stack.pop()
            result[index] = nums[i]

        stack.append(i)

    return result`,
      explanation: [
        "Create a result array filled with -1 because some elements may not have a greater element to their right.",
        "Maintain a stack of indices whose next greater element has not been found.",
        "Traverse the array from left to right.",
        "While the current value is greater than the value at the index on top of the stack, pop that index.",
        "The current value is the next greater element for the popped index.",
        "Store it in the result array.",
        "Push the current index onto the stack.",
        "Return the result after processing every element."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    },
    {
      id: "sq-06",
      title: "Evaluate Reverse Polish Notation",
      difficulty: "Medium",
      description:
        "Given an array of strings tokens representing an arithmetic expression in Reverse Polish Notation, evaluate the expression and return its integer result. Supported operators are '+', '-', '*', and '/'. Integer division must truncate toward zero.",
      examples: [
        {
          input: '["2", "1", "+", "3", "*"]',
          output: "9",
          explanation: "2 + 1 = 3, followed by 3 * 3 = 9."
        },
        {
          input: '["4", "13", "5", "/", "+"]',
          output: "6",
          explanation: "13 / 5 truncates to 2, and 4 + 2 = 6."
        }
      ],
      constraints: [
        "1 <= len(tokens) <= 10^4",
        "tokens[i] is an integer or one of '+', '-', '*' and '/'.",
        "Every intermediate result fits in a signed 32-bit integer.",
        "The expression is valid.",
        "Division by zero does not occur."
      ],
      hints: [
        "In Reverse Polish Notation, operators appear after their operands.",
        "Use a stack to store numbers until an operator is encountered.",
        "When an operator appears, pop the right operand first and then the left operand."
      ],
      solution: `def eval_rpn(tokens):
    stack = []

    for token in tokens:
        if token not in {"+", "-", "*", "/"}:
            stack.append(int(token))
            continue

        right = stack.pop()
        left = stack.pop()

        if token == "+":
            result = left + right
        elif token == "-":
            result = left - right
        elif token == "*":
            result = left * right
        else:
            result = abs(left) // abs(right)

            if (left < 0) != (right < 0):
                result = -result

        stack.append(result)

    return stack[-1]`,
      explanation: [
        "Create an empty stack to store operands and intermediate results.",
        "Traverse the tokens from left to right.",
        "If a token is a number, convert it to an integer and push it onto the stack.",
        "If a token is an operator, pop the right operand first and then the left operand.",
        "Perform the requested arithmetic operation.",
        "For division, int(left / right) truncates the result towards zero.",
        "Push the calculated result back onto the stack.",
        "After processing all tokens, the final answer is the only remaining stack element."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    },
    {
      id: "sq-07",
      title: "Daily Temperatures",
      difficulty: "Medium",
      description:
        "Given an array temperatures where temperatures[i] represents the temperature on day i, return an array answer where answer[i] is the number of days you must wait after day i to get a warmer temperature. If there is no future day with a warmer temperature, store 0.",
      examples: [
        {
          input: "[73, 74, 75, 71, 69, 72, 76, 73]",
          output: "[1, 1, 4, 2, 1, 1, 0, 0]",
          explanation: "For example, after 75 degrees, four days pass before a warmer temperature of 76 degrees."
        },
        {
          input: "[30, 40, 50, 60]",
          output: "[1, 1, 1, 0]",
          explanation: "Each day has a warmer temperature the following day, except the final day."
        }
      ],
      constraints: [
        "1 <= len(temperatures) <= 10^5",
        "30 <= temperatures[i] <= 100"
      ],
      hints: [
        "For each day, you need to find the next day with a strictly higher temperature.",
        "Maintain a stack of indices whose warmer day has not been found.",
        "When the current temperature is higher than the temperature at the top index, calculate the difference between their indices."
      ],
      solution: `def daily_temperatures(temperatures):
    result = [0] * len(temperatures)
    stack = []

    for i, temperature in enumerate(temperatures):
        while stack and temperature > temperatures[stack[-1]]:
            previous_day = stack.pop()
            result[previous_day] = i - previous_day

        stack.append(i)

    return result`,
      explanation: [
        "Create a result array initialised with zeroes.",
        "Maintain a stack containing indices of days that are still waiting for a warmer temperature.",
        "Traverse the temperatures using enumerate().",
        "If the current temperature is higher than the temperature at the top index, a warmer day has been found.",
        "Pop the previous index and calculate the waiting time as the difference between the indices.",
        "Store the waiting time in the result array.",
        "Push the current index onto the stack.",
        "Any indices remaining in the stack have no warmer future day, so their answers remain zero."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    },
    {
      id: "sq-08",
      title: "Largest Rectangle in Histogram",
      difficulty: "Hard",
      description:
        "Given an array heights representing the heights of histogram bars, where each bar has a width of 1, return the area of the largest rectangle that can be formed using consecutive bars.",
      examples: [
        {
          input: "[2, 1, 5, 6, 2, 3]",
          output: "10",
          explanation: "The rectangle formed by bars of heights 5 and 6 has width 2 and height 5, giving an area of 10."
        },
        {
          input: "[2, 4]",
          output: "4",
          explanation: "The largest rectangle is formed by the bar of height 4 and width 1."
        }
      ],
      constraints: [
        "1 <= len(heights) <= 10^5",
        "0 <= heights[i] <= 10^4"
      ],
      hints: [
        "The area of a rectangle depends on its height and the number of consecutive bars that can support that height.",
        "Use a monotonic increasing stack to identify when a bar can no longer extend to the right.",
        "When a shorter bar appears, pop taller bars and calculate their maximum possible rectangle widths."
      ],
      solution: `def largest_rectangle_area(heights):
    stack = []
    maximum = 0

    for i in range(len(heights) + 1):
        current_height = heights[i] if i < len(heights) else 0

        while stack and heights[stack[-1]] > current_height:
            height = heights[stack.pop()]

            if stack:
                width = i - stack[-1] - 1
            else:
                width = i

            maximum = max(maximum, height * width)

        stack.append(i)

    return maximum`,
      explanation: [
        "Maintain a stack of indices whose corresponding heights are in non-decreasing order.",
        "Traverse the histogram and include one extra iteration with a virtual height of zero to process all remaining bars.",
        "When the current height is smaller than the height at the top of the stack, pop the taller bar.",
        "The popped bar's height is the limiting height of the rectangle being calculated.",
        "If the stack is not empty, the new top identifies the nearest smaller bar on the left.",
        "Calculate the width using i - stack[-1] - 1. If the stack is empty, the width is i.",
        "Calculate the rectangle area and update the maximum.",
        "Continue until every bar has been processed.",
        "Return the largest rectangle area."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    }
  ]
};
