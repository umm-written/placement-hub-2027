
export const hcfLcmLessons = [
  {
    id: "hcf-lcm-basics",
    title: "Understanding HCF and LCM",
    duration: "7 min",
    content:
      "HCF (Highest Common Factor) is the greatest number that divides two or more numbers exactly. LCM (Lowest Common Multiple) is the smallest positive number that is a multiple of all the given numbers.",
    formula:
      "HCF = Greatest common factor\nLCM = Smallest positive common multiple",
    example:
      "For 12 and 18, the common factors are 1, 2, 3 and 6. Therefore, HCF = 6. Their common multiples include 36, 72 and so on, so LCM = 36.",
    tip: "HCF is about factors; LCM is about multiples."
  },
  {
    id: "prime-factorisation-method",
    title: "Prime factorisation method",
    duration: "8 min",
    content:
      "Prime factorisation breaks each number into a product of prime numbers. To find the HCF, multiply the common prime factors using their smallest powers. To find the LCM, multiply every prime factor using its greatest power.",
    formula:
      "HCF = Product of common primes with minimum powers\nLCM = Product of all primes with maximum powers",
    example:
      "12 = 2² × 3 and 18 = 2 × 3². HCF = 2 × 3 = 6. LCM = 2² × 3² = 36.",
    tip: "For HCF choose minimum exponents; for LCM choose maximum exponents."
  },
  {
    id: "division-method",
    title: "Division method for HCF",
    duration: "8 min",
    content:
      "The division method, also called Euclid's algorithm, finds the HCF by repeatedly dividing the larger number by the smaller number. Replace the larger number with the smaller number and the smaller number with the remainder. Continue until the remainder becomes zero. The last non-zero divisor is the HCF.",
    formula:
      "HCF(a, b) = HCF(b, remainder)\nWhen remainder = 0, the divisor is the HCF.",
    example:
      "Find HCF of 48 and 18. 48 = 18×2+12; 18 = 12×1+6; 12 = 6×2+0. Therefore, HCF = 6.",
    tip: "This method is especially useful when the numbers are large."
  },
  {
    id: "hcf-lcm-relation",
    title: "Relationship between HCF and LCM",
    duration: "8 min",
    content:
      "For two positive integers, the product of the numbers equals the product of their HCF and LCM. This relationship can be used to find an unknown number when the other number, HCF and LCM are known.",
    formula:
      "For two positive integers a and b:\na × b = HCF(a,b) × LCM(a,b)",
    example:
      "The HCF of two numbers is 6 and their LCM is 72. If one number is 18, the other is (6×72)/18 = 24.",
    tip: "Use this product relationship for two numbers, not directly for three or more numbers."
  },
  {
    id: "co-prime-numbers",
    title: "Co-prime numbers",
    duration: "7 min",
    content:
      "Two numbers are co-prime if their HCF is 1. They do not need to be prime individually. If two numbers are co-prime, their LCM is simply their product.",
    formula:
      "If HCF(a,b) = 1, then LCM(a,b) = a × b",
    example:
      "8 and 15 are co-prime because their HCF is 1. Their LCM is 8×15 = 120.",
    tip: "Consecutive integers are always co-prime."
  },
  {
    id: "word-problems",
    title: "HCF and LCM in word problems",
    duration: "8 min",
    content:
      "HCF is commonly used when dividing objects into the largest possible equal groups or cutting materials into the longest equal pieces without waste. LCM is used when events repeat at different intervals and you need to find when they occur together again.",
    formula:
      "Largest equal size or group → HCF\nFirst common repetition or meeting time → LCM",
    example:
      "Two bells ring every 6 and 8 minutes. They ring together again after LCM(6,8) = 24 minutes.",
    tip: "Look for clues such as 'largest possible', 'equal pieces', 'together again' and 'first time'."
  },
  {
    id: "remainders-hcf",
    title: "HCF in remainder-based problems",
    duration: "8 min",
    content:
      "When the same remainder is left after dividing several numbers by a divisor, that divisor must divide the differences between those numbers. The greatest possible divisor is the HCF of the differences.",
    formula:
      "Greatest divisor leaving the same remainder\n= HCF of the differences between the numbers",
    example:
      "A number divides 38, 62 and 86 leaving the same remainder. The differences are 24 and 48. The greatest possible divisor is HCF(24,48) = 24.",
    tip: "Subtract the given numbers first. Do not calculate the HCF of the original numbers."
  },
  {
    id: "advanced-hcf-lcm",
    title: "Advanced HCF and LCM problems",
    duration: "9 min",
    content:
      "Advanced questions combine prime factorisation, divisibility, remainder conditions, fractions and repeated events. Identify whether the problem requires a greatest common divisor or a least common multiple, then apply the appropriate method.",
    formula:
      "HCF of fractions = HCF of numerators / LCM of denominators\nLCM of fractions = LCM of numerators / HCF of denominators",
    example:
      "HCF of 2/3 and 4/9 = HCF(2,4)/LCM(3,9) = 2/9.",
    tip: "For fraction questions, simplify the fractions first and keep the numerator and denominator rules separate."
  }
];

export const hcfLcmQuestions = [
  // FOUNDATION
  {
    id: "hl01",
    level: "Foundation",
    topic: "HCF",
    time: 45,
    question: "Find the HCF of 12 and 18.",
    options: ["3", "6", "9", "12"],
    answer: 1,
    explanation:
      "The common factors are 1, 2, 3 and 6. The greatest is 6."
  },
  {
    id: "hl02",
    level: "Foundation",
    topic: "LCM",
    time: 45,
    question: "Find the LCM of 4 and 6.",
    options: ["8", "10", "12", "24"],
    answer: 2,
    explanation:
      "Multiples of 4 include 4, 8, 12. Multiples of 6 include 6, 12. The smallest common multiple is 12."
  },
  {
    id: "hl03",
    level: "Foundation",
    topic: "HCF",
    time: 45,
    question: "Find the HCF of 24 and 36.",
    options: ["6", "8", "12", "18"],
    answer: 2,
    explanation:
      "24 = 2³×3 and 36 = 2²×3². HCF = 2²×3 = 12."
  },
  {
    id: "hl04",
    level: "Foundation",
    topic: "LCM",
    time: 50,
    question: "Find the LCM of 8 and 12.",
    options: ["16", "20", "24", "48"],
    answer: 2,
    explanation:
      "8 = 2³ and 12 = 2²×3. LCM = 2³×3 = 24."
  },
  {
    id: "hl05",
    level: "Foundation",
    topic: "Co-prime numbers",
    time: 50,
    question: "Which pair of numbers is co-prime?",
    options: ["8 and 12", "9 and 15", "8 and 15", "14 and 21"],
    answer: 2,
    explanation:
      "HCF(8,15) = 1, so 8 and 15 are co-prime."
  },
  {
    id: "hl06",
    level: "Foundation",
    topic: "HCF",
    time: 50,
    question: "Find the HCF of 45 and 60.",
    options: ["5", "10", "15", "20"],
    answer: 2,
    explanation:
      "45 = 3²×5 and 60 = 2²×3×5. The common prime factors are 3 and 5, so HCF = 15."
  },
  {
    id: "hl07",
    level: "Foundation",
    topic: "LCM",
    time: 55,
    question: "Find the LCM of 9 and 12.",
    options: ["18", "24", "36", "48"],
    answer: 2,
    explanation:
      "9 = 3² and 12 = 2²×3. LCM = 2²×3² = 36."
  },
  {
    id: "hl08",
    level: "Foundation",
    topic: "HCF and LCM",
    time: 55,
    question: "If the HCF of two numbers is 4 and their LCM is 48, what is their product?",
    options: ["96", "144", "192", "240"],
    answer: 2,
    explanation:
      "Product of two numbers = HCF×LCM = 4×48 = 192."
  },

  // TCS NQT
  {
    id: "hl09",
    level: "TCS NQT",
    topic: "HCF and LCM relation",
    time: 70,
    question: "The HCF of two numbers is 8 and their LCM is 96. If one number is 24, find the other.",
    options: ["24", "28", "32", "36"],
    answer: 2,
    explanation:
      "Product = 8×96 = 768. Other number = 768/24 = 32."
  },
  {
    id: "hl10",
    level: "TCS NQT",
    topic: "LCM",
    time: 75,
    question: "Find the smallest number exactly divisible by 12, 15 and 20.",
    options: ["30", "45", "60", "120"],
    answer: 2,
    explanation:
      "12 = 2²×3, 15 = 3×5 and 20 = 2²×5. LCM = 2²×3×5 = 60."
  },
  {
    id: "hl11",
    level: "TCS NQT",
    topic: "HCF word problem",
    time: 75,
    question: "What is the greatest length of a measuring rod that can exactly measure lengths of 84 cm and 126 cm?",
    options: ["21 cm", "28 cm", "42 cm", "63 cm"],
    answer: 2,
    explanation:
      "The greatest possible length must divide both measurements. HCF(84,126) = 42 cm."
  },
  {
    id: "hl12",
    level: "TCS NQT",
    topic: "LCM word problem",
    time: 80,
    question: "Three bells ring at intervals of 6, 8 and 12 minutes. If they ring together now, after how many minutes will they ring together again?",
    options: ["12 minutes", "18 minutes", "24 minutes", "48 minutes"],
    answer: 2,
    explanation:
      "They will ring together again after LCM(6,8,12) = 24 minutes."
  },
  {
    id: "hl13",
    level: "TCS NQT",
    topic: "HCF by division method",
    time: 80,
    question: "Find the HCF of 96 and 144.",
    options: ["24", "36", "48", "72"],
    answer: 2,
    explanation:
      "144 = 96×1+48 and 96 = 48×2. Therefore, HCF = 48."
  },
  {
    id: "hl14",
    level: "TCS NQT",
    topic: "HCF and LCM relation",
    time: 80,
    question: "The product of two numbers is 2160 and their HCF is 12. Find their LCM.",
    options: ["120", "150", "180", "240"],
    answer: 2,
    explanation:
      "LCM = Product/HCF = 2160/12 = 180."
  },
  {
    id: "hl15",
    level: "TCS NQT",
    topic: "HCF word problem",
    time: 85,
    question: "Find the greatest number of students among whom 48 pens and 60 pencils can be distributed equally, with no items left over.",
    options: ["6", "10", "12", "15"],
    answer: 2,
    explanation:
      "The greatest number of equal groups is HCF(48,60) = 12."
  },
  {
    id: "hl16",
    level: "TCS NQT",
    topic: "LCM",
    time: 85,
    question: "Find the smallest number which, when divided by 5, 6 and 8, leaves no remainder.",
    options: ["60", "90", "120", "240"],
    answer: 2,
    explanation:
      "The required number is LCM(5,6,8) = 120."
  },

  // ADVANCED
  {
    id: "hl17",
    level: "Advanced",
    topic: "Remainders and HCF",
    time: 100,
    question: "Find the greatest number that divides 43, 91 and 139 leaving the same remainder in each case.",
    options: ["24", "36", "48", "52"],
    answer: 2,
    explanation:
      "The differences are 91−43 = 48 and 139−91 = 48. Their HCF is 48, which is the greatest possible divisor."
  },
  {
    id: "hl18",
    level: "Advanced",
    topic: "HCF of fractions",
    time: 105,
    question: "Find the HCF of 2/3 and 4/9.",
    options: ["1/9", "2/9", "2/3", "4/9"],
    answer: 1,
    explanation:
      "HCF of fractions = HCF of numerators / LCM of denominators = HCF(2,4)/LCM(3,9) = 2/9."
  },
  {
    id: "hl19",
    level: "Advanced",
    topic: "LCM of fractions",
    time: 105,
    question: "Find the LCM of 2/3 and 4/9.",
    options: ["2/9", "4/9", "4/3", "8/9"],
    answer: 2,
    explanation:
      "LCM of fractions = LCM of numerators / HCF of denominators = LCM(2,4)/HCF(3,9) = 4/3."
  },
  {
    id: "hl20",
    level: "Advanced",
    topic: "HCF and LCM",
    time: 105,
    question: "The HCF and LCM of two numbers are 6 and 180 respectively. If one number is 30, find the other.",
    options: ["24", "30", "36", "42"],
    answer: 2,
    explanation:
      "Product = 6×180 = 1080. Other number = 1080/30 = 36."
  },
  {
    id: "hl21",
    level: "Advanced",
    topic: "LCM word problem",
    time: 110,
    question: "Three traffic lights change after every 40, 60 and 72 seconds. If they change together now, after how many seconds will they next change together?",
    options: ["180 seconds", "240 seconds", "360 seconds", "720 seconds"],
    answer: 2,
    explanation:
      "40 = 2³×5, 60 = 2²×3×5 and 72 = 2³×3². LCM = 2³×3²×5 = 360 seconds."
  },
  {
    id: "hl22",
    level: "Advanced",
    topic: "HCF word problem",
    time: 110,
    question: "A rectangular floor is 8.4 m long and 6 m wide. What is the greatest possible side length of identical square tiles that can cover it exactly?",
    options: ["0.6 m", "1.2 m", "1.4 m", "2.0 m"],
    answer: 1,
    explanation:
      "Convert to centimetres: 840 cm and 600 cm. HCF(840,600) = 120 cm = 1.2 m."
  },
  {
    id: "hl23",
    level: "Advanced",
    topic: "LCM and remainders",
    time: 115,
    question: "Find the smallest positive number that leaves a remainder of 5 when divided by 8, 12 and 15.",
    options: ["120", "125", "185", "245"],
    answer: 1,
    explanation:
      "The number minus 5 must be divisible by 8, 12 and 15. Their LCM is 120. The smallest positive number is 120+5 = 125."
  },
  {
    id: "hl24",
    level: "Advanced",
    topic: "HCF and LCM relation",
    time: 120,
    question: "Two numbers are in the ratio 3:4 and their HCF is 5. Find their LCM.",
    options: ["40", "50", "60", "80"],
    answer: 2,
    explanation:
      "Since 3 and 4 are co-prime, the numbers are 15 and 20. Their LCM is 60."
  }
];

export const hcfLcmModule = {
  title: "HCF & LCM",
  subject: "Quantitative Aptitude",
  description:
    "Master highest common factors, lowest common multiples, prime factorisation, division methods and application-based problems.",
  estimatedTime: "2–3 hours",
  lessons: hcfLcmLessons,
  questions: hcfLcmQuestions
};
