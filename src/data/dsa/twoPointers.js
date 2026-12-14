
export const twoPointersTopic = {
  id: "two-pointers",
  title: "Two Pointers",
  description:
    "Master the two-pointer technique to solve array and string problems efficiently using coordinated pointer movement.",
  totalProblems: 8,
  problems: [
    {
      id: "tp-01",
      title: "Valid Palindrome",
      difficulty: "Easy",
      description:
        "Given a string, determine whether it is a palindrome after converting all uppercase letters to lowercase and removing all non-alphanumeric characters.",
      examples: [
        {
          input: '"A man, a plan, a canal: Panama"',
          output: "True",
          explanation: 'After removing spaces and punctuation, the string becomes "amanaplanacanalpanama", which is a palindrome.'
        },
        {
          input: '"race a car"',
          output: "False",
          explanation: "The cleaned string reads differently from left to right and right to left."
        }
      ],
      constraints: [
        "1 <= len(s) <= 2 * 10^5",
        "s consists of printable ASCII characters."
      ],
      hints: [
        "A palindrome reads the same from both directions.",
        "Use one pointer at the beginning and another at the end.",
        "Skip non-alphanumeric characters and compare the remaining characters without considering case."
      ],
      solution: `def is_palindrome(s):
    left = 0
    right = len(s) - 1

    while left < right:
        if not s[left].isalnum():
            left += 1
            continue

        if not s[right].isalnum():
            right -= 1
            continue

        if s[left].lower() != s[right].lower():
            return False

        left += 1
        right -= 1

    return True`,
      explanation: [
        "Initialise left at the beginning and right at the end of the string.",
        "Skip characters that are not alphanumeric.",
        "Compare the lowercase versions of the characters at both pointers.",
        "If they differ, the string is not a palindrome.",
        "Move both pointers towards the centre.",
        "If all comparisons match, return True."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "tp-02",
      title: "Reverse a String In-Place",
      difficulty: "Easy",
      description:
        "Given a list of characters, reverse it in place. You must modify the original list without creating another list.",
      examples: [
        {
          input: '["h", "e", "l", "l", "o"]',
          output: '["o", "l", "l", "e", "h"]',
          explanation: "The characters are reversed by swapping elements from opposite ends."
        },
        {
          input: '["H", "a", "n", "n", "a", "h"]',
          output: '["h", "a", "n", "n", "a", "H"]',
          explanation: "The original character list is reversed in place."
        }
      ],
      constraints: [
        "1 <= len(s) <= 10^5",
        "s[i] is a printable ASCII character."
      ],
      hints: [
        "You do not need to create a second list.",
        "Use two pointers at opposite ends.",
        "Swap the characters and move both pointers towards the centre."
      ],
      solution: `def reverse_string(s):
    left = 0
    right = len(s) - 1

    while left < right:
        s[left], s[right] = s[right], s[left]
        left += 1
        right -= 1

    return s`,
      explanation: [
        "Place left at the first character and right at the last.",
        "Swap the characters at the two positions.",
        "Move left one position forward and right one position backward.",
        "Continue until the pointers meet or cross.",
        "Return the modified list."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "tp-03",
      title: "Two Sum II – Sorted Array",
      difficulty: "Easy",
      description:
        "Given a 1-indexed array of integers sorted in non-decreasing order and a target value, find two numbers whose sum equals the target. Return their 1-based indices. Exactly one solution exists, and you may not use the same element twice.",
      examples: [
        {
          input: "numbers = [2, 7, 11, 15], target = 9",
          output: "[1, 2]",
          explanation: "2 + 7 = 9, and their 1-based indices are 1 and 2."
        },
        {
          input: "numbers = [2, 3, 4], target = 6",
          output: "[1, 3]",
          explanation: "2 + 4 = 6."
        }
      ],
      constraints: [
        "2 <= len(numbers) <= 3 * 10^4",
        "-1000 <= numbers[i] <= 1000",
        "numbers is sorted in non-decreasing order.",
        "-1000 <= target <= 1000",
        "Exactly one valid solution exists."
      ],
      hints: [
        "Since the array is sorted, you can use the order of its elements.",
        "Start with one pointer at each end of the array.",
        "If the sum is too small, move the left pointer right. If it is too large, move the right pointer left."
      ],
      solution: `def two_sum(numbers, target):
    left = 0
    right = len(numbers) - 1

    while left < right:
        current_sum = numbers[left] + numbers[right]

        if current_sum == target:
            return [left + 1, right + 1]
        elif current_sum < target:
            left += 1
        else:
            right -= 1`,
      explanation: [
        "Start left at index 0 and right at the final index.",
        "Calculate the sum of the two pointed elements.",
        "If the sum equals the target, return their 1-based indices.",
        "If the sum is smaller, move left forward to increase the sum.",
        "If the sum is larger, move right backward to decrease the sum.",
        "Continue until the correct pair is found."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "tp-04",
      title: "Merge Strings Alternately",
      difficulty: "Easy",
      description:
        "Given two strings word1 and word2, merge them by adding characters in alternating order, starting with word1. If one string is longer, append its remaining characters at the end.",
      examples: [
        {
          input: 'word1 = "abc", word2 = "pqr"',
          output: '"apbqcr"',
          explanation: "Characters are taken alternately from both strings."
        },
        {
          input: 'word1 = "ab", word2 = "pqrs"',
          output: '"apbqrs"',
          explanation: "After alternating through word1, the remaining characters of word2 are appended."
        }
      ],
      constraints: [
        "1 <= len(word1), len(word2) <= 100",
        "word1 and word2 consist of lowercase English letters."
      ],
      hints: [
        "Use one index for each string.",
        "Append a character from each string whenever that index is valid.",
        "Make sure the remaining characters of the longer string are included."
      ],
      solution: `def merge_alternately(word1, word2):
    i = 0
    j = 0
    result = []

    while i < len(word1) or j < len(word2):
        if i < len(word1):
            result.append(word1[i])
            i += 1

        if j < len(word2):
            result.append(word2[j])
            j += 1

    return "".join(result)`,
      explanation: [
        "Create two pointers, one for each string.",
        "Create an empty list to store the merged characters.",
        "While either string has remaining characters, append the next character from word1 if available.",
        "Append the next character from word2 if available.",
        "Join the collected characters into a string and return it."
      ],
      timeComplexity: "O(n + m)",
      spaceComplexity: "O(n + m)"
    },
    {
      id: "tp-05",
      title: "3Sum",
      difficulty: "Medium",
      description:
        "Given an integer array nums, return all unique triplets [a, b, c] such that a + b + c = 0. The solution must not contain duplicate triplets.",
      examples: [
        {
          input: "[-1, 0, 1, 2, -1, -4]",
          output: "[[-1, -1, 2], [-1, 0, 1]]",
          explanation: "Both triplets sum to zero, and duplicate triplets are excluded."
        },
        {
          input: "[0, 1, 1]",
          output: "[]",
          explanation: "No three elements sum to zero."
        }
      ],
      constraints: [
        "3 <= len(nums) <= 3000",
        "-10^5 <= nums[i] <= 10^5"
      ],
      hints: [
        "Sorting the array makes it easier to find pairs with a required sum.",
        "Fix one element and use two pointers to find the other two.",
        "Skip repeated values for the fixed element and both pointers to avoid duplicate triplets."
      ],
      solution: `def three_sum(nums):
    nums.sort()
    result = []

    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue

        if nums[i] > 0:
            break

        left = i + 1
        right = len(nums) - 1

        while left < right:
            total = nums[i] + nums[left] + nums[right]

            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                result.append([nums[i], nums[left], nums[right]])

                left += 1
                right -= 1

                while left < right and nums[left] == nums[left - 1]:
                    left += 1

                while left < right and nums[right] == nums[right + 1]:
                    right -= 1

    return result`,
      explanation: [
        "Sort the array so that two-pointer movement can control the sum.",
        "Fix one element using the outer loop.",
        "Skip the fixed element if it duplicates the previous one.",
        "Use left and right pointers to find a pair that completes a sum of zero.",
        "Move left forward when the sum is too small and right backward when it is too large.",
        "When a triplet is found, add it and move both pointers.",
        "Skip duplicate values at both pointers to ensure unique triplets."
      ],
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1) auxiliary, excluding sorting and output"
    },
    {
      id: "tp-06",
      title: "Container With Most Water",
      difficulty: "Medium",
      description:
        "Given an array height where each value represents the height of a vertical line, find two lines that together with the x-axis form a container holding the maximum amount of water. Return the maximum area.",
      examples: [
        {
          input: "[1, 8, 6, 2, 5, 4, 8, 3, 7]",
          output: "49",
          explanation: "The lines at indices 1 and 8 form a container with width 7 and height 7, giving an area of 49."
        },
        {
          input: "[1, 1]",
          output: "1",
          explanation: "The only possible container has width 1 and height 1."
        }
      ],
      constraints: [
        "2 <= len(height) <= 10^5",
        "0 <= height[i] <= 10^4"
      ],
      hints: [
        "The area depends on the width and the shorter of the two lines.",
        "Start with pointers at both ends.",
        "Move the pointer pointing to the shorter line because moving the taller line cannot improve the limiting height."
      ],
      solution: `def max_area(height):
    left = 0
    right = len(height) - 1
    best = 0

    while left < right:
        width = right - left
        current_height = min(height[left], height[right])

        area = width * current_height
        best = max(best, area)

        if height[left] < height[right]:
            left += 1
        else:
            right -= 1

    return best`,
      explanation: [
        "Start with the widest possible container using the two end pointers.",
        "Calculate the width and the limiting height, which is the shorter line.",
        "Calculate the current area and update the maximum.",
        "Move the pointer at the shorter line inward.",
        "Repeat until the pointers meet.",
        "Return the maximum area found."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "tp-07",
      title: "Partition Array by Parity",
      difficulty: "Medium",
      description:
        "Given an integer array nums, rearrange it so that all even elements appear before all odd elements. The relative order within each group does not need to be preserved. Return the rearranged array.",
      examples: [
        {
          input: "[3, 1, 2, 4]",
          output: "[4, 2, 1, 3]",
          explanation: "The even numbers appear before the odd numbers."
        },
        {
          input: "[0, 2, 1]",
          output: "[0, 2, 1]",
          explanation: "Both even elements already appear before the odd element."
        }
      ],
      constraints: [
        "1 <= len(nums) <= 5000",
        "0 <= nums[i] <= 5000"
      ],
      hints: [
        "An even number has a remainder of zero when divided by two.",
        "Use one pointer from the left and another from the right.",
        "Move past elements already on the correct side and swap misplaced odd and even elements."
      ],
      solution: `def sort_array_by_parity(nums):
    left = 0
    right = len(nums) - 1

    while left < right:
        while left < right and nums[left] % 2 == 0:
            left += 1

        while left < right and nums[right] % 2 == 1:
            right -= 1

        if left < right:
            nums[left], nums[right] = nums[right], nums[left]
            left += 1
            right -= 1

    return nums`,
      explanation: [
        "Place left at the beginning and right at the end.",
        "Move left forward while it points to an even number.",
        "Move right backward while it points to an odd number.",
        "If the pointers have not met, the left element is odd and the right element is even.",
        "Swap these misplaced elements and move both pointers inward.",
        "Return the rearranged array."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "tp-08",
      title: "Trapping Rain Water",
      difficulty: "Hard",
      description:
        "Given an array height representing the elevation map where the width of each bar is 1, calculate how much rainwater can be trapped after raining.",
      examples: [
        {
          input: "[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]",
          output: "6",
          explanation: "The elevation map traps a total of 6 units of water."
        },
        {
          input: "[4, 2, 0, 3, 2, 5]",
          output: "9",
          explanation: "The elevation map traps a total of 9 units of water."
        }
      ],
      constraints: [
        "1 <= len(height) <= 2 * 10^4",
        "0 <= height[i] <= 10^5"
      ],
      hints: [
        "Water above a position depends on the tallest boundary to its left and right.",
        "Maintain the maximum height seen so far from both ends.",
        "Process the side with the smaller current boundary because that side determines how much water can be trapped."
      ],
      solution: `def trap(height):
    left = 0
    right = len(height) - 1

    left_max = 0
    right_max = 0
    water = 0

    while left < right:
        if height[left] < height[right]:
            if height[left] >= left_max:
                left_max = height[left]
            else:
                water += left_max - height[left]

            left += 1
        else:
            if height[right] >= right_max:
                right_max = height[right]
            else:
                water += right_max - height[right]

            right -= 1

    return water`,
      explanation: [
        "Initialise pointers at both ends of the elevation map.",
        "Maintain left_max and right_max to track the tallest boundaries seen so far.",
        "Compare the heights at the two pointers.",
        "Process the side with the smaller current height because its water level is limited by that side.",
        "If the current height is below its maximum boundary, add the difference to the trapped water.",
        "Otherwise, update the corresponding maximum boundary.",
        "Move the processed pointer inward and continue.",
        "Return the total trapped water."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    }
  ]
};
