
export const basicAlgebraLessons = [
  {
    id: "algebra-fundamentals",
    title: "Algebra fundamentals",
    duration: "7 min",
    content:
      "Algebra uses letters and symbols to represent unknown numbers. A variable is a symbol such as x or y. A constant is a fixed value, while a coefficient is the number multiplied by a variable. An algebraic expression combines variables, constants and operations.",
    formula:
      "In 5x + 7:\nx = variable\n5 = coefficient\n7 = constant",
    example:
      "In the expression 3a + 2b − 5, the coefficients are 3 and 2, the variables are a and b, and the constant is −5.",
    tip: "A term is separated from another term by addition or subtraction."
  },
  {
    id: "algebraic-operations",
    title: "Operations on algebraic expressions",
    duration: "8 min",
    content:
      "Only like terms can be directly added or subtracted. Like terms have the same variables raised to the same powers. When multiplying terms, multiply their coefficients and combine powers of the same variable. When dividing, divide coefficients and subtract powers.",
    formula:
      "3x + 5x = 8x\n3x × 2x = 6x²\n12x³ ÷ 3x = 4x²",
    example:
      "Simplify 4x + 3y + 2x − y. Combine like terms: (4x + 2x) + (3y − y) = 6x + 2y.",
    tip: "Do not combine unlike terms such as 3x and 4x²."
  },
  {
    id: "linear-equations",
    title: "Linear equations in one variable",
    duration: "8 min",
    content:
      "A linear equation has the highest power of its variable equal to one. Solve it by simplifying both sides and isolating the variable. Whatever operation is performed on one side must also be performed on the other.",
    formula:
      "ax + b = c\nx = (c − b) / a, where a ≠ 0",
    example:
      "Solve 3x + 5 = 20. Subtract 5 from both sides: 3x = 15. Divide by 3: x = 5.",
    tip: "Move terms carefully. A term changes its sign when moved across the equals sign."
  },
  {
    id: "algebraic-identities",
    title: "Important algebraic identities",
    duration: "9 min",
    content:
      "Algebraic identities are formulas that remain true for all permitted values of their variables. They help expand expressions, simplify calculations and solve questions quickly.",
    formula:
      "(a + b)² = a² + 2ab + b²\n(a − b)² = a² − 2ab + b²\na² − b² = (a − b)(a + b)\n(a + b)(a − b) = a² − b²",
    example:
      "Evaluate 103² using (a+b)². Here a = 100 and b = 3. Therefore, 103² = 10000 + 600 + 9 = 10609.",
    tip: "Memorise the identities and practise recognising when each one applies."
  },
  {
    id: "factorisation",
    title: "Factorisation of expressions",
    duration: "8 min",
    content:
      "Factorisation expresses an algebraic expression as a product of simpler expressions. Common methods include taking out the highest common factor, grouping terms and using standard identities.",
    formula:
      "ab + ac = a(b + c)\na² − b² = (a − b)(a + b)\nx² + (p+q)x + pq = (x+p)(x+q)",
    example:
      "Factorise x² + 7x + 12. Find two numbers whose sum is 7 and product is 12. They are 3 and 4. Therefore, x² + 7x + 12 = (x+3)(x+4).",
    tip: "For a quadratic expression, look for two numbers whose product is the constant term and whose sum is the coefficient of x."
  },
  {
    id: "quadratic-equations",
    title: "Quadratic equations",
    duration: "9 min",
    content:
      "A quadratic equation is an equation in which the highest power of the variable is two. It can be solved by factorisation, completing the square or the quadratic formula.",
    formula:
      "ax² + bx + c = 0\nx = [-b ± √(b² − 4ac)] / 2a\nDiscriminant D = b² − 4ac",
    example:
      "Solve x² − 5x + 6 = 0. Factorise: (x−2)(x−3) = 0. Therefore, x = 2 or x = 3.",
    tip: "The discriminant tells you the nature of the roots: positive gives two distinct real roots, zero gives equal real roots, and negative gives no real roots."
  },
  {
    id: "indices-and-exponents",
    title: "Indices and exponents",
    duration: "8 min",
    content:
      "An exponent tells how many times a base is multiplied by itself. The laws of exponents simplify expressions involving powers. These laws apply when the expressions are defined.",
    formula:
      "aᵐ × aⁿ = aᵐ⁺ⁿ\naᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0)\n(aᵐ)ⁿ = aᵐⁿ\na⁰ = 1 (a ≠ 0)\na⁻ⁿ = 1/aⁿ (a ≠ 0)",
    example:
      "Simplify 2³ × 2⁴. Since the bases are the same, add the exponents: 2⁷ = 128.",
    tip: "When multiplying like bases, add powers. When dividing like bases, subtract powers."
  },
  {
    id: "advanced-algebra",
    title: "Algebraic applications and word problems",
    duration: "9 min",
    content:
      "Many aptitude problems can be translated into algebraic equations. Assign variables to unknown quantities, convert the given relationships into equations, solve them and check whether the result satisfies the original conditions.",
    formula:
      "Consecutive integers: x, x+1, x+2\nConsecutive even integers: x, x+2, x+4\nConsecutive odd integers: x, x+2, x+4",
    example:
      "The sum of three consecutive integers is 72. Let them be x, x+1 and x+2. Then 3x+3 = 72, so x = 23. The integers are 23, 24 and 25.",
    tip: "Define the variable clearly before forming an equation. This prevents errors in word problems."
  }
];

export const basicAlgebraQuestions = [
  // FOUNDATION
  {
    id: "ba01",
    level: "Foundation",
    topic: "Algebra fundamentals",
    time: 45,
    question: "In the expression 7x + 9, what is the coefficient of x?",
    options: ["7", "9", "x", "16"],
    answer: 0,
    explanation:
      "The coefficient is the number multiplied by the variable. Therefore, the coefficient of x is 7."
  },
  {
    id: "ba02",
    level: "Foundation",
    topic: "Like terms",
    time: 45,
    question: "Simplify: 5x + 3x − 2x.",
    options: ["4x", "6x", "10x", "x"],
    answer: 0,
    explanation:
      "Combine the coefficients: 5 + 3 − 2 = 6. The simplified expression is 6x."
  },
  {
    id: "ba03",
    level: "Foundation",
    topic: "Algebraic operations",
    time: 50,
    question: "What is the value of 3x + 4 when x = 5?",
    options: ["15", "17", "19", "20"],
    answer: 1,
    explanation:
      "Substitute x = 5: 3(5) + 4 = 15 + 4 = 19."
  },
  {
    id: "ba04",
    level: "Foundation",
    topic: "Linear equations",
    time: 50,
    question: "Solve: x + 8 = 15.",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation:
      "Subtract 8 from both sides: x = 15 − 8 = 7."
  },
  {
    id: "ba05",
    level: "Foundation",
    topic: "Linear equations",
    time: 50,
    question: "Solve: 4x = 28.",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation:
      "Divide both sides by 4: x = 28/4 = 7."
  },
  {
    id: "ba06",
    level: "Foundation",
    topic: "Algebraic identities",
    time: 55,
    question: "Which is the correct expansion of (a + b)²?",
    options: [
      "a² + b²",
      "a² + 2ab + b²",
      "a² − 2ab + b²",
      "a² − b²"
    ],
    answer: 1,
    explanation:
      "The identity is (a+b)² = a² + 2ab + b²."
  },
  {
    id: "ba07",
    level: "Foundation",
    topic: "Factorisation",
    time: 55,
    question: "Factorise: 6x + 12.",
    options: ["6(x + 2)", "3(2x + 12)", "6(x + 12)", "2(3x + 12)"],
    answer: 0,
    explanation:
      "The highest common factor is 6. Taking it outside gives 6(x + 2)."
  },
  {
    id: "ba08",
    level: "Foundation",
    topic: "Indices",
    time: 55,
    question: "Evaluate: 2³ × 2².",
    options: ["16", "24", "32", "64"],
    answer: 2,
    explanation:
      "For the same base, add exponents: 2³ × 2² = 2⁵ = 32."
  },

  // TCS NQT
  {
    id: "ba09",
    level: "TCS NQT",
    topic: "Linear equations",
    time: 70,
    question: "Solve: 3x + 7 = 25.",
    options: ["4", "5", "6", "7"],
    answer: 2,
    explanation:
      "3x = 25 − 7 = 18. Therefore, x = 18/3 = 6."
  },
  {
    id: "ba10",
    level: "TCS NQT",
    topic: "Algebraic identities",
    time: 75,
    question: "Evaluate 98² using an algebraic identity.",
    options: ["9404", "9504", "9604", "9704"],
    answer: 2,
    explanation:
      "98² = (100−2)² = 10000 − 400 + 4 = 9604."
  },
  {
    id: "ba11",
    level: "TCS NQT",
    topic: "Factorisation",
    time: 75,
    question: "Factorise: x² + 9x + 20.",
    options: [
      "(x + 2)(x + 10)",
      "(x + 4)(x + 5)",
      "(x − 4)(x − 5)",
      "(x + 1)(x + 20)"
    ],
    answer: 1,
    explanation:
      "The numbers 4 and 5 have a sum of 9 and product of 20. Therefore, the factorisation is (x+4)(x+5)."
  },
  {
    id: "ba12",
    level: "TCS NQT",
    topic: "Quadratic equations",
    time: 80,
    question: "Find the roots of x² − 7x + 12 = 0.",
    options: [
      "2 and 6",
      "3 and 4",
      "1 and 12",
      "−3 and −4"
    ],
    answer: 1,
    explanation:
      "Factorise: (x−3)(x−4) = 0. Hence, the roots are 3 and 4."
  },
  {
    id: "ba13",
    level: "TCS NQT",
    topic: "Linear equations",
    time: 80,
    question: "If 5x − 3 = 2x + 12, find x.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation:
      "Bring like terms together: 5x − 2x = 12 + 3. Thus, 3x = 15 and x = 5."
  },
  {
    id: "ba14",
    level: "TCS NQT",
    topic: "Indices",
    time: 80,
    question: "Simplify: (3²)³ ÷ 3⁴.",
    options: ["3", "6", "9", "27"],
    answer: 2,
    explanation:
      "(3²)³ = 3⁶. Dividing by 3⁴ gives 3² = 9."
  },
  {
    id: "ba15",
    level: "TCS NQT",
    topic: "Algebraic applications",
    time: 85,
    question: "The sum of two numbers is 40 and their difference is 8. Find the larger number.",
    options: ["20", "22", "24", "26"],
    answer: 2,
    explanation:
      "Let the numbers be x and y. x+y=40 and x−y=8. Adding the equations gives 2x=48, so the larger number is 24."
  },
  {
    id: "ba16",
    level: "TCS NQT",
    topic: "Algebraic applications",
    time: 85,
    question: "The sum of three consecutive integers is 51. Find the middle integer.",
    options: ["15", "16", "17", "18"],
    answer: 2,
    explanation:
      "Let the integers be x−1, x and x+1. Their sum is 3x = 51, so the middle integer is 17."
  },

  // ADVANCED
  {
    id: "ba17",
    level: "Advanced",
    topic: "Quadratic equations",
    time: 100,
    question: "Find the discriminant of 2x² − 5x + 3 = 0.",
    options: ["1", "5", "7", "25"],
    answer: 0,
    explanation:
      "Here a=2, b=−5 and c=3. D = b²−4ac = 25−24 = 1."
  },
  {
    id: "ba18",
    level: "Advanced",
    topic: "Quadratic equations",
    time: 105,
    question: "If the roots of x² − 8x + 15 = 0 are α and β, find α² + β².",
    options: ["30", "32", "34", "36"],
    answer: 2,
    explanation:
      "α+β=8 and αβ=15. Therefore, α²+β² = (α+β)²−2αβ = 64−30 = 34."
  },
  {
    id: "ba19",
    level: "Advanced",
    topic: "Algebraic identities",
    time: 105,
    question: "If x + 1/x = 5, find x² + 1/x².",
    options: ["21", "23", "25", "27"],
    answer: 1,
    explanation:
      "Squaring gives x² + 2 + 1/x² = 25. Therefore, x² + 1/x² = 23."
  },
  {
    id: "ba20",
    level: "Advanced",
    topic: "Algebraic equations",
    time: 105,
    question: "If 2x + 3y = 13 and x + y = 5, find x.",
    options: ["2", "3", "4", "5"],
    answer: 1,
    explanation:
      "From x+y=5, 2x+2y=10. Subtract this from 2x+3y=13 to get y=3. Thus x=2."
  },
  {
    id: "ba21",
    level: "Advanced",
    topic: "Algebraic applications",
    time: 110,
    question: "A number is increased by 20% and the result is 72. What was the original number?",
    options: ["55", "58", "60", "62"],
    answer: 2,
    explanation:
      "Let the original number be x. Then 1.2x=72, so x=60."
  },
  {
    id: "ba22",
    level: "Advanced",
    topic: "Factorisation",
    time: 110,
    question: "If x² − 4x + 4 = 0, what is the value of x?",
    options: ["−2", "2", "4", "−4"],
    answer: 1,
    explanation:
      "The expression is (x−2)²=0. Therefore, x=2."
  },
  {
    id: "ba23",
    level: "Advanced",
    topic: "Algebraic applications",
    time: 115,
    question: "The numerator of a fraction is 3 less than its denominator. If the fraction is 2/3, find the denominator.",
    options: ["6", "9", "12", "15"],
    answer: 1,
    explanation:
      "Let the denominator be d. The numerator is d−3. Then (d−3)/d = 2/3. So 3d−9=2d, giving d=9."
  },
  {
    id: "ba24",
    level: "Advanced",
    topic: "Algebraic identities",
    time: 120,
    question: "If a + b = 10 and ab = 21, find a³ + b³.",
    options: ["340", "360", "370", "390"],
    answer: 2,
    explanation:
      "Use a³+b³ = (a+b)³−3ab(a+b). Therefore, 10³−3×21×10 = 1000−630 = 370."
  }
];

export const basicAlgebraModule = {
  title: "Basic Algebra",
  subject: "Quantitative Aptitude",
  description:
    "Build algebra skills through expressions, equations, identities, factorisation, exponents and aptitude-based applications.",
  estimatedTime: "2–3 hours",
  lessons: basicAlgebraLessons,
  questions: basicAlgebraQuestions
};
