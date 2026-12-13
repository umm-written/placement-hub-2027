
export const stringsTopic = {
  id: "strings",
  title: "Strings",
  description:
    "Learn to process, analyse and manipulate sequences of characters. Build skills in string traversal, character frequency, hashing and sliding window techniques.",
  totalProblems: 8,
  problems: [
    {
      id: "string-01",
      title: "Reverse a String",
      difficulty: "Easy",
      description:
        "Given a string, return a new string with its characters in reverse order. Do not modify the original string.",
      examples: [
        {
          input: '"hello"',
          output: '"olleh"',
          explanation: "The characters appear in reverse order."
        },
        {
          input: '"Python"',
          output: '"nohtyP"',
          explanation: "The first character becomes the last, and vice versa."
        }
      ],
      constraints: [
        "1 <= len(s) <= 10^5",
        "The string may contain uppercase and lowercase English letters."
      ],
      hints: [
        "Think about accessing characters from the end of the string.",
        "Python provides a way to traverse a sequence backwards.",
        "Try using slicing with a step of -1."
      ],
      solution: `def reverse_string(s):
    return s[::-1]`,
      explanation: [
        "Python strings support slicing.",
        "The slicing syntax [start:stop:step] controls how a sequence is accessed.",
        "Using a step of -1 traverses the string backwards.",
        "The reversed string is returned without modifying the original."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    },
    {
      id: "string-02",
      title: "Check if a String Is a Palindrome",
      difficulty: "Easy",
      description:
        "Given a string, determine whether it reads the same forwards and backwards. The comparison must be case-sensitive and must include every character.",
      examples: [
        {
          input: '"madam"',
          output: "True",
          explanation: "The string remains the same when reversed."
        },
        {
          input: '"hello"',
          output: "False",
          explanation: "The reversed string is different from the original."
        }
      ],
      constraints: [
        "1 <= len(s) <= 10^5",
        "The string may contain letters, digits and special characters."
      ],
      hints: [
        "A palindrome looks identical when read from both directions.",
        "You can compare the original string with its reversed version.",
        "Use slicing to reverse the string and compare both values."
      ],
      solution: `def is_palindrome(s):
    return s == s[::-1]`,
      explanation: [
        "Create a reversed version of the input string.",
        "Compare the reversed string with the original.",
        "If both are equal, return True.",
        "Otherwise, return False."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    },
    {
      id: "string-03",
      title: "Count Vowels and Consonants",
      difficulty: "Easy",
      description:
        "Given a string, count the number of vowels and consonants. Count only English alphabetic characters and ignore digits, spaces and special characters. Treat uppercase and lowercase letters equally.",
      examples: [
        {
          input: '"Hello World"',
          output: "Vowels = 3, Consonants = 7",
          explanation: "The vowels are e, o and o. The remaining alphabetic characters are consonants."
        },
        {
          input: '"Python 3.12!"',
          output: "Vowels = 1, Consonants = 5",
          explanation: "Only alphabetic characters are counted."
        }
      ],
      constraints: [
        "1 <= len(s) <= 10^5",
        "The string may contain letters, digits, spaces and special characters."
      ],
      hints: [
        "You need to examine each character individually.",
        "Convert each character to lowercase before checking it.",
        "Use a set containing the five vowels and check whether each alphabetic character belongs to it."
      ],
      solution: `def count_vowels_consonants(s):
    vowels = set("aeiou")
    vowel_count = 0
    consonant_count = 0

    for char in s.lower():
        if char.isalpha():
            if char in vowels:
                vowel_count += 1
            else:
                consonant_count += 1

    return vowel_count, consonant_count`,
      explanation: [
        "Create a set containing the five vowels.",
        "Traverse the string after converting it to lowercase.",
        "Ignore characters that are not alphabetic.",
        "If a character belongs to the vowel set, increment vowel_count.",
        "Otherwise, increment consonant_count."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    },
    {
      id: "string-04",
      title: "Remove Duplicate Characters",
      difficulty: "Easy",
      description:
        "Given a string, remove repeated characters while preserving the order of their first occurrences. Return the resulting string.",
      examples: [
        {
          input: '"programming"',
          output: '"progamin"',
          explanation: "Repeated occurrences of r, g and m are removed."
        },
        {
          input: '"banana"',
          output: '"ban"',
          explanation: "Only the first occurrence of each character is retained."
        }
      ],
      constraints: [
        "1 <= len(s) <= 10^5",
        "The string may contain uppercase and lowercase English letters."
      ],
      hints: [
        "You need to remember which characters you have already encountered.",
        "A set can help you check whether a character has appeared before.",
        "Maintain a result list and append a character only when it is not already in the set."
      ],
      solution: `def remove_duplicates(s):
    seen = set()
    result = []

    for char in s:
        if char not in seen:
            seen.add(char)
            result.append(char)

    return "".join(result)`,
      explanation: [
        "Create an empty set to track encountered characters.",
        "Create a list to store the unique characters in order.",
        "Traverse the string one character at a time.",
        "If a character has not appeared before, add it to the set and result list.",
        "Join the result list to form the final string."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    },
    {
      id: "string-05",
      title: "Check if Two Strings Are Anagrams",
      difficulty: "Medium",
      description:
        "Given two strings containing lowercase English letters, determine whether one string can be rearranged to form the other. Both strings must contain exactly the same characters with the same frequencies.",
      examples: [
        {
          input: 's1 = "listen", s2 = "silent"',
          output: "True",
          explanation: "Both strings contain the same characters with identical frequencies."
        },
        {
          input: 's1 = "hello", s2 = "world"',
          output: "False",
          explanation: "The two strings do not contain the same characters."
        }
      ],
      constraints: [
        "0 <= len(s1), len(s2) <= 10^5",
        "Both strings contain only lowercase English letters."
      ],
      hints: [
        "Two anagrams must have the same length.",
        "Think about how many times each character appears in both strings.",
        "Use a dictionary or character-frequency counter to compare the character counts."
      ],
      solution: `def are_anagrams(s1, s2):
    if len(s1) != len(s2):
        return False

    frequency = {}

    for char in s1:
        frequency[char] = frequency.get(char, 0) + 1

    for char in s2:
        if char not in frequency:
            return False

        frequency[char] -= 1

        if frequency[char] < 0:
            return False

    return True`,
      explanation: [
        "If the lengths differ, the strings cannot be anagrams.",
        "Build a frequency dictionary using the first string.",
        "Traverse the second string and decrease the corresponding character count.",
        "If a character is missing or its count becomes negative, return False.",
        "If all characters match their frequencies, return True."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(k), where k is the number of distinct characters"
    },
    {
      id: "string-06",
      title: "First Non-Repeating Character",
      difficulty: "Medium",
      description:
        "Given a string, find the first character that appears exactly once. Return its index in the original string. If no such character exists, return -1.",
      examples: [
        {
          input: '"leetcode"',
          output: "0",
          explanation: "The character l appears only once and is at index 0."
        },
        {
          input: '"aabb"',
          output: "-1",
          explanation: "Every character appears more than once."
        }
      ],
      constraints: [
        "1 <= len(s) <= 10^5",
        "The string may contain uppercase and lowercase English letters."
      ],
      hints: [
        "You need to know how frequently each character appears.",
        "A dictionary can store the frequency of every character.",
        "First count all characters, then traverse the original string to find the first character with frequency 1."
      ],
      solution: `def first_unique_char(s):
    frequency = {}

    for char in s:
        frequency[char] = frequency.get(char, 0) + 1

    for i, char in enumerate(s):
        if frequency[char] == 1:
            return i

    return -1`,
      explanation: [
        "Create a dictionary to store character frequencies.",
        "Traverse the string and count every character.",
        "Traverse the original string again, this time checking each character's frequency.",
        "Return the index of the first character whose frequency is 1.",
        "If no such character exists, return -1."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(k), where k is the number of distinct characters"
    },
    {
      id: "string-07",
      title: "Reverse Words in a Sentence",
      difficulty: "Medium",
      description:
        "Given a sentence containing words separated by whitespace, reverse the order of the words. The output should contain exactly one space between consecutive words and no leading or trailing spaces.",
      examples: [
        {
          input: '"the sky is blue"',
          output: '"blue is sky the"',
          explanation: "The words appear in reverse order."
        },
        {
          input: '"  hello   world  "',
          output: '"world hello"',
          explanation: "Extra spaces are removed while reversing the words."
        }
      ],
      constraints: [
        "1 <= len(s) <= 10^5",
        "The sentence contains at least one non-whitespace character."
      ],
      hints: [
        "Think about separating the sentence into individual words.",
        "Python's split() method separates words and handles consecutive whitespace.",
        "Reverse the resulting list and join its elements using a single space."
      ],
      solution: `def reverse_words(s):
    words = s.split()
    words.reverse()

    return " ".join(words)`,
      explanation: [
        "Use split() to separate the sentence into words.",
        "split() automatically handles multiple spaces and leading or trailing whitespace.",
        "Reverse the list of words.",
        "Join the reversed words using a single space."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    },
    {
      id: "string-08",
      title: "Longest Substring Without Repeating Characters",
      difficulty: "Hard",
      description:
        "Given a string, find the length of the longest contiguous substring that contains no repeating characters.",
      examples: [
        {
          input: '"abcabcbb"',
          output: "3",
          explanation: 'The longest substring without repeating characters is "abc", with length 3.'
        },
        {
          input: '"pwwkew"',
          output: "3",
          explanation: 'The longest valid substrings include "wke" and "kew", both with length 3.'
        }
      ],
      constraints: [
        "0 <= len(s) <= 10^5",
        "The string may contain letters, digits, symbols and spaces."
      ],
      hints: [
        "A substring must contain consecutive characters.",
        "Consider maintaining a window with two boundaries and moving the right boundary as you traverse the string.",
        "Use a dictionary to remember the last position of each character. If a repeated character appears inside the current window, move the left boundary forward."
      ],
      solution: `def longest_unique_substring(s):
    last_seen = {}
    left = 0
    max_length = 0

    for right, char in enumerate(s):
        if char in last_seen and last_seen[char] >= left:
            left = last_seen[char] + 1

        last_seen[char] = right
        max_length = max(max_length, right - left + 1)

    return max_length`,
      explanation: [
        "Use two pointers, left and right, to represent the current window.",
        "Store the most recent index of every character in last_seen.",
        "When a repeated character appears inside the current window, move left just past its previous occurrence.",
        "Update the character's latest index.",
        "Calculate the current window length and update max_length.",
        "Return the largest window length found."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(k), where k is the number of distinct characters"
    }
  ]
};
