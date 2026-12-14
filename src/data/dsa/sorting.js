
export const sortingTopic = {
  id: "sorting",
  title: "Sorting",
  description:
    "Learn to arrange data efficiently using fundamental and advanced sorting algorithms. Understand comparisons, swaps, divide and conquer, and time-space trade-offs.",
  totalProblems: 8,
  problems: [
    {
      id: "sort-01",
      title: "Bubble Sort",
      difficulty: "Easy",
      description:
        "Given an array of integers, sort it in ascending order using the Bubble Sort algorithm. Do not use Python's built-in sorting functions.",
      examples: [
        {
          input: "arr = [5, 1, 4, 2, 8]",
          output: "[1, 2, 4, 5, 8]",
          explanation:
            "Adjacent elements are compared and swapped whenever they are in the wrong order. Larger elements gradually move towards the end."
        },
        {
          input: "arr = [3, 2, 1]",
          output: "[1, 2, 3]",
          explanation:
            "Repeated passes move the largest remaining element into its correct position."
        }
      ],
      constraints: [
        "0 <= len(arr) <= 10^3",
        "-10^5 <= arr[i] <= 10^5"
      ],
      hints: [
        "Compare neighbouring elements instead of comparing every element with every other element.",
        "Swap two neighbouring elements when the left one is greater.",
        "Repeat the process for multiple passes. After each pass, the largest unsorted element reaches the end."
      ],
      solution: `def bubble_sort(arr):
    n = len(arr)

    for i in range(n):
        swapped = False

        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True

        if not swapped:
            break

    return arr`,
      explanation: [
        "The outer loop controls how many passes are performed.",
        "The inner loop compares adjacent elements and swaps them if they are out of order.",
        "After each pass, the largest unsorted element reaches its correct position.",
        "The swapped flag stops the algorithm early if an entire pass makes no swaps."
      ],
      timeComplexity: "O(n²) worst case, O(n) best case",
      spaceComplexity: "O(1)"
    },
    {
      id: "sort-02",
      title: "Selection Sort",
      difficulty: "Easy",
      description:
        "Given an array of integers, sort it in ascending order using Selection Sort. Do not use Python's built-in sorting functions.",
      examples: [
        {
          input: "arr = [64, 25, 12, 22, 11]",
          output: "[11, 12, 22, 25, 64]",
          explanation:
            "The smallest remaining element is selected and placed at the beginning of the unsorted portion."
        },
        {
          input: "arr = [4, 3, 2, 1]",
          output: "[1, 2, 3, 4]",
          explanation:
            "Each pass selects the minimum element from the remaining unsorted portion."
        }
      ],
      constraints: [
        "0 <= len(arr) <= 10^3",
        "-10^5 <= arr[i] <= 10^5"
      ],
      hints: [
        "Divide the array conceptually into sorted and unsorted portions.",
        "Find the smallest element in the unsorted portion during each pass.",
        "Swap that smallest element with the first element of the unsorted portion."
      ],
      solution: `def selection_sort(arr):
    n = len(arr)

    for i in range(n):
        min_index = i

        for j in range(i + 1, n):
            if arr[j] < arr[min_index]:
                min_index = j

        arr[i], arr[min_index] = arr[min_index], arr[i]

    return arr`,
      explanation: [
        "Assume the first element of the unsorted portion is the minimum.",
        "Traverse the remaining unsorted elements to find the actual minimum.",
        "Swap the minimum element with the first element of the unsorted portion.",
        "Move the boundary of the sorted portion one position forward.",
        "Repeat until the entire array is sorted."
      ],
      timeComplexity: "O(n²) in all cases",
      spaceComplexity: "O(1)"
    },
    {
      id: "sort-03",
      title: "Insertion Sort",
      difficulty: "Easy",
      description:
        "Given an array of integers, sort it in ascending order using Insertion Sort. Build the sorted portion one element at a time.",
      examples: [
        {
          input: "arr = [5, 2, 4, 6, 1, 3]",
          output: "[1, 2, 3, 4, 5, 6]",
          explanation:
            "Each element is inserted into its correct position within the already sorted portion."
        },
        {
          input: "arr = [1, 2, 3, 4]",
          output: "[1, 2, 3, 4]",
          explanation:
            "The array is already sorted, so no shifting is required."
        }
      ],
      constraints: [
        "0 <= len(arr) <= 10^3",
        "-10^5 <= arr[i] <= 10^5"
      ],
      hints: [
        "Treat the first element as an already sorted portion.",
        "Take the next element and compare it with elements before it.",
        "Shift larger elements one position to the right and insert the selected element into the empty position."
      ],
      solution: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1

        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1

        arr[j + 1] = key

    return arr`,
      explanation: [
        "Start from the second element because a single element is already sorted.",
        "Store the current element in key.",
        "Move backwards through the sorted portion while elements are greater than key.",
        "Shift those larger elements one position to the right.",
        "Insert key into the position that becomes available."
      ],
      timeComplexity: "O(n²) worst case, O(n) best case",
      spaceComplexity: "O(1)"
    },
    {
      id: "sort-04",
      title: "Sort an Array Using Python's Built-in Sort",
      difficulty: "Easy",
      description:
        "Given an array of integers, return a new array containing the elements in ascending order. Use Python's built-in sorted() function. Do not modify the original array.",
      examples: [
        {
          input: "arr = [5, 2, 9, 1, 5, 6]",
          output: "[1, 2, 5, 5, 6, 9]",
          explanation:
            "The sorted() function returns a new list arranged in ascending order."
        },
        {
          input: "arr = [4, -2, 0, 7]",
          output: "[-2, 0, 4, 7]",
          explanation:
            "Negative numbers are placed before zero and positive numbers."
        }
      ],
      constraints: [
        "0 <= len(arr) <= 10^5",
        "-10^9 <= arr[i] <= 10^9",
        "The original array must remain unchanged."
      ],
      hints: [
        "Python provides a function that returns a sorted copy of an iterable.",
        "Use sorted(arr) instead of arr.sort().",
        "Assign the returned list to a variable and return it."
      ],
      solution: `def sort_array(arr):
    result = sorted(arr)
    return result`,
      explanation: [
        "The sorted() function accepts an iterable such as a list.",
        "It creates and returns a new sorted list.",
        "The original list remains unchanged.",
        "Python uses Timsort, a hybrid sorting algorithm derived from merge sort and insertion sort."
      ],
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)"
    },
    {
      id: "sort-05",
      title: "Sort an Array of 0s, 1s and 2s",
      difficulty: "Medium",
      description:
        "Given an array containing only 0s, 1s and 2s, sort it in ascending order. Solve the problem in one traversal without using a built-in sorting function.",
      examples: [
        {
          input: "arr = [2, 0, 2, 1, 1, 0]",
          output: "[0, 0, 1, 1, 2, 2]",
          explanation:
            "All zeroes are moved to the beginning, followed by ones and then twos."
        },
        {
          input: "arr = [2, 0, 1]",
          output: "[0, 1, 2]",
          explanation:
            "The three values are placed in their correct order using a single traversal."
        }
      ],
      constraints: [
        "1 <= len(arr) <= 10^5",
        "arr[i] is either 0, 1 or 2.",
        "The algorithm must use O(1) auxiliary space."
      ],
      hints: [
        "Maintain three regions: one for zeroes, one for ones and one for twos.",
        "Use three pointers: low, mid and high.",
        "When arr[mid] is 0, swap it with low and advance both. When it is 1, advance mid. When it is 2, swap it with high and decrease high."
      ],
      solution: `def sort_colors(arr):
    low = 0
    mid = 0
    high = len(arr) - 1

    while mid <= high:
        if arr[mid] == 0:
            arr[low], arr[mid] = arr[mid], arr[low]
            low += 1
            mid += 1

        elif arr[mid] == 1:
            mid += 1

        else:
            arr[mid], arr[high] = arr[high], arr[mid]
            high -= 1

    return arr`,
      explanation: [
        "low marks the next position where a zero should go.",
        "mid scans the elements that have not yet been classified.",
        "high marks the next position where a two should go.",
        "When the current value is zero, swap it with the low position and advance low and mid.",
        "When the current value is one, it is already in the correct region, so advance mid.",
        "When the current value is two, swap it with high and decrease high. Do not advance mid because the swapped-in value still needs inspection.",
        "Stop when mid crosses high."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "sort-06",
      title: "Merge Two Sorted Arrays",
      difficulty: "Medium",
      description:
        "Given two arrays sorted in ascending order, merge them into a single sorted array. Do not use a built-in sorting function.",
      examples: [
        {
          input: "arr1 = [1, 3, 5], arr2 = [2, 4, 6]",
          output: "[1, 2, 3, 4, 5, 6]",
          explanation:
            "The smallest remaining element from either array is repeatedly added to the result."
        },
        {
          input: "arr1 = [1, 2, 3], arr2 = [4, 5]",
          output: "[1, 2, 3, 4, 5]",
          explanation:
            "After one array is exhausted, the remaining elements of the other array are appended."
        }
      ],
      constraints: [
        "0 <= len(arr1), len(arr2) <= 10^5",
        "Both input arrays are sorted in ascending order."
      ],
      hints: [
        "Use one pointer for each array.",
        "Compare the elements at the two pointers and append the smaller one.",
        "When one array is exhausted, append all remaining elements from the other array."
      ],
      solution: `def merge_sorted_arrays(arr1, arr2):
    i = 0
    j = 0
    result = []

    while i < len(arr1) and j < len(arr2):
        if arr1[i] <= arr2[j]:
            result.append(arr1[i])
            i += 1
        else:
            result.append(arr2[j])
            j += 1

    result.extend(arr1[i:])
    result.extend(arr2[j:])

    return result`,
      explanation: [
        "Initialize two pointers at the beginning of the input arrays.",
        "Compare the elements currently pointed to by i and j.",
        "Append the smaller element to the result and advance its pointer.",
        "Continue until one array has no remaining elements.",
        "Append the remaining elements from both arrays. At most one of these slices will be non-empty.",
        "The result is sorted because both input arrays were already sorted."
      ],
      timeComplexity: "O(n + m)",
      spaceComplexity: "O(n + m)"
    },
    {
      id: "sort-07",
      title: "Implement Merge Sort",
      difficulty: "Medium",
      description:
        "Given an array of integers, sort it in ascending order using the Merge Sort algorithm. Implement the divide-and-conquer approach without using a built-in sorting function.",
      examples: [
        {
          input: "arr = [38, 27, 43, 3, 9, 82, 10]",
          output: "[3, 9, 10, 27, 38, 43, 82]",
          explanation:
            "The array is divided into smaller parts, each part is sorted, and the sorted parts are merged."
        },
        {
          input: "arr = [5, 1, 4, 2]",
          output: "[1, 2, 4, 5]",
          explanation:
            "The array is repeatedly divided until single-element portions remain, then those portions are merged in sorted order."
        }
      ],
      constraints: [
        "0 <= len(arr) <= 10^5",
        "-10^9 <= arr[i] <= 10^9"
      ],
      hints: [
        "Think of dividing the array into two halves until each portion contains at most one element.",
        "A single-element array is already sorted. Use recursion to sort the left and right halves.",
        "Use a merge function to combine the two sorted halves."
      ],
      solution: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2

    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)


def merge(left, right):
    i = 0
    j = 0
    result = []

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])

    return result`,
      explanation: [
        "The base case returns an array containing zero or one element because it is already sorted.",
        "Calculate the middle index and divide the array into left and right halves.",
        "Recursively sort both halves.",
        "The merge function compares the first remaining elements of both sorted halves.",
        "Append the smaller element and advance its pointer.",
        "Append any remaining elements after one half is exhausted.",
        "Return the merged sorted array."
      ],
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)"
    },
    {
      id: "sort-08",
      title: "Implement Quick Sort",
      difficulty: "Hard",
      description:
        "Given an array of integers, sort it in ascending order using the Quick Sort algorithm. Choose the last element as the pivot and use partitioning to place it in its correct position.",
      examples: [
        {
          input: "arr = [10, 7, 8, 9, 1, 5]",
          output: "[1, 5, 7, 8, 9, 10]",
          explanation:
            "The pivot partitions the array into smaller and larger elements, and the two partitions are sorted recursively."
        },
        {
          input: "arr = [4, 2, 4, 1, 3]",
          output: "[1, 2, 3, 4, 4]",
          explanation:
            "Repeated partitioning places each pivot in its correct sorted position, including when duplicate values exist."
        }
      ],
      constraints: [
        "0 <= len(arr) <= 10^5",
        "-10^9 <= arr[i] <= 10^9",
        "Use the last element as the pivot."
      ],
      hints: [
        "Choose the last element of the current portion as the pivot.",
        "Move elements smaller than or equal to the pivot to its left.",
        "Place the pivot after the smaller elements, then recursively sort the portions on both sides."
      ],
      solution: `def quick_sort(arr):
    def partition(low, high):
        pivot = arr[high]
        i = low - 1

        for j in range(low, high):
            if arr[j] <= pivot:
                i += 1
                arr[i], arr[j] = arr[j], arr[i]

        arr[i + 1], arr[high] = arr[high], arr[i + 1]
        return i + 1

    def sort(low, high):
        if low < high:
            pivot_index = partition(low, high)

            sort(low, pivot_index - 1)
            sort(pivot_index + 1, high)

    sort(0, len(arr) - 1)
    return arr`,
      explanation: [
        "Select the last element of the current portion as the pivot.",
        "The partition function maintains a boundary for elements smaller than or equal to the pivot.",
        "Traverse the portion and move each element smaller than or equal to the pivot to the left side.",
        "Place the pivot immediately after that boundary. It is now in its final sorted position.",
        "Recursively apply Quick Sort to the portions on the left and right of the pivot.",
        "Stop when a portion contains zero or one element."
      ],
      timeComplexity: "O(n log n) average, O(n²) worst case",
      spaceComplexity: "O(log n) average recursion stack, O(n) worst case"
    }
  ]
};
