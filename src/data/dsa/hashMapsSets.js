
export const hashMapsSetsTopic = {
  id: "hash-maps-sets",
  title: "Hash Maps & Sets",
  description:
    "Learn to use dictionaries and sets for fast lookups, frequency counting, duplicate detection and efficient problem solving.",
  totalProblems: 8,
  problems: [
    {
      id: "hash-01",
      title: "Check if an Array Contains Duplicates",
      difficulty: "Easy",
      description:
        "Given an array of integers, return True if any value appears at least twice. Return False if every element is distinct.",
      examples: [
        {
          input: "[1, 2, 3, 1]",
          output: "True",
          explanation: "The value 1 appears more than once."
        },
        {
          input: "[1, 2, 3, 4]",
          output: "False",
          explanation: "Every element appears exactly once."
        }
      ],
      constraints: [
        "1 <= len(nums) <= 10^5",
        "-10^9 <= nums[i] <= 10^9"
      ],
      hints: [
        "A duplicate is detected when you encounter a value that you have already seen.",
        "A set stores only distinct values.",
        "Traverse the array and check whether each value is already in the set."
      ],
      solution: `def contains_duplicate(nums):
    seen = set()

    for num in nums:
        if num in seen:
            return True

        seen.add(num)

    return False`,
      explanation: [
        "Create an empty set called seen.",
        "Traverse every element in the array.",
        "If the current element is already in seen, a duplicate exists.",
        "Otherwise, add the element to seen.",
        "Return False if the traversal finishes without finding a duplicate."
      ],
      timeComplexity: "O(n) average",
      spaceComplexity: "O(n)"
    },
    {
      id: "hash-02",
      title: "Count Frequency of Each Element",
      difficulty: "Easy",
      description:
        "Given an array of integers, return a dictionary containing each distinct element and the number of times it appears.",
      examples: [
        {
          input: "[1, 2, 2, 3, 1, 1]",
          output: "{1: 3, 2: 2, 3: 1}",
          explanation: "1 appears three times, 2 appears twice and 3 appears once."
        },
        {
          input: "[5, 5, 5]",
          output: "{5: 3}",
          explanation: "The only distinct element is 5, and its frequency is 3."
        }
      ],
      constraints: [
        "1 <= len(nums) <= 10^5",
        "-10^9 <= nums[i] <= 10^9"
      ],
      hints: [
        "A dictionary can store an element as a key and its frequency as a value.",
        "For every element, check whether it already exists in the dictionary.",
        "Increase its count if it exists; otherwise, initialise its count to 1."
      ],
      solution: `def count_frequency(nums):
    frequency = {}

    for num in nums:
        if num in frequency:
            frequency[num] += 1
        else:
            frequency[num] = 1

    return frequency`,
      explanation: [
        "Create an empty dictionary called frequency.",
        "Traverse the array one element at a time.",
        "If the element already exists as a key, increase its count.",
        "Otherwise, add it to the dictionary with a count of 1.",
        "Return the completed frequency dictionary."
      ],
      timeComplexity: "O(n) average",
      spaceComplexity: "O(n)"
    },
    {
      id: "hash-03",
      title: "Find the First Non-Repeating Element",
      difficulty: "Easy",
      description:
        "Given an array of integers, return the first element that appears exactly once. If no such element exists, return -1.",
      examples: [
        {
          input: "[4, 5, 1, 2, 0, 4]",
          output: "5",
          explanation: "5 is the first element that appears exactly once."
        },
        {
          input: "[1, 1, 2, 2, 3, 3]",
          output: "-1",
          explanation: "Every element appears more than once."
        }
      ],
      constraints: [
        "1 <= len(nums) <= 10^5",
        "-10^9 <= nums[i] <= 10^9"
      ],
      hints: [
        "First determine how many times every element appears.",
        "A frequency dictionary can help you count occurrences.",
        "Make a second pass through the original array to preserve its order."
      ],
      solution: `def first_non_repeating(nums):
    frequency = {}

    for num in nums:
        frequency[num] = frequency.get(num, 0) + 1

    for num in nums:
        if frequency[num] == 1:
            return num

    return -1`,
      explanation: [
        "Create a dictionary to store the frequency of each element.",
        "Traverse the array and update each element's count using get().",
        "Traverse the original array again.",
        "Return the first element whose frequency is exactly 1.",
        "Return -1 if no non-repeating element is found."
      ],
      timeComplexity: "O(n) average",
      spaceComplexity: "O(n)"
    },
    {
      id: "hash-04",
      title: "Find the Intersection of Two Arrays",
      difficulty: "Easy",
      description:
        "Given two integer arrays, return an array containing all distinct elements that appear in both arrays. The order of the result does not matter.",
      examples: [
        {
          input: "nums1 = [1, 2, 2, 3], nums2 = [2, 2, 4]",
          output: "[2]",
          explanation: "2 is the only distinct value present in both arrays."
        },
        {
          input: "nums1 = [1, 3, 5], nums2 = [2, 4, 6]",
          output: "[]",
          explanation: "The arrays have no common elements."
        }
      ],
      constraints: [
        "1 <= len(nums1), len(nums2) <= 10^5",
        "-10^9 <= nums1[i], nums2[i] <= 10^9",
        "The result must contain distinct elements only."
      ],
      hints: [
        "A set can quickly tell you whether an element exists.",
        "Convert one array into a set.",
        "Traverse the other array and collect common elements without adding duplicates."
      ],
      solution: `def intersection(nums1, nums2):
    values = set(nums1)
    result = set()

    for num in nums2:
        if num in values:
            result.add(num)

    return list(result)`,
      explanation: [
        "Convert nums1 into a set so membership checks are efficient.",
        "Create an empty result set.",
        "Traverse nums2 and check whether each element exists in the first set.",
        "Add common elements to the result set.",
        "Convert the result set into a list and return it."
      ],
      timeComplexity: "O(n + m) average",
      spaceComplexity: "O(n + k)"
    },
    {
      id: "hash-05",
      title: "Two Sum",
      difficulty: "Medium",
      description:
        "Given an array of integers and a target value, return the indices of two distinct elements whose sum equals the target. Assume exactly one valid answer exists.",
      examples: [
        {
          input: "nums = [2, 7, 11, 15], target = 9",
          output: "[0, 1]",
          explanation: "nums[0] + nums[1] equals 2 + 7 = 9."
        },
        {
          input: "nums = [3, 2, 4], target = 6",
          output: "[1, 2]",
          explanation: "nums[1] + nums[2] equals 2 + 4 = 6."
        }
      ],
      constraints: [
        "2 <= len(nums) <= 10^5",
        "-10^9 <= nums[i] <= 10^9",
        "-10^9 <= target <= 10^9",
        "Exactly one valid answer exists."
      ],
      hints: [
        "For every number, calculate the value needed to reach the target.",
        "Store previously visited numbers and their indices in a dictionary.",
        "Check whether the required complement has already been stored before adding the current number."
      ],
      solution: `def two_sum(nums, target):
    seen = {}

    for i, num in enumerate(nums):
        complement = target - num

        if complement in seen:
            return [seen[complement], i]

        seen[num] = i`,
      explanation: [
        "Create a dictionary called seen to store previously visited numbers and their indices.",
        "Traverse the array using enumerate() to get both the index and value.",
        "Calculate the complement by subtracting the current number from the target.",
        "If the complement exists in seen, return its stored index and the current index.",
        "Otherwise, store the current number and its index.",
        "Because exactly one answer exists, a valid pair will be found."
      ],
      timeComplexity: "O(n) average",
      spaceComplexity: "O(n)"
    },
    {
      id: "hash-06",
      title: "Group Anagrams",
      difficulty: "Medium",
      description:
        "Given a list of lowercase strings, group together all strings that are anagrams of each other. The order of the groups and the strings within each group does not matter.",
      examples: [
        {
          input: '["eat", "tea", "tan", "ate", "nat", "bat"]',
          output: '[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]',
          explanation: "Strings with the same characters and character frequencies belong to the same group."
        },
        {
          input: '["abc", "bca", "cab", "dog"]',
          output: '[["abc", "bca", "cab"], ["dog"]]',
          explanation: "The first three strings are anagrams; dog has no matching anagram."
        }
      ],
      constraints: [
        "1 <= len(strs) <= 10^4",
        "0 <= len(strs[i]) <= 100",
        "strs[i] contains lowercase English letters."
      ],
      hints: [
        "Anagrams contain exactly the same characters with the same frequencies.",
        "A sorted version of a word can act as a common dictionary key.",
        "Store each original word in the list associated with its sorted key."
      ],
      solution: `def group_anagrams(strs):
    groups = {}

    for word in strs:
        key = "".join(sorted(word))

        if key not in groups:
            groups[key] = []

        groups[key].append(word)

    return list(groups.values())`,
      explanation: [
        "Create a dictionary where each key represents a group of anagrams.",
        "Sort the characters of each word to generate a common key.",
        "Create a new list for the key if it does not already exist.",
        "Append the original word to the corresponding list.",
        "Return all grouped lists using groups.values()."
      ],
      timeComplexity: "O(n * k log k)",
      spaceComplexity: "O(n * k)"
    },
    {
      id: "hash-07",
      title: "Subarray Sum Equals K",
      difficulty: "Medium",
      description:
        "Given an integer array nums and an integer k, return the total number of contiguous subarrays whose sum equals k. The array may contain positive, negative and zero values.",
      examples: [
        {
          input: "nums = [1, 1, 1], k = 2",
          output: "2",
          explanation: "The subarrays [1, 1] at indices 0-1 and 1-2 both have a sum of 2."
        },
        {
          input: "nums = [1, 2, 3], k = 3",
          output: "2",
          explanation: "The subarrays [1, 2] and [3] both have a sum of 3."
        }
      ],
      constraints: [
        "1 <= len(nums) <= 2 * 10^4",
        "-1000 <= nums[i] <= 1000",
        "-10^7 <= k <= 10^7"
      ],
      hints: [
        "A prefix sum represents the sum of all elements from the beginning up to the current position.",
        "If the current prefix sum is P, a previous prefix sum of P - k forms a subarray with sum k.",
        "Use a dictionary to store how often each prefix sum has occurred. Initialise the frequency of prefix sum 0 to 1."
      ],
      solution: `def subarray_sum(nums, k):
    prefix_frequency = {0: 1}
    prefix_sum = 0
    count = 0

    for num in nums:
        prefix_sum += num
        required = prefix_sum - k

        count += prefix_frequency.get(required, 0)

        prefix_frequency[prefix_sum] = (
            prefix_frequency.get(prefix_sum, 0) + 1
        )

    return count`,
      explanation: [
        "Initialise prefix_frequency with {0: 1} to account for subarrays that start at index 0.",
        "Maintain a running prefix_sum while traversing the array.",
        "For each position, calculate required = prefix_sum - k.",
        "Every previous occurrence of required represents a subarray ending at the current position with sum k.",
        "Add that frequency to count.",
        "Record the current prefix sum in the dictionary and return the total count."
      ],
      timeComplexity: "O(n) average",
      spaceComplexity: "O(n)"
    },
    {
      id: "hash-08",
      title: "Longest Consecutive Sequence",
      difficulty: "Hard",
      description:
        "Given an unsorted array of integers, return the length of the longest sequence of consecutive values. The sequence does not need to appear in the original array's order. Your solution must run in O(n) average time.",
      examples: [
        {
          input: "[100, 4, 200, 1, 3, 2]",
          output: "4",
          explanation: "The longest consecutive sequence is [1, 2, 3, 4]."
        },
        {
          input: "[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]",
          output: "9",
          explanation: "The longest consecutive sequence is [0, 1, 2, 3, 4, 5, 6, 7, 8]."
        }
      ],
      constraints: [
        "0 <= len(nums) <= 10^5",
        "-10^9 <= nums[i] <= 10^9"
      ],
      hints: [
        "A set allows you to check whether a number exists in average O(1) time.",
        "A number can start a new sequence only if its previous consecutive value is absent.",
        "Once you find a sequence's starting value, keep checking for the next consecutive values."
      ],
      solution: `def longest_consecutive(nums):
    values = set(nums)
    longest = 0

    for num in values:
        if num - 1 not in values:
            current = num
            length = 1

            while current + 1 in values:
                current += 1
                length += 1

            longest = max(longest, length)

    return longest`,
      explanation: [
        "Convert the array into a set to remove duplicates and allow fast membership checks.",
        "Traverse the distinct values.",
        "A value starts a sequence only when its predecessor is absent from the set.",
        "From each starting value, keep checking whether the next consecutive value exists.",
        "Count the sequence length and update longest.",
        "Return the maximum sequence length."
      ],
      timeComplexity: "O(n) average",
      spaceComplexity: "O(n)"
    }
  ]
};
