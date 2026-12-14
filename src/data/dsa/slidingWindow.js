
export const slidingWindowTopic = {
  id: "sliding-window",
  title: "Sliding Window",
  description:
    "Learn to process contiguous portions of arrays and strings efficiently by maintaining a moving window instead of repeatedly recalculating results.",
  totalProblems: 8,
  problems: [
    {
      id: "sw-01",
      title: "Maximum Sum Subarray of Size K",
      difficulty: "Easy",
      description:
        "Given an array of integers and a positive integer k, find the maximum sum of any contiguous subarray of exactly k elements.",
      examples: [
        {
          input: "nums = [2, 1, 5, 1, 3, 2], k = 3",
          output: "9",
          explanation: "The subarray [5, 1, 3] has the maximum sum of 9."
        },
        {
          input: "nums = [2, 3, 4, 1, 5], k = 2",
          output: "7",
          explanation: "The subarray [3, 4] has the maximum sum of 7."
        }
      ],
      constraints: [
        "1 <= k <= len(nums) <= 10^5",
        "-10^4 <= nums[i] <= 10^4"
      ],
      hints: [
        "First calculate the sum of the first k elements.",
        "When the window moves one position right, one element leaves and another enters.",
        "Subtract the outgoing element and add the incoming element instead of calculating the entire sum again."
      ],
      solution: `def max_subarray_sum(nums, k):
    window_sum = sum(nums[:k])
    maximum = window_sum

    for right in range(k, len(nums)):
        window_sum += nums[right]
        window_sum -= nums[right - k]

        maximum = max(maximum, window_sum)

    return maximum`,
      explanation: [
        "Calculate the sum of the first k elements and use it as the initial maximum.",
        "Move the window one position at a time.",
        "Add the new element entering the window.",
        "Subtract the element leaving the window.",
        "Update the maximum after every movement.",
        "Return the largest window sum."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "sw-02",
      title: "Average of Every Subarray of Size K",
      difficulty: "Easy",
      description:
        "Given an integer array nums and an integer k, return an array containing the average of every contiguous subarray of exactly k elements.",
      examples: [
        {
          input: "nums = [1, 3, 2, 6, -1, 4, 1, 8, 2], k = 5",
          output: "[2.2, 2.8, 2.4, 3.6, 2.8]",
          explanation: "Each output value is the average of a consecutive group of five elements."
        },
        {
          input: "nums = [5, 5, 5, 5], k = 2",
          output: "[5.0, 5.0, 5.0]",
          explanation: "Every window contains two elements with an average of 5."
        }
      ],
      constraints: [
        "1 <= k <= len(nums) <= 10^5",
        "-10^4 <= nums[i] <= 10^4"
      ],
      hints: [
        "Every window has the same number of elements.",
        "Maintain a running sum as the window moves.",
        "Divide the current window sum by k to calculate its average."
      ],
      solution: `def find_averages(nums, k):
    result = []
    window_sum = 0

    for right in range(len(nums)):
        window_sum += nums[right]

        if right >= k - 1:
            result.append(window_sum / k)
            window_sum -= nums[right - k + 1]

    return result`,
      explanation: [
        "Create an empty result list and initialise the running sum to zero.",
        "Traverse the array and add each new element to the window sum.",
        "Once the window contains k elements, calculate its average.",
        "Append the average to the result.",
        "Remove the element at the beginning of the current window before moving forward.",
        "Return all calculated averages."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n) for the result"
    },
    {
      id: "sw-03",
      title: "Maximum Number of Vowels in a Substring",
      difficulty: "Easy",
      description:
        "Given a lowercase string s and an integer k, return the maximum number of vowels in any substring of length k. The vowels are a, e, i, o and u.",
      examples: [
        {
          input: 's = "abciiidef", k = 3',
          output: "3",
          explanation: 'The substring "iii" contains three vowels.'
        },
        {
          input: 's = "aeiou", k = 2',
          output: "2",
          explanation: "Every substring of length two contains two vowels."
        }
      ],
      constraints: [
        "1 <= len(s) <= 10^5",
        "1 <= k <= len(s)",
        "s consists of lowercase English letters."
      ],
      hints: [
        "You only need to count vowels inside the current window.",
        "Calculate the vowel count for the first k characters.",
        "When the window moves, check the entering and leaving characters to update the count."
      ],
      solution: `def max_vowels(s, k):
    vowels = set("aeiou")
    count = sum(1 for ch in s[:k] if ch in vowels)
    maximum = count

    for right in range(k, len(s)):
        if s[right] in vowels:
            count += 1

        if s[right - k] in vowels:
            count -= 1

        maximum = max(maximum, count)

    return maximum`,
      explanation: [
        "Create a set containing the five vowels.",
        "Count the vowels in the first window of length k.",
        "Store this count as the initial maximum.",
        "For every new position, add one if the entering character is a vowel.",
        "Subtract one if the character leaving the window is a vowel.",
        "Update and return the maximum vowel count."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "sw-04",
      title: "Maximum Consecutive Ones III",
      difficulty: "Medium",
      description:
        "Given a binary array nums and an integer k, you may flip at most k zeroes into ones. Return the maximum number of consecutive ones possible after performing these flips.",
      examples: [
        {
          input: "nums = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k = 2",
          output: "6",
          explanation: "Flip two zeroes in the window [0, 0, 1, 1, 1, 1] to obtain six consecutive ones."
        },
        {
          input: "nums = [0, 0, 1, 1, 1, 0, 0], k = 0",
          output: "3",
          explanation: "No flips are allowed, so the longest existing sequence has length 3."
        }
      ],
      constraints: [
        "1 <= len(nums) <= 10^5",
        "nums[i] is either 0 or 1.",
        "0 <= k <= len(nums)"
      ],
      hints: [
        "Maintain a window that contains at most k zeroes.",
        "Expand the window by moving the right pointer.",
        "If the number of zeroes becomes greater than k, move the left pointer until the window becomes valid again."
      ],
      solution: `def longest_ones(nums, k):
    left = 0
    zeroes = 0
    maximum = 0

    for right in range(len(nums)):
        if nums[right] == 0:
            zeroes += 1

        while zeroes > k:
            if nums[left] == 0:
                zeroes -= 1

            left += 1

        maximum = max(maximum, right - left + 1)

    return maximum`,
      explanation: [
        "Maintain left and right pointers to represent the current window.",
        "Expand the window by moving right forward.",
        "Whenever a zero enters, increase the zero count.",
        "If the window contains more than k zeroes, move left forward until it becomes valid.",
        "Calculate the current window length and update the maximum.",
        "Return the longest valid window length."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "sw-05",
      title: "Longest Substring Without Repeating Characters",
      difficulty: "Medium",
      description:
        "Given a string s, find the length of the longest substring that contains no repeating characters.",
      examples: [
        {
          input: '"abcabcbb"',
          output: "3",
          explanation: 'The longest substring without repeating characters is "abc".'
        },
        {
          input: '"bbbbb"',
          output: "1",
          explanation: 'The longest valid substring is "b".'
        }
      ],
      constraints: [
        "0 <= len(s) <= 5 * 10^4",
        "s consists of English letters, digits, symbols and spaces."
      ],
      hints: [
        "Use a variable-size window that always contains unique characters.",
        "A set can help identify whether a character is already inside the window.",
        "When a duplicate appears, move the left pointer forward and remove characters until the duplicate is gone."
      ],
      solution: `def length_of_longest_substring(s):
    seen = set()
    left = 0
    maximum = 0

    for right in range(len(s)):
        while s[right] in seen:
            seen.remove(s[left])
            left += 1

        seen.add(s[right])
        maximum = max(maximum, right - left + 1)

    return maximum`,
      explanation: [
        "Create a set to store the characters currently inside the window.",
        "Expand the window by moving right forward.",
        "If the new character already exists in the set, remove characters from the left until it becomes unique.",
        "Add the new character to the set.",
        "Calculate the current window length and update the maximum.",
        "Return the maximum length."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(min(n, alphabet size))"
    },
    {
      id: "sw-06",
      title: "Minimum Size Subarray Sum",
      difficulty: "Medium",
      description:
        "Given an array of positive integers nums and a positive integer target, return the minimum length of a contiguous subarray whose sum is greater than or equal to target. Return 0 if no such subarray exists.",
      examples: [
        {
          input: "target = 7, nums = [2, 3, 1, 2, 4, 3]",
          output: "2",
          explanation: "The subarray [4, 3] has a sum of 7 and is the shortest valid subarray."
        },
        {
          input: "target = 4, nums = [1, 4, 4]",
          output: "1",
          explanation: "The single-element subarray [4] meets the target."
        }
      ],
      constraints: [
        "1 <= target <= 10^9",
        "1 <= len(nums) <= 10^5",
        "1 <= nums[i] <= 10^4"
      ],
      hints: [
        "All elements are positive, so expanding the window increases its sum and shrinking it decreases the sum.",
        "Expand the right pointer until the current sum reaches the target.",
        "Once the window is valid, repeatedly shrink it from the left while updating the minimum length."
      ],
      solution: `def min_subarray_len(target, nums):
    left = 0
    window_sum = 0
    minimum = float("inf")

    for right in range(len(nums)):
        window_sum += nums[right]

        while window_sum >= target:
            minimum = min(minimum, right - left + 1)
            window_sum -= nums[left]
            left += 1

    return 0 if minimum == float("inf") else minimum`,
      explanation: [
        "Initialise the left pointer, running sum and minimum length.",
        "Expand the window by adding each new element.",
        "When the sum reaches or exceeds target, the current window is valid.",
        "Update the minimum length using the current window boundaries.",
        "Shrink the window by removing the leftmost element while it remains valid.",
        "Return the minimum length, or 0 if no valid window was found."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "sw-07",
      title: "Permutation in String",
      difficulty: "Medium",
      description:
        "Given two strings s1 and s2, return True if s2 contains a substring that is a permutation of s1. Otherwise, return False. Assume both strings contain lowercase English letters.",
      examples: [
        {
          input: 's1 = "ab", s2 = "eidbaooo"',
          output: "True",
          explanation: 'The substring "ba" is a permutation of "ab".'
        },
        {
          input: 's1 = "ab", s2 = "eidboaoo"',
          output: "False",
          explanation: "No substring of length two contains exactly the characters a and b."
        }
      ],
      constraints: [
        "1 <= len(s1), len(s2) <= 10^4",
        "s1 and s2 consist of lowercase English letters."
      ],
      hints: [
        "Every permutation has exactly the same character frequencies as the original string.",
        "The required substring must have exactly len(s1) characters.",
        "Maintain a fixed-size window and compare its character frequencies with those of s1."
      ],
      solution: `def check_inclusion(s1, s2):
    if len(s1) > len(s2):
        return False

    required = [0] * 26
    window = [0] * 26

    for ch in s1:
        required[ord(ch) - ord('a')] += 1

    k = len(s1)

    for right in range(len(s2)):
        window[ord(s2[right]) - ord('a')] += 1

        if right >= k:
            window[ord(s2[right - k]) - ord('a')] -= 1

        if window == required:
            return True

    return False`,
      explanation: [
        "If s1 is longer than s2, a permutation cannot exist.",
        "Create two frequency arrays of size 26, one for s1 and one for the current window.",
        "Count the characters in s1.",
        "Move a fixed-size window across s2, adding each entering character.",
        "Once the window grows beyond k characters, remove the character leaving it.",
        "Compare the two frequency arrays after each complete window.",
        "Return True if they match; otherwise return False after checking all windows."
      ],
      timeComplexity: "O(n + m + 26n) = O(n + m)",
      spaceComplexity: "O(1)"
    },
    {
      id: "sw-08",
      title: "Minimum Window Substring",
      difficulty: "Hard",
      description:
        "Given two strings s and t, return the smallest substring of s that contains every character in t, including duplicate character requirements. If no valid substring exists, return an empty string.",
      examples: [
        {
          input: 's = "ADOBECODEBANC", t = "ABC"',
          output: '"BANC"',
          explanation: '"BANC" is the smallest substring containing A, B and C.'
        },
        {
          input: 's = "a", t = "a"',
          output: '"a"',
          explanation: "The entire string is the smallest valid window."
        }
      ],
      constraints: [
        "m = len(s), n = len(t)",
        "1 <= m, n <= 10^5",
        "s and t consist of uppercase and lowercase English letters."
      ],
      hints: [
        "Count how many times each character is required in t.",
        "Expand the window until it contains all required characters with the correct frequencies.",
        "Once the window is valid, shrink it from the left while recording the smallest valid window."
      ],
      solution: `from collections import Counter

def min_window(s, t):
    if not s or not t or len(t) > len(s):
        return ""

    required = Counter(t)
    window = {}

    have = 0
    need = len(required)

    left = 0
    best_length = float("inf")
    best_start = 0

    for right, char in enumerate(s):
        window[char] = window.get(char, 0) + 1

        if char in required and window[char] == required[char]:
            have += 1

        while have == need:
            current_length = right - left + 1

            if current_length < best_length:
                best_length = current_length
                best_start = left

            left_char = s[left]
            window[left_char] -= 1

            if left_char in required and window[left_char] < required[left_char]:
                have -= 1

            left += 1

    if best_length == float("inf"):
        return ""

    return s[best_start:best_start + best_length]`,
      explanation: [
        "Count the required frequency of every character in t using Counter.",
        "Maintain a dictionary for character frequencies in the current window.",
        "Use have to track how many distinct required characters currently meet their required frequencies. need stores the number of distinct required characters.",
        "Expand the window by moving right forward and update its character count.",
        "When a required character reaches its needed frequency, increase have.",
        "When have equals need, the current window contains all required characters.",
        "Record the window if it is smaller than the best one found so far.",
        "Shrink the window from the left. If removing a character makes a required frequency insufficient, decrease have.",
        "Return the smallest valid substring, or an empty string if none exists."
      ],
      timeComplexity: "O(m + n)",
      spaceComplexity: "O(m + n)"
    }
  ]
};
