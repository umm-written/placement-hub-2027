
export const arraysTopic = {
  id: "arrays",
  title: "Arrays",
  description:
    "Learn to store, access, traverse and manipulate collections of elements. Build a foundation for solving common DSA problems.",
  totalProblems: 8,
  problems: [
    {
      id: "array-01",
      title: "Find the Largest Element",
      difficulty: "Easy",
      description:
        "Given an array of integers, find and return the largest element.",
      examples: [
        {
          input: "[3, 7, 2, 9, 4]",
          output: "9",
          explanation: "9 is the largest element in the array."
        },
        {
          input: "[-5, -2, -10]",
          output: "-2",
          explanation: "-2 is the largest among the negative numbers."
        }
      ],
      constraints: [
        "1 <= len(arr) <= 10^5",
        "-10^9 <= arr[i] <= 10^9"
      ],
      hints: [
        "You only need to keep track of one value while traversing the array.",
        "Assume the first element is the largest initially.",
        "Compare every subsequent element with your current largest value."
      ],
      solution: `def find_largest(arr):
    largest = arr[0]

    for num in arr:
        if num > largest:
            largest = num

    return largest`,
      explanation: [
        "Start by assuming the first element is the largest.",
        "Traverse the array one element at a time.",
        "Whenever you find a larger element, update largest.",
        "Return largest after the traversal."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "array-02",
      title: "Find the Second Largest Element",
      difficulty: "Easy",
      description:
        "Find the second-largest distinct element in an array. If no such element exists, return -1.",
      examples: [
        {
          input: "[12, 35, 1, 10, 34, 1]",
          output: "34",
          explanation: "35 is the largest and 34 is the second-largest distinct element."
        },
        {
          input: "[10, 10, 10]",
          output: "-1",
          explanation: "There is no second-largest distinct element."
        }
      ],
      constraints: [
        "1 <= len(arr) <= 10^5",
        "-10^9 <= arr[i] <= 10^9"
      ],
      hints: [
        "You need to track two values instead of one.",
        "The second-largest value must be strictly smaller than the largest.",
        "Be careful when a new largest element is found: the previous largest becomes the second largest."
      ],
      solution: `def second_largest(arr):
    largest = float('-inf')
    second = float('-inf')

    for num in arr:
        if num > largest:
            second = largest
            largest = num
        elif largest > num > second:
            second = num

    return second if second != float('-inf') else -1`,
      explanation: [
        "Maintain two variables: largest and second.",
        "When a new largest value appears, move the old largest into second.",
        "Otherwise, update second only if the current value is distinct and larger than second.",
        "Return -1 if no second-largest distinct value exists."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "array-03",
      title: "Reverse an Array",
      difficulty: "Easy",
      description:
        "Given an array, reverse its elements in place and return the modified array.",
      examples: [
        {
          input: "[1, 2, 3, 4, 5]",
          output: "[5, 4, 3, 2, 1]",
          explanation: "The elements appear in reverse order."
        },
        {
          input: "[7, 2]",
          output: "[2, 7]",
          explanation: "The two elements exchange positions."
        }
      ],
      constraints: [
        "1 <= len(arr) <= 10^5",
        "-10^9 <= arr[i] <= 10^9"
      ],
      hints: [
        "Think about swapping elements from opposite ends.",
        "Use two pointers: one at the beginning and one at the end.",
        "Continue swapping while the left pointer is smaller than the right pointer."
      ],
      solution: `def reverse_array(arr):
    left = 0
    right = len(arr) - 1

    while left < right:
        arr[left], arr[right] = arr[right], arr[left]
        left += 1
        right -= 1

    return arr`,
      explanation: [
        "Place one pointer at the first element and another at the last.",
        "Swap the elements at these positions.",
        "Move the left pointer forward and the right pointer backward.",
        "Stop when the pointers meet or cross."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "array-04",
      title: "Check if an Array Is Sorted",
      difficulty: "Easy",
      description:
        "Given an array, determine whether its elements are sorted in non-decreasing order.",
      examples: [
        {
          input: "[1, 2, 2, 4, 5]",
          output: "True",
          explanation: "Every element is greater than or equal to the previous element."
        },
        {
          input: "[1, 3, 2, 4]",
          output: "False",
          explanation: "2 is smaller than the element before it."
        }
      ],
      constraints: [
        "1 <= len(arr) <= 10^5",
        "-10^9 <= arr[i] <= 10^9"
      ],
      hints: [
        "You don't need to compare every element with every other element.",
        "Check neighbouring elements.",
        "If an element is smaller than the element before it, the array is not sorted."
      ],
      solution: `def is_sorted(arr):
    for i in range(1, len(arr)):
        if arr[i] < arr[i - 1]:
            return False

    return True`,
      explanation: [
        "Start checking from the second element.",
        "Compare each element with its previous element.",
        "If the current element is smaller, return False.",
        "If the entire array passes the check, return True."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "array-05",
      title: "Move Zeroes to the End",
      difficulty: "Medium",
      description:
        "Move all zeroes to the end of the array while maintaining the relative order of non-zero elements. Modify the array in place.",
      examples: [
        {
          input: "[0, 1, 0, 3, 12]",
          output: "[1, 3, 12, 0, 0]",
          explanation: "Non-zero elements retain their original order."
        },
        {
          input: "[0, 0, 1]",
          output: "[1, 0, 0]",
          explanation: "The non-zero element moves to the front."
        }
      ],
      constraints: [
        "1 <= len(arr) <= 10^5",
        "-2^31 <= arr[i] <= 2^31 - 1"
      ],
      hints: [
        "Try maintaining a position where the next non-zero element should go.",
        "Traverse the array once.",
        "When you find a non-zero element, swap it into the next available position."
      ],
      solution: `def move_zeroes(arr):
    position = 0

    for i in range(len(arr)):
        if arr[i] != 0:
            arr[position], arr[i] = arr[i], arr[position]
            position += 1

    return arr`,
      explanation: [
        "position tracks where the next non-zero element belongs.",
        "Traverse the array from left to right.",
        "Whenever a non-zero element is found, swap it into position.",
        "Increment position and continue."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "array-06",
      title: "Remove Duplicates from a Sorted Array",
      difficulty: "Medium",
      description:
        "Given a sorted array, remove duplicate values in place so that each distinct value appears only once. Return the number of unique elements. The first k positions must contain the unique values in sorted order.",
      examples: [
        {
          input: "[1, 1, 2, 2, 3]",
          output: "k = 3, array prefix = [1, 2, 3]",
          explanation: "There are three distinct values."
        },
        {
          input: "[5, 5, 5]",
          output: "k = 1, array prefix = [5]",
          explanation: "Only one distinct value exists."
        }
      ],
      constraints: [
        "1 <= len(arr) <= 3 * 10^4",
        "-100 <= arr[i] <= 100",
        "The array is sorted in non-decreasing order."
      ],
      hints: [
        "Because the array is sorted, duplicates appear next to each other.",
        "Use one pointer to track the position of the last unique element.",
        "When you find a new value, place it immediately after the last unique value."
      ],
      solution: `def remove_duplicates(arr):
    if not arr:
        return 0

    k = 1

    for i in range(1, len(arr)):
        if arr[i] != arr[k - 1]:
            arr[k] = arr[i]
            k += 1

    return k`,
      explanation: [
        "If the array is empty, return 0.",
        "Start k at 1 because the first element is always unique.",
        "Compare each element with the last unique element.",
        "When a different value appears, copy it to position k.",
        "Increase k and return it. Only the first k positions are relevant."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "array-07",
      title: "Find the Missing Number",
      difficulty: "Medium",
      description:
        "An array contains n distinct numbers from the range 0 to n, with exactly one number missing. Find and return the missing number.",
      examples: [
        {
          input: "[3, 0, 1]",
          output: "2",
          explanation: "The range is 0 to 3, and 2 is missing."
        },
        {
          input: "[0, 1]",
          output: "2",
          explanation: "The range is 0 to 2, and 2 is missing."
        }
      ],
      constraints: [
        "1 <= len(arr) <= 10^4",
        "0 <= arr[i] <= n",
        "All elements are distinct."
      ],
      hints: [
        "Think about the sum of all numbers from 0 to n.",
        "The expected sum can be calculated without iterating over the complete range.",
        "Subtract the actual array sum from the expected sum."
      ],
      solution: `def missing_number(arr):
    n = len(arr)
    expected_sum = n * (n + 1) // 2
    actual_sum = sum(arr)

    return expected_sum - actual_sum`,
      explanation: [
        "The array has n elements, so its complete range is 0 through n.",
        "Calculate the expected sum using n * (n + 1) // 2.",
        "Calculate the actual sum of the array.",
        "Their difference is the missing number."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "array-08",
      title: "Maximum Subarray Sum",
      difficulty: "Hard",
      description:
        "Given an integer array, find the contiguous subarray with the largest sum and return that sum. The subarray must contain at least one element.",
      examples: [
        {
          input: "[-2, 1, -3, 4, -1, 2, 1, -5, 4]",
          output: "6",
          explanation: "The subarray [4, -1, 2, 1] has the maximum sum of 6."
        },
        {
          input: "[-5, -2, -8]",
          output: "-2",
          explanation: "The largest subarray consists of the single element -2."
        }
      ],
      constraints: [
        "1 <= len(arr) <= 10^5",
        "-10^4 <= arr[i] <= 10^4"
      ],
      hints: [
        "At each position, decide whether to extend the previous subarray or start a new one.",
        "If the previous running sum is negative, it may be better to start fresh.",
        "This problem can be solved in linear time using Kadane's Algorithm."
      ],
      solution: `def max_subarray_sum(arr):
    current_sum = arr[0]
    best_sum = arr[0]

    for i in range(1, len(arr)):
        current_sum = max(arr[i], current_sum + arr[i])
        best_sum = max(best_sum, current_sum)

    return best_sum`,
      explanation: [
        "Initialise current_sum and best_sum with the first element.",
        "For every next element, decide whether to start a new subarray or extend the current one.",
        "Update best_sum whenever current_sum becomes larger.",
        "Return best_sum after processing the array."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    }
  ]
};
