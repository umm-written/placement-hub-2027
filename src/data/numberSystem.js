
export const numberSystemLessons = [
  {
    id: "number-types",
    title: "Types of numbers",
    duration: "7 min",
    content:
      "Numbers can be classified into natural numbers, whole numbers, integers, rational numbers, irrational numbers and real numbers. Natural numbers begin with 1, whole numbers include 0, and integers include negative numbers. Rational numbers can be expressed as a fraction of two integers, while irrational numbers cannot.",
    formula:
      "Natural: 1, 2, 3, ...\nWhole: 0, 1, 2, 3, ...\nIntegers: ..., -2, -1, 0, 1, 2, ...\nRational: p/q, where q ≠ 0",
    example:
      "−5 is an integer and rational number. 0 is a whole number, integer and rational number. √2 is irrational.",
    tip: "Every integer is rational, but not every rational number is an integer."
  },
  {
    id: "even-odd-prime",
    title: "Even, odd and prime numbers",
    duration: "7 min",
    content:
      "An even number is divisible by 2, while an odd number is not. A prime number has exactly two distinct positive factors: 1 and itself. A composite number has more than two positive factors. The number 1 is neither prime nor composite.",
    formula:
      "Even number: divisible by 2\nOdd number: not divisible by 2\nPrime number: exactly 2 positive factors",
    example:
      "13 is prime because its only positive factors are 1 and 13. 15 is composite because it has factors 1, 3, 5 and 15.",
    tip: "2 is the only even prime number."
  },
  {
    id: "divisibility-rules",
    title: "Divisibility rules",
    duration: "8 min",
    content:
      "Divisibility rules help determine whether one number divides another without performing long division. A number is divisible by 3 or 9 when its digit sum is divisible by 3 or 9. A number is divisible by 4 when its last two digits form a number divisible by 4. For 8, check the last three digits.",
    formula:
      "Divisible by 2: last digit is even\nBy 3: sum of digits divisible by 3\nBy 4: last 2 digits divisible by 4\nBy 5: last digit is 0 or 5\nBy 8: last 3 digits divisible by 8\nBy 9: sum of digits divisible by 9\nBy 10: last digit is 0",
    example:
      "The number 4,572 is divisible by 3 because 4+5+7+2 = 18, which is divisible by 3.",
    tip: "Memorise the rules for 3, 4, 8, 9 and 11. They are especially useful in aptitude tests."
  },
  {
    id: "factors-multiples",
    title: "Factors and multiples",
    duration: "8 min",
    content:
      "A factor divides a number exactly, leaving no remainder. A multiple is obtained by multiplying a number by an integer. Every number has a finite number of positive factors but infinitely many positive multiples.",
    formula:
      "If a = b × k, then b is a factor of a and a is a multiple of b.\nNumber of factors of n = (a+1)(b+1)(c+1) ...\nwhen n = p^a × q^b × r^c",
    example:
      "The positive factors of 12 are 1, 2, 3, 4, 6 and 12. Therefore, 12 has 6 positive factors.",
    tip: "For the number of factors, first write the prime factorisation and then add 1 to each exponent before multiplying."
  },
  {
    id: "remainders",
    title: "Remainders and modular arithmetic",
    duration: "8 min",
    content:
      "When a number is divided by another number, the remainder is always non-negative and smaller than the divisor. Remainder questions often become easier when you look for repeating patterns or reduce large numbers before calculating.",
    formula:
      "Dividend = Divisor × Quotient + Remainder\n0 ≤ Remainder < Divisor",
    example:
      "When 17 is divided by 5, the quotient is 3 and the remainder is 2 because 17 = 5×3+2.",
    tip: "For powers, look for repeating remainder cycles instead of calculating the entire power."
  },
  {
    id: "unit-digit-cycles",
    title: "Unit digits and cyclicity",
    duration: "8 min",
    content:
      "The unit digit of powers often follows a repeating cycle. For example, powers of 2 have unit digits 2, 4, 8 and 6, and then the pattern repeats. The position in the cycle can be found using the exponent modulo the cycle length.",
    formula:
      "Unit digit of a^n = last digit of the repeating power cycle\nFor a cycle of length k, use n mod k.\nIf the remainder is 0, use the last term of the cycle.",
    example:
      "Powers of 3 have unit digits 3, 9, 7, 1. Since 3^4 ends in 1, 3^8 also ends in 1.",
    tip: "Memorise the four-term cycles for 2, 3, 7 and 8."
  },
  {
    id: "prime-factorisation",
    title: "Prime factorisation",
    duration: "8 min",
    content:
      "Prime factorisation expresses a composite number as a product of prime numbers. It is useful for finding the number of factors, identifying perfect squares and simplifying large-number calculations. Every integer greater than 1 has a unique prime factorisation, apart from the order of its factors.",
    formula:
      "Prime factorisation: n = p^a × q^b × r^c\nNumber of factors = (a+1)(b+1)(c+1)",
    example:
      "360 = 2^3 × 3^2 × 5. Its number of positive factors is (3+1)(2+1)(1+1) = 24.",
    tip: "Use a factor tree or repeated division by prime numbers to obtain the prime factorisation."
  },
  {
    id: "advanced-number-problems",
    title: "Advanced number system problems",
    duration: "9 min",
    content:
      "Advanced problems combine divisibility, remainders, prime factorisation, powers and number properties. Break the problem into smaller steps: identify the relevant rule, simplify the number and then calculate the required value.",
    formula:
      "For a perfect square, every prime exponent must be even.\nFor a perfect cube, every prime exponent must be a multiple of 3.\nSum of first n natural numbers = n(n+1)/2",
    example:
      "180 = 2^2 × 3^2 × 5. Multiplying by 5 gives 900 = 2^2 × 3^2 × 5^2, which is a perfect square.",
    tip: "Prime factorisation is often the quickest route for perfect-square, perfect-cube and factor-count questions."
  }
];

export const numberSystemQuestions = [
  // FOUNDATION
  {
    id: "ns01",
    level: "Foundation",
    topic: "Prime numbers",
    time: 45,
    question: "Which of the following is the only even prime number?",
    options: ["0", "2", "4", "6"],
    answer: 1,
    explanation:
      "2 has exactly two positive factors, 1 and 2. Every other even number greater than 2 has at least three factors."
  },
  {
    id: "ns02",
    level: "Foundation",
    topic: "Divisibility",
    time: 45,
    question: "Which number is divisible by 9?",
    options: ["12", "15", "18", "20"],
    answer: 2,
    explanation:
      "18 is divisible by 9. Its digit sum is also 9, which confirms divisibility."
  },
  {
    id: "ns03",
    level: "Foundation",
    topic: "Remainders",
    time: 45,
    question: "What is the remainder when 17 is divided by 5?",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation:
      "17 = 5×3+2. Therefore, the remainder is 2."
  },
  {
    id: "ns04",
    level: "Foundation",
    topic: "Divisibility",
    time: 50,
    question: "What is the smallest three-digit number divisible by 8?",
    options: ["100", "104", "108", "112"],
    answer: 1,
    explanation:
      "The first multiple of 8 that is at least 100 is 8×13 = 104."
  },
  {
    id: "ns05",
    level: "Foundation",
    topic: "Factors",
    time: 50,
    question: "How many positive factors does 12 have?",
    options: ["4", "5", "6", "8"],
    answer: 2,
    explanation:
      "The factors are 1, 2, 3, 4, 6 and 12. There are 6 positive factors."
  },
  {
    id: "ns06",
    level: "Foundation",
    topic: "Prime factorisation",
    time: 50,
    question: "What is the prime factorisation of 30?",
    options: ["2 × 3 × 5", "2 × 15", "3 × 10", "5 × 6"],
    answer: 0,
    explanation:
      "30 = 2×3×5, and all three factors are prime numbers."
  },
  {
    id: "ns07",
    level: "Foundation",
    topic: "Unit digit",
    time: 55,
    question: "What is the unit digit of 7^4?",
    options: ["1", "3", "7", "9"],
    answer: 0,
    explanation:
      "7^4 = 2401. Its unit digit is 1. The unit-digit cycle of powers of 7 is 7, 9, 3, 1."
  },
  {
    id: "ns08",
    level: "Foundation",
    topic: "Factors",
    time: 55,
    question: "How many positive factors does 18 have?",
    options: ["4", "5", "6", "8"],
    answer: 2,
    explanation:
      "18 = 2^1 × 3^2. Number of factors = (1+1)(2+1) = 6."
  },

  // TCS NQT
  {
    id: "ns09",
    level: "TCS NQT",
    topic: "Divisibility by 11",
    time: 70,
    question: "Which of the following numbers is divisible by 11?",
    options: ["504", "506", "508", "512"],
    answer: 1,
    explanation:
      "For 506, the difference between the sums of alternate digits is (5+6)−0 = 11, which is divisible by 11."
  },
  {
    id: "ns10",
    level: "TCS NQT",
    topic: "Trailing zeroes",
    time: 75,
    question: "How many trailing zeroes are there in 25!?",
    options: ["5", "6", "7", "8"],
    answer: 1,
    explanation:
      "Trailing zeroes = floor(25/5) + floor(25/25) = 5+1 = 6."
  },
  {
    id: "ns11",
    level: "TCS NQT",
    topic: "Remainders",
    time: 75,
    question: "What is the remainder when 2^5 is divided by 7?",
    options: ["1", "2", "3", "4"],
    answer: 3,
    explanation:
      "2^5 = 32. Dividing 32 by 7 gives a remainder of 4."
  },
  {
    id: "ns12",
    level: "TCS NQT",
    topic: "Divisibility",
    time: 75,
    question: "What is the greatest four-digit number divisible by 12?",
    options: ["9984", "9990", "9996", "9998"],
    answer: 2,
    explanation:
      "9996 is divisible by both 3 and 4, so it is divisible by 12. It is the greatest four-digit multiple of 12."
  },
  {
    id: "ns13",
    level: "TCS NQT",
    topic: "Divisibility",
    time: 75,
    question: "What is the smallest number that must be added to 562 to make it divisible by 9?",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation:
      "The next multiple of 9 after 562 is 567. Therefore, 567−562 = 5."
  },
  {
    id: "ns14",
    level: "TCS NQT",
    topic: "Divisibility by 8",
    time: 80,
    question: "Which of the following numbers is divisible by 8?",
    options: ["314", "312", "318", "322"],
    answer: 1,
    explanation:
      "312 ÷ 8 = 39 exactly. Therefore, 312 is divisible by 8."
  },
  {
    id: "ns15",
    level: "TCS NQT",
    topic: "Multiples",
    time: 80,
    question: "How many positive multiples of 7 are there between 1 and 100?",
    options: ["12", "13", "14", "15"],
    answer: 2,
    explanation:
      "The multiples are 7, 14, ..., 98. Their count is floor(100/7) = 14."
  },
  {
    id: "ns16",
    level: "TCS NQT",
    topic: "Number properties",
    time: 80,
    question: "The product of two consecutive integers is always:",
    options: ["Odd", "Even", "Prime", "A multiple of 3"],
    answer: 1,
    explanation:
      "Among any two consecutive integers, one must be even. Their product is therefore always even."
  },

  // ADVANCED
  {
    id: "ns17",
    level: "Advanced",
    topic: "Remainders and powers",
    time: 100,
    question: "What is the remainder when 3^100 is divided by 10?",
    options: ["1", "3", "7", "9"],
    answer: 0,
    explanation:
      "The unit-digit cycle of powers of 3 is 3, 9, 7, 1. Since 100 is divisible by 4, the last digit is 1."
  },
  {
    id: "ns18",
    level: "Advanced",
    topic: "Least common multiple",
    time: 100,
    question: "What is the smallest positive number divisible by 8, 12 and 15?",
    options: ["60", "90", "120", "180"],
    answer: 2,
    explanation:
      "LCM(8, 12, 15) = 2^3 × 3 × 5 = 120."
  },
  {
    id: "ns19",
    level: "Advanced",
    topic: "Perfect squares",
    time: 105,
    question: "What is the smallest positive integer by which 180 must be multiplied to make it a perfect square?",
    options: ["2", "3", "5", "10"],
    answer: 2,
    explanation:
      "180 = 2^2 × 3^2 × 5. Multiplying by 5 gives 900 = 30^2."
  },
  {
    id: "ns20",
    level: "Advanced",
    topic: "Number series",
    time: 100,
    question: "What is the sum of the first 50 natural numbers?",
    options: ["1225", "1250", "1275", "1300"],
    answer: 2,
    explanation:
      "Sum = n(n+1)/2 = 50×51/2 = 1275."
  },
  {
    id: "ns21",
    level: "Advanced",
    topic: "Powers",
    time: 100,
    question: "How many digits are there in 2^10?",
    options: ["3", "4", "5", "6"],
    answer: 1,
    explanation:
      "2^10 = 1024, which has 4 digits."
  },
  {
    id: "ns22",
    level: "Advanced",
    topic: "Divisibility",
    time: 110,
    question: "What is the smallest digit x that makes the number 47x2 divisible by 3?",
    options: ["0", "1", "2", "3"],
    answer: 2,
    explanation:
      "The digit sum is 4+7+x+2 = 13+x. For divisibility by 3, x must leave remainder 2 when added to 13. The smallest possible digit is 2.",
  },
  {
    id: "ns23",
    level: "Advanced",
    topic: "Remainders",
    time: 110,
    question: "What is the remainder when 12345 is divided by 9?",
    options: ["3", "4", "6", "8"],
    answer: 2,
    explanation:
      "The digit sum is 1+2+3+4+5 = 15. Since 15 leaves remainder 6 when divided by 9, so does 12345."
  },
  {
    id: "ns24",
    level: "Advanced",
    topic: "Number of factors",
    time: 115,
    question: "How many positive factors does 360 have?",
    options: ["18", "20", "24", "30"],
    answer: 2,
    explanation:
      "360 = 2^3 × 3^2 × 5. Number of factors = (3+1)(2+1)(1+1) = 4×3×2 = 24."
  }
];

export const numberSystemModule = {
  title: "Number System",
  subject: "Quantitative Aptitude",
  description:
    "Master number types, divisibility, factors, remainders, unit digits, prime factorisation and advanced number properties.",
  estimatedTime: "2–3 hours",
  lessons: numberSystemLessons,
  questions: numberSystemQuestions
};
