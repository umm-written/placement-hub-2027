
export const permutationCombinationLessons = [
  {
    id: "counting-principle",
    title: "Fundamental counting principle",
    duration: "7 min",
    content:
      "The fundamental counting principle states that if one task can be completed in m ways and another independent task in n ways, both tasks can be completed in m×n ways. For multiple successive choices, multiply the number of possibilities at each stage.",
    formula:
      "Total ways = m × n\nFor successive independent choices:\nTotal ways = n₁ × n₂ × ... × nₖ",
    example:
      "A person has 3 shirts and 4 trousers. The number of possible outfits is 3×4 = 12.",
    tip: "Use multiplication when a task involves successive choices."
  },
  {
    id: "factorials",
    title: "Factorials",
    duration: "7 min",
    content:
      "The factorial of a positive integer n is the product of all positive integers from 1 to n. Factorials are used extensively in arrangements and selections. By definition, 0! = 1.",
    formula:
      "n! = n × (n−1) × ... × 2 × 1\n0! = 1",
    example:
      "5! = 5×4×3×2×1 = 120.",
    tip: "Remember that n! = n×(n−1)!."
  },
  {
    id: "permutations-basics",
    title: "Permutations: arrangements",
    duration: "8 min",
    content:
      "A permutation is an arrangement of objects in which order matters. Arranging 3 people in a row is different from arranging the same 3 people in another order. The number of ways to arrange r objects selected from n distinct objects is given by nPr.",
    formula:
      "nPr = n! / (n−r)!",
    example:
      "The number of ways to arrange 2 people from 5 distinct people is 5P2 = 5×4 = 20.",
    tip: "If changing the order creates a different outcome, use permutation."
  },
  {
    id: "combinations-basics",
    title: "Combinations: selections",
    duration: "8 min",
    content:
      "A combination is a selection in which order does not matter. Selecting A and B is the same as selecting B and A. The number of ways to select r objects from n distinct objects is given by nCr.",
    formula:
      "nCr = n! / [r!(n−r)!]\nnCr = nC(n−r)",
    example:
      "The number of ways to select 2 people from 5 is 5C2 = 5!/(2!3!) = 10.",
    tip: "If only the selected group matters and order does not, use combination."
  },
  {
    id: "permutation-combination-relation",
    title: "Relationship between permutations and combinations",
    duration: "8 min",
    content:
      "Permutation counts arrangements, while combination counts selections. A selected group of r distinct objects can be arranged in r! different ways. Therefore, permutations can be calculated by first selecting the objects and then arranging them.",
    formula:
      "nPr = nCr × r!\nnPr = n!/(n−r)!\nnCr = nPr/r!",
    example:
      "Choose 3 people from 5 and arrange them. There are 5C3 = 10 selections, and each selection can be arranged in 3! = 6 ways. Total arrangements = 10×6 = 60.",
    tip: "Ask whether different orders count as different outcomes before choosing a formula."
  },
  {
    id: "circular-permutations",
    title: "Circular permutations",
    duration: "8 min",
    content:
      "In a circular arrangement, rotations are considered identical. Therefore, arranging n distinct people around a round table gives (n−1)! arrangements. If clockwise and anticlockwise arrangements are also considered identical, divide by 2 for n greater than 2.",
    formula:
      "Circular arrangements = (n−1)!\nIf reflections are identical: (n−1)!/2",
    example:
      "Five people sitting around a round table can be arranged in (5−1)! = 24 ways.",
    tip: "Fix one person in position to remove equivalent rotations."
  },
  {
    id: "repetition-and-identical-objects",
    title: "Repetition and identical objects",
    duration: "9 min",
    content:
      "When repetition is allowed, the number of choices at each position may remain the same. When arranging objects with identical items, divide the total factorial by the factorials of the repeated counts to avoid counting identical arrangements multiple times.",
    formula:
      "Arrangements with repetition allowed = nʳ\nArrangements of identical objects:\nn!/(p!q!r!...)",
    example:
      "The word LEVEL has 5 letters, with L repeated twice and E repeated twice. Distinct arrangements = 5!/(2!×2!) = 30.",
    tip: "For repeated identical objects, divide by the factorial of each repeated count."
  },
  {
    id: "advanced-counting",
    title: "Advanced counting applications",
    duration: "9 min",
    content:
      "Advanced problems involve restrictions, arrangements with conditions, selections with minimum or maximum requirements, and distribution of objects. Complementary counting is useful when directly counting the required cases is difficult.",
    formula:
      "Required cases = Total cases − Unwanted cases\nAt least one = Total cases − No such item",
    example:
      "A committee of 3 is selected from 5 men and 4 women. The number of committees with at least one woman is C(9,3)−C(5,3) = 84−10 = 74.",
    tip: "For 'at least one' questions, consider subtracting the cases with none."
  }
];

export const permutationCombinationQuestions = [
  // FOUNDATION
  {
    id: "pc01",
    level: "Foundation",
    topic: "Fundamental counting principle",
    time: 45,
    question: "A person has 3 shirts and 4 trousers. How many different shirt-trouser combinations are possible?",
    options: ["7", "9", "12", "16"],
    answer: 2,
    explanation:
      "Each of the 3 shirts can be paired with any of the 4 trousers. Total combinations = 3×4 = 12."
  },
  {
    id: "pc02",
    level: "Foundation",
    topic: "Factorials",
    time: 45,
    question: "Evaluate 4!.",
    options: ["12", "16", "20", "24"],
    answer: 3,
    explanation:
      "4! = 4×3×2×1 = 24."
  },
  {
    id: "pc03",
    level: "Foundation",
    topic: "Permutations",
    time: 50,
    question: "In how many ways can 2 people be selected and arranged from 5 distinct people?",
    options: ["10", "15", "20", "25"],
    answer: 2,
    explanation:
      "Order matters, so use 5P2 = 5×4 = 20."
  },
  {
    id: "pc04",
    level: "Foundation",
    topic: "Combinations",
    time: 50,
    question: "In how many ways can 2 students be selected from 5 students?",
    options: ["5", "10", "15", "20"],
    answer: 1,
    explanation:
      "Order does not matter. 5C2 = 5!/(2!3!) = 10."
  },
  {
    id: "pc05",
    level: "Foundation",
    topic: "Permutations",
    time: 50,
    question: "How many different arrangements are possible using all 3 distinct letters A, B and C?",
    options: ["3", "6", "9", "12"],
    answer: 1,
    explanation:
      "The number of arrangements is 3! = 3×2×1 = 6."
  },
  {
    id: "pc06",
    level: "Foundation",
    topic: "Combinations",
    time: 55,
    question: "How many ways can a team of 2 be selected from 6 players?",
    options: ["12", "15", "20", "30"],
    answer: 1,
    explanation:
      "A team is a selection, so order does not matter. 6C2 = 6×5/2 = 15."
  },
  {
    id: "pc07",
    level: "Foundation",
    topic: "Permutations",
    time: 55,
    question: "How many 3-digit numbers can be formed using 1, 2 and 3 without repeating any digit?",
    options: ["3", "6", "9", "27"],
    answer: 1,
    explanation:
      "All three digits must be arranged. Number of arrangements = 3! = 6."
  },
  {
    id: "pc08",
    level: "Foundation",
    topic: "Permutations",
    time: 55,
    question: "Five candidates are contesting for captain and vice-captain. In how many ways can the two positions be filled?",
    options: ["10", "15", "20", "25"],
    answer: 2,
    explanation:
      "The positions are different, so order matters. 5P2 = 5×4 = 20."
  },

  // TCS NQT
  {
    id: "pc09",
    level: "TCS NQT",
    topic: "Permutations",
    time: 70,
    question: "Find the number of arrangements of 3 objects selected from 7 distinct objects.",
    options: ["105", "180", "210", "343"],
    answer: 2,
    explanation:
      "7P3 = 7×6×5 = 210."
  },
  {
    id: "pc10",
    level: "TCS NQT",
    topic: "Combinations",
    time: 75,
    question: "In how many ways can 3 people be selected from a group of 8 people?",
    options: ["24", "48", "56", "64"],
    answer: 2,
    explanation:
      "8C3 = 8!/(3!5!) = (8×7×6)/(3×2×1) = 56."
  },
  {
    id: "pc11",
    level: "TCS NQT",
    topic: "Identical objects",
    time: 75,
    question: "How many distinct arrangements can be made using all the letters of the word LEVEL?",
    options: ["20", "30", "60", "120"],
    answer: 1,
    explanation:
      "There are 5 letters, with L and E each repeated twice. Arrangements = 5!/(2!×2!) = 30."
  },
  {
    id: "pc12",
    level: "TCS NQT",
    topic: "Circular permutations",
    time: 80,
    question: "In how many ways can 6 people sit around a circular table, considering rotations identical?",
    options: ["24", "60", "120", "720"],
    answer: 2,
    explanation:
      "Circular arrangements = (6−1)! = 5! = 120."
  },
  {
    id: "pc13",
    level: "TCS NQT",
    topic: "Combinations",
    time: 80,
    question: "A committee of 3 people is to be selected from 8 people. How many committees are possible?",
    options: ["24", "48", "56", "336"],
    answer: 2,
    explanation:
      "Order does not matter. 8C3 = 56."
  },
  {
    id: "pc14",
    level: "TCS NQT",
    topic: "Permutations with restrictions",
    time: 85,
    question: "How many 3-digit numbers can be formed using the digits 0, 1, 2, 3 and 4 without repetition?",
    options: ["36", "48", "60", "64"],
    answer: 1,
    explanation:
      "The first digit cannot be zero, giving 4 choices. The second has 4 remaining choices and the third has 3. Total = 4×4×3 = 48."
  },
  {
    id: "pc15",
    level: "TCS NQT",
    topic: "Combinations",
    time: 85,
    question: "A group has 5 boys and 4 girls. In how many ways can a team of 2 boys and 1 girl be selected?",
    options: ["20", "30", "40", "60"],
    answer: 2,
    explanation:
      "Select 2 boys in 5C2 = 10 ways and 1 girl in 4C1 = 4 ways. Total = 10×4 = 40."
  },
  {
    id: "pc16",
    level: "TCS NQT",
    topic: "Identical objects",
    time: 85,
    question: "How many distinct arrangements can be made using all the letters of BALLOON?",
    options: ["630", "1260", "2520", "5040"],
    answer: 1,
    explanation:
      "There are 7 letters, with L and O each repeated twice. Arrangements = 7!/(2!×2!) = 1260."
  },

  // ADVANCED
  {
    id: "pc17",
    level: "Advanced",
    topic: "Combinations with restrictions",
    time: 100,
    question: "A committee of 3 is selected from 5 men and 4 women. How many committees contain at least one woman?",
    options: ["50", "64", "74", "84"],
    answer: 2,
    explanation:
      "Total committees = 9C3 = 84. Committees with no women = 5C3 = 10. Required = 84−10 = 74."
  },
  {
    id: "pc18",
    level: "Advanced",
    topic: "Permutations with restrictions",
    time: 105,
    question: "In how many ways can 5 distinct people be arranged in a row if two particular people must always sit together?",
    options: ["24", "48", "60", "120"],
    answer: 1,
    explanation:
      "Treat the two people as one block. There are 4 units to arrange in 4! ways, and the pair can switch places in 2 ways. Total = 4!×2 = 48."
  },
  {
    id: "pc19",
    level: "Advanced",
    topic: "Combinations with restrictions",
    time: 105,
    question: "A committee of 4 is selected from 6 men and 5 women. How many committees contain at least 2 women?",
    options: ["180", "200", "215", "225"],
    answer: 2,
    explanation:
      "Cases: 2 women and 2 men = 5C2×6C2 = 150; 3 women and 1 man = 5C3×6C1 = 60; 4 women = 5C4 = 5. Total = 215."
  },
  {
    id: "pc20",
    level: "Advanced",
    topic: "Identical objects",
    time: 110,
    question: "How many distinct arrangements can be made using all the letters of MISSISSIPPI?",
    options: ["34650", "69300", "83160", "166320"],
    answer: 0,
    explanation:
      "There are 11 letters: I appears 4 times, S appears 4 times, P appears 2 times and M appears once. Arrangements = 11!/(4!×4!×2!) = 34650."
  },
  {
    id: "pc21",
    level: "Advanced",
    topic: "Circular permutations",
    time: 110,
    question: "In how many circular arrangements can 7 distinct people sit if two particular people must sit together? Rotations are considered identical.",
    options: ["120", "240", "360", "720"],
    answer: 1,
    explanation:
      "Treat the pair as one block, giving 6 units around a circle. Circular arrangements = (6−1)! = 120. The pair can switch places in 2 ways. Total = 240."
  },
  {
    id: "pc22",
    level: "Advanced",
    topic: "Permutations with restrictions",
    time: 115,
    question: "How many 5-digit numbers divisible by 5 can be formed using the digits 0, 1, 2, 3, 4 and 5 without repetition?",
    options: ["120", "180", "216", "240"],
    answer: 2,
    explanation:
      "The last digit must be 0 or 5. If it is 0, the first digit has 5 choices and the middle three positions have 4P3 = 24 arrangements: 120. If it is 5, the first digit has 4 choices (1,2,3,4), and the middle positions have 4P3 = 24 arrangements: 96. Total = 120+96 = 216."
  },
  {
    id: "pc23",
    level: "Advanced",
    topic: "Combinations with restrictions",
    time: 115,
    question: "In how many ways can 4 people be selected from 10 people if two particular people cannot both be selected?",
    options: ["154", "168", "182", "196"],
    answer: 2,
    explanation:
      "Total selections = 10C4 = 210. Selections containing both particular people = 8C2 = 28. Required = 210−28 = 182."
  },
  {
    id: "pc24",
    level: "Advanced",
    topic: "Distribution and counting",
    time: 120,
    question: "In how many ways can 5 distinct books be distributed among 3 distinct students so that every student receives at least one book?",
    options: ["120", "150", "180", "243"],
    answer: 1,
    explanation:
      "Use inclusion-exclusion. Total distributions = 3⁵. Subtract distributions where at least one student gets nothing: 3×2⁵. Add back distributions where two students get nothing: 3×1⁵. Required = 243−96+3 = 150."
  }
];

export const permutationCombinationModule = {
  title: "Permutation & Combination",
  subject: "Quantitative Aptitude",
  description:
    "Master counting principles, factorials, arrangements, selections, circular permutations and restricted counting problems.",
  estimatedTime: "2–3 hours",
  lessons: permutationCombinationLessons,
  questions: permutationCombinationQuestions
};
