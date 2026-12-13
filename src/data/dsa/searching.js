
export const searchingTopic = {
  id: "searching",
  title: "Searching",
  description:
    "Learn how to locate elements efficiently using linear search, binary search and variations of search algorithms. Understand sorted data, search boundaries and binary search techniques.",
  totalProblems: 8,
  problems: [
    {
      id: "search-01",
      title: "Linear Search",
      difficulty: "Easy",
      description:
        "Given an array of integers and a target value, find the index of the target. Return -1 if the target does not exist. If the target appears multiple times, return its first occurrence.",
      examples: [
        {
          input: "arr = [4, 2, 7, 1, 9], target = 7",
          output: "2",
          explanation: "The target 7 is present at index 2."
        },
        {
          input: "arr = [3, 5, 8, 2], target = 6",
          output: "-1",
          explanation: "The target 6 does not exist in the array."
        }
      ],
      constraints: [
        "0 <= len(arr) <= 10^5",
        "-10^9 <= arr[i], target <= 10^9"
      ],
      hints: [
        "You need to examine the elements one by one.",
        "Compare each element with the target value.",
        "Traverse from left to right and return the index as soon as you find a match."
      ],
      solution: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i

    return -1`,
      explanation: [
        "Start traversing the array from index 0.",
        "Compare each element with the target.",
        "If an element matches, return its index immediately.",
        "If the traversal finishes without a match, return -1."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "search-02",
      title: "Binary Search",
      difficulty: "Easy",
      description:
        "Given a sorted array of distinct integers and a target value, find the index of the target using binary search. Return -1 if the target does not exist.",
      examples: [
        {
          input: "arr = [1, 3, 5, 7, 9, 11], target = 7",
          output: "3",
          explanation: "The target 7 is present at index 3."
        },
        {
          input: "arr = [2, 4, 6, 8, 10], target = 5",
          output: "-1",
          explanation: "The target 5 is not present in the sorted array."
        }
      ],
      constraints: [
        "0 <= len(arr) <= 10^5",
        "-10^9 <= arr[i], target <= 10^9",
        "The array is sorted in strictly increasing order."
      ],
      hints: [
        "Because the array is sorted, you do not need to examine every element.",
        "Maintain two pointers representing the current search range.",
        "Check the middle element. Eliminate the half that cannot contain the target."
      ],
      solution: `def binary_search(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:
        mid = left + (right - left) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1`,
      explanation: [
        "Initialise left and right to represent the entire array.",
        "Calculate the middle index of the current search range.",
        "If the middle element matches the target, return its index.",
        "If the middle element is smaller, search the right half.",
        "Otherwise, search the left half.",
        "If left becomes greater than right, the target does not exist."
      ],
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "search-03",
      title: "Find First Occurrence in a Sorted Array",
      difficulty: "Easy",
      description:
        "Given a sorted array that may contain duplicate values, find the first index at which the target appears. Return -1 if the target is absent. You must use binary search.",
      examples: [
        {
          input: "arr = [1, 2, 2, 2, 3, 4], target = 2",
          output: "1",
          explanation: "The target 2 first appears at index 1."
        },
        {
          input: "arr = [1, 3, 5, 7], target = 4",
          output: "-1",
          explanation: "The target 4 is not present."
        }
      ],
      constraints: [
        "0 <= len(arr) <= 10^5",
        "-10^9 <= arr[i], target <= 10^9",
        "The array is sorted in non-decreasing order."
      ],
      hints: [
        "A normal binary search may return any occurrence of the target.",
        "When you find the target, there may still be another occurrence to its left.",
        "Store the current index as a possible answer and continue searching the left half."
      ],
      solution: `def first_occurrence(arr, target):
    left = 0
    right = len(arr) - 1
    answer = -1

    while left <= right:
        mid = left + (right - left) // 2

        if arr[mid] == target:
            answer = mid
            right = mid - 1
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return answer`,
      explanation: [
        "Initialise the answer to -1.",
        "Perform binary search on the sorted array.",
        "When the middle element equals the target, save its index.",
        "Continue searching the left half because an earlier occurrence may exist.",
        "Return the saved index after the search finishes."
      ],
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "search-04",
      title: "Find Last Occurrence in a Sorted Array",
      difficulty: "Easy",
      description:
        "Given a sorted array that may contain duplicate values, find the last index at which the target appears. Return -1 if the target is absent. You must use binary search.",
      examples: [
        {
          input: "arr = [1, 2, 2, 2, 3, 4], target = 2",
          output: "3",
          explanation: "The target 2 last appears at index 3."
        },
        {
          input: "arr = [1, 3, 5, 7], target = 4",
          output: "-1",
          explanation: "The target 4 is not present."
        }
      ],
      constraints: [
        "0 <= len(arr) <= 10^5",
        "-10^9 <= arr[i], target <= 10^9",
        "The array is sorted in non-decreasing order."
      ],
      hints: [
        "When duplicates exist, the first match may not be the last one.",
        "When you find the target, check whether another occurrence may exist to its right.",
        "Save the current index and continue searching the right half."
      ],
      solution: `def last_occurrence(arr, target):
    left = 0
    right = len(arr) - 1
    answer = -1

    while left <= right:
        mid = left + (right - left) // 2

        if arr[mid] == target:
            answer = mid
            left = mid + 1
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return answer`,
      explanation: [
        "Initialise the answer to -1.",
        "Perform binary search on the sorted array.",
        "When the middle element equals the target, save its index.",
        "Continue searching the right half because a later occurrence may exist.",
        "Return the saved index after the search finishes."
      ],
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "search-05",
      title: "Count Occurrences in a Sorted Array",
      difficulty: "Medium",
      description:
        "Given a sorted array that may contain duplicates and a target value, count how many times the target appears. Solve the problem using binary search.",
      examples: [
        {
          input: "arr = [1, 2, 2, 2, 3, 4], target = 2",
          output: "3",
          explanation: "The target 2 appears three times."
        },
        {
          input: "arr = [1, 2, 3, 4, 5], target = 6",
          output: "0",
          explanation: "The target 6 does not appear in the array."
        }
      ],
      constraints: [
        "0 <= len(arr) <= 10^5",
        "-10^9 <= arr[i], target <= 10^9",
        "The array is sorted in non-decreasing order."
      ],
      hints: [
        "You have already learned how to find the first and last occurrences.",
        "The number of occurrences depends on the distance between these two indices.",
        "If either occurrence does not exist, return 0."
      ],
      solution: `def count_occurrences(arr, target):
    def find_bound(find_first):
        left, right = 0, len(arr) - 1
        answer = -1

        while left <= right:
            mid = left + (right - left) // 2

            if arr[mid] == target:
                answer = mid
                if find_first:
                    right = mid - 1
                else:
                    left = mid + 1
            elif arr[mid] < target:
                left = mid + 1
            else:
                right = mid - 1

        return answer

    first = find_bound(True)

    if first == -1:
        return 0

    last = find_bound(False)
    return last - first + 1`,
      explanation: [
        "Find the first occurrence of the target using binary search.",
        "If it does not exist, return 0.",
        "Find the last occurrence using binary search.",
        "Every index between these two positions contains the target because the array is sorted.",
        "Calculate the count using last - first + 1."
      ],
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "search-06",
      title: "Search Insert Position",
      difficulty: "Medium",
      description:
        "Given a sorted array of distinct integers and a target value, return the index if the target is found. Otherwise, return the index where it should be inserted to maintain sorted order. You must use binary search.",
      examples: [
        {
          input: "arr = [1, 3, 5, 6], target = 5",
          output: "2",
          explanation: "The target already exists at index 2."
        },
        {
          input: "arr = [1, 3, 5, 6], target = 2",
          output: "1",
          explanation: "Inserting 2 at index 1 keeps the array sorted."
        }
      ],
      constraints: [
        "0 <= len(arr) <= 10^5",
        "-10^9 <= arr[i], target <= 10^9",
        "The array is sorted in strictly increasing order."
      ],
      hints: [
        "Think about where the target would belong if it were inserted into the sorted array.",
        "If an element is smaller than the target, the insertion position must be to its right.",
        "When the search ends, left points to the correct insertion position."
      ],
      solution: `def search_insert(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:
        mid = left + (right - left) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return left`,
      explanation: [
        "Initialise the binary search boundaries.",
        "Calculate the middle index.",
        "If the target is found, return its index.",
        "If the middle element is smaller, move left to mid + 1.",
        "Otherwise, move right to mid - 1.",
        "When the search ends, left indicates the correct insertion position."
      ],
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "search-07",
      title: "Find the Integer Square Root",
      difficulty: "Medium",
      description:
        "Given a non-negative integer x, return the integer part of its square root. In other words, return the largest integer r such that r * r <= x. Do not use built-in square root functions.",
      examples: [
        {
          input: "x = 16",
          output: "4",
          explanation: "The square root of 16 is exactly 4."
        },
        {
          input: "x = 27",
          output: "5",
          explanation: "The square root of 27 is approximately 5.19, so the integer part is 5."
        }
      ],
      constraints: [
        "0 <= x <= 2^31 - 1"
      ],
      hints: [
        "The answer must be between 0 and x for positive x.",
        "If mid * mid is smaller than or equal to x, mid may be a valid answer.",
        "Use binary search to find the largest integer whose square does not exceed x."
      ],
      solution: `def integer_sqrt(x):
    left = 0
    right = x
    answer = 0

    while left <= right:
        mid = left + (right - left) // 2

        if mid * mid <= x:
            answer = mid
            left = mid + 1
        else:
            right = mid - 1

    return answer`,
      explanation: [
        "Initialise the search range from 0 to x.",
        "Calculate the middle value.",
        "If mid * mid is less than or equal to x, mid is a possible answer.",
        "Store it and search the larger half for a better answer.",
        "If its square is greater than x, search the smaller half.",
        "Return the largest valid integer found."
      ],
      timeComplexity: "O(log x)",
      spaceComplexity: "O(1)"
    },
    {
      id: "search-08",
      title: "Search in a Rotated Sorted Array",
      difficulty: "Hard",
      description:
        "A sorted array of distinct integers has been rotated at an unknown pivot. Given the rotated array and a target value, find the target's index. Return -1 if it does not exist. Your solution must run in O(log n) time.",
      examples: [
        {
          input: "arr = [4, 5, 6, 7, 0, 1, 2], target = 0",
          output: "4",
          explanation: "The target 0 is present at index 4."
        },
        {
          input: "arr = [4, 5, 6, 7, 0, 1, 2], target = 3",
          output: "-1",
          explanation: "The target 3 does not exist in the rotated array."
        }
      ],
      constraints: [
        "1 <= len(arr) <= 10^5",
        "-10^4 <= arr[i] <= 10^4",
        "All elements are distinct.",
        "The array was originally sorted in strictly increasing order and rotated."
      ],
      hints: [
        "Even after rotation, at least one half of the current search range is always sorted.",
        "Check which half is sorted by comparing the leftmost and middle elements.",
        "Determine whether the target lies inside the sorted half. If it does, search there; otherwise, eliminate that half."
      ],
      solution: `def search_rotated(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:
        mid = left + (right - left) // 2

        if arr[mid] == target:
            return mid

        if arr[left] <= arr[mid]:
            if arr[left] <= target < arr[mid]:
                right = mid - 1
            else:
                left = mid + 1
        else:
            if arr[mid] < target <= arr[right]:
                left = mid + 1
            else:
                right = mid - 1

    return -1`,
      explanation: [
        "Initialise the binary search boundaries.",
        "Calculate the middle index and check whether the target is found.",
        "Determine whether the left half is sorted by comparing arr[left] and arr[mid].",
        "If the left half is sorted, check whether the target belongs inside it.",
        "Otherwise, the right half must be sorted. Check whether the target belongs there.",
        "Discard the half that cannot contain the target.",
        "Continue until the target is found or the search range becomes empty."
      ],
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)"
    }
  ]
};
