
export const recursionBacktrackingTopic = {
  id: "recursion-backtracking",
  title: "Recursion & Backtracking",
  description:
    "Learn to break problems into smaller subproblems using recursion and explore possible solutions systematically using backtracking.",
  totalProblems: 8,
  problems: [
    {
      id: "rb-01",
      title: "Calculate Factorial Using Recursion",
      difficulty: "Easy",
      description:
        "Given a non-negative integer n, calculate and return its factorial using recursion. The factorial of n is the product of all positive integers from 1 to n. By definition, 0! = 1.",
      examples: [
        {
          input: "n = 5",
          output: "120",
          explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120."
        },
        {
          input: "n = 0",
          output: "1",
          explanation: "The factorial of zero is defined as 1."
        }
      ],
      constraints: [
        "0 <= n <= 12",
        "You must use recursion."
      ],
      hints: [
        "Factorial can be expressed in terms of a smaller factorial.",
        "The factorial of n is n multiplied by the factorial of n - 1.",
        "You need a base case to stop the recursive calls. What should happen when n is 0?"
      ],
      solution: `def factorial(n):
    if n == 0 or n == 1:
        return 1

    return n * factorial(n - 1)`,
      explanation: [
        "Define a function that accepts an integer n.",
        "Use 0 and 1 as base cases, returning 1.",
        "For other values, multiply n by the factorial of n - 1.",
        "Each recursive call reduces the problem until it reaches the base case.",
        "The returned values are multiplied while the recursive calls unwind."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n) recursion stack"
    },
    {
      id: "rb-02",
      title: "Calculate Power of a Number",
      difficulty: "Easy",
      description:
        "Given a number x and a non-negative integer n, calculate x raised to the power n using recursion. Do not use Python's built-in power operator or function.",
      examples: [
        {
          input: "x = 2, n = 5",
          output: "32",
          explanation: "2^5 = 2 × 2 × 2 × 2 × 2 = 32."
        },
        {
          input: "x = 3, n = 0",
          output: "1",
          explanation: "Any non-zero number raised to the power zero is 1."
        }
      ],
      constraints: [
        "0 <= n <= 30",
        "-100 <= x <= 100",
        "x and n are integers."
      ],
      hints: [
        "A power can be calculated by multiplying the base by a smaller power.",
        "The base case occurs when the exponent becomes zero.",
        "For a simple recursive solution, reduce the exponent by one on every call."
      ],
      solution: `def power(x, n):
    if n == 0:
        return 1

    return x * power(x, n - 1)`,
      explanation: [
        "Define a recursive function that accepts the base x and exponent n.",
        "If n is zero, return 1.",
        "Otherwise, multiply x by the result of power(x, n - 1).",
        "Each call reduces the exponent by one.",
        "The multiplication results are combined as the recursive calls return."
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n) recursion stack"
    },
    {
      id: "rb-03",
      title: "Generate All Subsequences",
      difficulty: "Easy",
      description:
        "Given a string s, generate and return all its subsequences while preserving the original character order. A subsequence can be formed by deleting zero or more characters without changing the order of the remaining characters. Include the empty subsequence.",
      examples: [
        {
          input: 's = "abc"',
          output: '["", "c", "b", "bc", "a", "ac", "ab", "abc"]',
          explanation: "Each character can either be included or excluded. The order of the returned subsequences does not matter."
        },
        {
          input: 's = "ab"',
          output: '["", "b", "a", "ab"]',
          explanation: "The four subsequences are the empty string, b, a and ab."
        }
      ],
      constraints: [
        "0 <= len(s) <= 15",
        "s contains lowercase English letters.",
        "Each character in s is distinct."
      ],
      hints: [
        "At every character, you have two choices: include it or exclude it.",
        "Use recursion to explore both choices.",
        "When you have processed every character, add the current subsequence to the result."
      ],
      solution: `def generate_subsequences(s):
    result = []

    def backtrack(index, current):
        if index == len(s):
            result.append(current)
            return

        # Exclude the current character
        backtrack(index + 1, current)

        # Include the current character
        backtrack(index + 1, current + s[index])

    backtrack(0, "")
    return result`,
      explanation: [
        "Create an empty result list.",
        "Define a recursive helper that tracks the current index and the subsequence being constructed.",
        "When the index reaches the end of the string, add the current subsequence to the result.",
        "First make a recursive call that excludes the current character.",
        "Then make another recursive call that includes the current character.",
        "Start the recursion at index zero with an empty subsequence.",
        "Every character creates two choices, producing all possible subsequences."
      ],
      timeComplexity: "O(n * 2^n)",
      spaceComplexity: "O(n * 2^n) including output"
    },
    {
      id: "rb-04",
      title: "Generate All Subsets",
      difficulty: "Medium",
      description:
        "Given an array of distinct integers, return all possible subsets, also known as the power set. The result must include the empty subset and the original array. The order of the subsets does not matter.",
      examples: [
        {
          input: "[1, 2, 3]",
          output: "[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]",
          explanation: "Every element can either be selected or excluded, giving 2^3 subsets."
        },
        {
          input: "[0]",
          output: "[[], [0]]",
          explanation: "There are two possible subsets: the empty subset and the subset containing zero."
        }
      ],
      constraints: [
        "0 <= len(nums) <= 10",
        "-10 <= nums[i] <= 10",
        "All elements are distinct."
      ],
      hints: [
        "Each element has two choices: include it in the subset or leave it out.",
        "Maintain a current subset while exploring the choices.",
        "When all elements have been considered, save a copy of the current subset."
      ],
      solution: `def subsets(nums):
    result = []
    current = []

    def backtrack(index):
        if index == len(nums):
            result.append(current.copy())
            return

        # Exclude the current element
        backtrack(index + 1)

        # Include the current element
        current.append(nums[index])
        backtrack(index + 1)

        # Undo the choice
        current.pop()

    backtrack(0)
    return result`,
      explanation: [
        "Create a result list and an empty current subset.",
        "Define a recursive helper that processes the array from left to right.",
        "When all elements have been processed, append a copy of the current subset.",
        "First explore the branch where the current element is excluded.",
        "Then include the current element and explore the second branch.",
        "Remove the element using pop() to undo the choice before returning.",
        "This include-exclude process generates every possible subset."
      ],
      timeComplexity: "O(n * 2^n)",
      spaceComplexity: "O(n * 2^n) including output"
    },
    {
      id: "rb-05",
      title: "Generate All Permutations",
      difficulty: "Medium",
      description:
        "Given an array of distinct integers, generate and return all possible permutations of its elements. Each permutation must contain every original element exactly once.",
      examples: [
        {
          input: "[1, 2, 3]",
          output: "[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]",
          explanation: "There are 3! = 6 possible arrangements."
        },
        {
          input: "[0, 1]",
          output: "[[0, 1], [1, 0]]",
          explanation: "The two elements can be arranged in two different ways."
        }
      ],
      constraints: [
        "1 <= len(nums) <= 6",
        "-10 <= nums[i] <= 10",
        "All elements are distinct."
      ],
      hints: [
        "At every position, choose one element that has not already been used.",
        "Maintain a list of selected elements and a way to track which elements are available.",
        "Once the current permutation contains every element, add a copy to the result."
      ],
      solution: `def permute(nums):
    result = []
    current = []
    used = [False] * len(nums)

    def backtrack():
        if len(current) == len(nums):
            result.append(current.copy())
            return

        for i in range(len(nums)):
            if used[i]:
                continue

            used[i] = True
            current.append(nums[i])

            backtrack()

            # Undo the choice
            current.pop()
            used[i] = False

    backtrack()
    return result`,
      explanation: [
        "Create a result list, a current permutation and a used array.",
        "The used array tracks which elements have already been selected.",
        "When the current permutation contains all elements, save a copy of it.",
        "Otherwise, iterate through the available elements.",
        "Choose an unused element, mark it as used and append it to the current permutation.",
        "Explore the next position recursively.",
        "After returning, remove the selected element and mark it unused.",
        "This backtracking process explores every possible ordering."
      ],
      timeComplexity: "O(n * n!)",
      spaceComplexity: "O(n) auxiliary, excluding output"
    },
    {
      id: "rb-06",
      title: "Combination Sum",
      difficulty: "Medium",
      description:
        "Given an array of distinct positive integers candidates and a target integer, return all unique combinations of candidates whose sum equals target. You may choose the same candidate multiple times. The order of the combinations does not matter.",
      examples: [
        {
          input: "candidates = [2, 3, 6, 7], target = 7",
          output: "[[2, 2, 3], [7]]",
          explanation: "Both combinations add up to 7. A candidate may be selected more than once."
        },
        {
          input: "candidates = [2, 3, 5], target = 8",
          output: "[[2, 2, 2, 2], [2, 3, 3], [3, 5]]",
          explanation: "These are all unique combinations that sum to 8."
        }
      ],
      constraints: [
        "1 <= len(candidates) <= 30",
        "2 <= candidates[i] <= 40",
        "All candidate values are distinct.",
        "1 <= target <= 40"
      ],
      hints: [
        "At each step, choose a candidate and reduce the remaining target.",
        "Because a candidate can be reused, the next recursive call can begin at the same index.",
        "Move to the next index when exploring another candidate to avoid generating the same combination in a different order."
      ],
      solution: `def combination_sum(candidates, target):
    result = []
    current = []

    def backtrack(start, remaining):
        if remaining == 0:
            result.append(current.copy())
            return

        for i in range(start, len(candidates)):
            value = candidates[i]

            if value > remaining:
                continue

            current.append(value)

            # Reuse is allowed, so continue from index i
            backtrack(i, remaining - value)

            # Undo the choice
            current.pop()

    backtrack(0, target)
    return result`,
      explanation: [
        "Create a result list and a current combination.",
        "Define a recursive helper that tracks the starting index and remaining target.",
        "If the remaining target becomes zero, save a copy of the current combination.",
        "Iterate through candidates starting from the given index.",
        "Choose a candidate and subtract its value from the remaining target.",
        "Call the helper again using the same index because candidates may be reused.",
        "Remove the selected candidate after the recursive call to backtrack.",
        "Starting each recursive loop at the current index prevents duplicate combinations in different orders."
      ],
      timeComplexity: "Exponential in the worst case",
      spaceComplexity: "O(target / min(candidates)) recursion depth, excluding output"
    },
    {
      id: "rb-07",
      title: "Word Search",
      difficulty: "Medium",
      description:
        "Given an m x n grid of characters and a word, determine whether the word exists in the grid. The word can be constructed from sequentially adjacent cells horizontally or vertically. The same cell cannot be used more than once in a single word path.",
      examples: [
        {
          input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',
          output: "True",
          explanation: "The word can be formed by following adjacent cells in the grid without reusing any cell."
        },
        {
          input: 'board = [["A","B"],["C","D"]], word = "ABCD"',
          output: "False",
          explanation: "There is no valid path that forms ABCD using only horizontal and vertical moves."
        }
      ],
      constraints: [
        "1 <= m, n <= 6",
        "1 <= len(word) <= 15",
        "board and word contain uppercase and lowercase English letters."
      ],
      hints: [
        "You can begin searching from every cell that matches the first character.",
        "Use recursion to explore the four possible directions from the current cell.",
        "Mark a cell as visited during the current path and restore it when backtracking."
      ],
      solution: `def exist(board, word):
    rows = len(board)
    cols = len(board[0])

    def backtrack(row, col, index):
        if index == len(word):
            return True

        if (row < 0 or row >= rows or
            col < 0 or col >= cols or
            board[row][col] != word[index]):
            return False

        # Temporarily mark the cell as visited
        original = board[row][col]
        board[row][col] = "#"

        found = (
            backtrack(row + 1, col, index + 1) or
            backtrack(row - 1, col, index + 1) or
            backtrack(row, col + 1, index + 1) or
            backtrack(row, col - 1, index + 1)
        )

        # Restore the original character
        board[row][col] = original

        return found

    for row in range(rows):
        for col in range(cols):
            if board[row][col] == word[0]:
                if backtrack(row, col, 0):
                    return True

    return False`,
      explanation: [
        "Determine the number of rows and columns in the board.",
        "Try starting the search from every cell matching the first character.",
        "The recursive helper checks whether the current cell matches the required character.",
        "If the complete word has been matched, return True.",
        "Temporarily replace the current cell with a marker so it cannot be reused.",
        "Explore the four neighbouring cells recursively.",
        "Restore the original character before returning so other paths can use that cell.",
        "Return True if any starting position produces a valid path; otherwise return False."
      ],
      timeComplexity: "O(m * n * 4^L) upper bound, where L is word length",
      spaceComplexity: "O(L) recursion stack"
    },
    {
      id: "rb-08",
      title: "N-Queens Problem",
      difficulty: "Hard",
      description:
        "Given an integer n, place n queens on an n x n chessboard so that no two queens attack each other. Return all distinct valid board configurations. Each board is represented as a list of strings, where Q represents a queen and . represents an empty square.",
      examples: [
        {
          input: "n = 4",
          output: '[[".Q..","...Q","Q...","..Q."], ["..Q.","Q...","...Q",".Q.."]]',
          explanation: "There are exactly two valid ways to place four queens on a 4 x 4 board without any queens attacking each other."
        },
        {
          input: "n = 1",
          output: '[["Q"]]',
          explanation: "A single queen can be placed safely on the only available square."
        }
      ],
      constraints: [
        "1 <= n <= 9",
        "Each row must contain exactly one queen.",
        "No two queens may share a column or diagonal."
      ],
      hints: [
        "Place exactly one queen in each row.",
        "Before placing a queen, check whether its column and both diagonals are already occupied.",
        "If a placement leads to a dead end, remove the queen and try another column."
      ],
      solution: `def solve_n_queens(n):
    result = []
    board = [["."] * n for _ in range(n)]

    columns = set()
    diagonals = set()
    anti_diagonals = set()

    def backtrack(row):
        if row == n:
            result.append(["".join(line) for line in board])
            return

        for col in range(n):
            diagonal = row - col
            anti_diagonal = row + col

            if (col in columns or
                diagonal in diagonals or
                anti_diagonal in anti_diagonals):
                continue

            # Place the queen
            board[row][col] = "Q"
            columns.add(col)
            diagonals.add(diagonal)
            anti_diagonals.add(anti_diagonal)

            backtrack(row + 1)

            # Remove the queen and undo the placement
            board[row][col] = "."
            columns.remove(col)
            diagonals.remove(diagonal)
            anti_diagonals.remove(anti_diagonal)

    backtrack(0)
    return result`,
      explanation: [
        "Create an empty chessboard and sets to track occupied columns and diagonals.",
        "Place queens one row at a time, ensuring each row contains exactly one queen.",
        "For a cell at row and column, row - col identifies one diagonal and row + col identifies the other.",
        "Skip a cell if its column or either diagonal is already occupied.",
        "Otherwise, place a queen and record the occupied column and diagonals.",
        "Recursively attempt to place a queen in the next row.",
        "When all rows contain queens, save a copy of the completed board.",
        "After exploring a placement, remove the queen and clear its occupied positions from the sets.",
        "This backtracking process explores every valid board configuration."
      ],
      timeComplexity: "O(n!) upper bound",
      spaceComplexity: "O(n^2) including the board, excluding output"
    }
  ]
};
