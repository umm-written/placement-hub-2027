export const percentageLessons = [
  {
    id: "meaning",
    title: "Percentage fundamentals",
    duration: "6 min",
    content: "A percentage expresses a quantity per hundred. In aptitude questions, first identify the whole (the base) before calculating a percentage. The same numerical change can represent different percentages when the base changes.",
    formula: "x% of N = (x / 100) × N",
    example: "A class has 48 students, of whom 18 are absent. The absent percentage is (18 / 48) × 100 = 37.5%. The denominator is the total class strength, not the number present.",
    tip: "Convert percentages to useful fractions when possible: 12.5% = 1/8, 16⅔% = 1/6, 20% = 1/5, 25% = 1/4, 33⅓% = 1/3.",
  },
  {
    id: "comparison",
    title: "Percentage-fraction conversion & comparison",
    duration: "6 min",
    content: "To compare two quantities, express the difference relative to the quantity named as the reference. If A is x% more than B, then B is not x% less than A; the reverse percentage uses A as its base.",
    formula: "If A is x% more than B, then B is (100x / (100 + x))% less than A.",
    example: "A is 25% more than B. Let B = 100, so A = 125. B is 25/125 × 100 = 20% less than A.",
    tip: "Watch the wording: 'more than', 'less than', 'of', and 'what percent of' can use different reference values.",
  },
  {
    id: "increase-decrease",
    title: "Percentage increase and decrease",
    duration: "7 min",
    content: "Percentage change is always measured against the original value. For a sequence of changes, calculate each change on the updated value rather than repeatedly using the first value.",
    formula: "Percentage change = (Change / Original value) × 100",
    example: "A value rises from 240 to 300. The increase is 60, so the percentage increase is 60/240 × 100 = 25%.",
    tip: "For quick calculations, use multipliers: a 15% increase means ×1.15; a 15% decrease means ×0.85.",
  },
  {
    id: "successive-change",
    title: "Successive percentage changes",
    duration: "7 min",
    content: "When a quantity changes more than once, each percentage applies to the value after the previous change. Equal percentage increases and decreases do not cancel each other.",
    formula: "Net change for a% then b% = a + b + (ab / 100), using negative signs for decreases.",
    example: "A price increases by 20% and then falls by 10%. Net multiplier = 1.20 × 0.90 = 1.08, so the final price is 8% above the original.",
    tip: "For two equal changes of x%—one increase and one decrease—the net result is always a decrease of x²/100 percent.",
  },
  {
    id: "reverse-percentage",
    title: "Reverse percentages",
    duration: "7 min",
    content: "When the final value is known after a percentage change, reverse the multiplier. Do not subtract the stated percentage from the final value, because the percentage was calculated on the original value.",
    formula: "Original = Final / (1 + r) after an r% increase; Original = Final / (1 - r) after an r% decrease.",
    example: "After a 20% discount, a product sells for ₹960. This is 80% of its marked price, so marked price = 960/0.8 = ₹1,200.",
    tip: "Translate the final amount into a multiplier first—e.g. 72% remaining means divide by 0.72.",
  },
  {
    id: "applications",
    title: "Marks, population, profit and discount",
    duration: "8 min",
    content: "Many word problems hide a percentage calculation inside a real situation. Identify the original total, the changed amount, and whether the question asks for a new value, the original value, or the percentage itself.",
    formula: "Selling price = Cost price × (1 + profit%); Discounted price = Marked price × (1 - discount%).",
    example: "A coat is marked 40% below its suggested retail price and is then sold for half its marked price. If the retail price is ₹1,000, the marked price is ₹600 and the selling price is ₹300—70% below retail.",
    tip: "For successive discounts, multiply the remaining-price multipliers. A 20% discount followed by 10% is not a 30% discount.",
  },
  {
    id: "dimensions",
    title: "Percentage change in dimensions",
    duration: "8 min",
    content: "Area and volume depend on more than one dimension. If length and breadth each change, their effects multiply. When all dimensions change by the same percentage, use the appropriate power of the scale factor.",
    formula: "New area = Old area × length multiplier × breadth multiplier. New volume = Old volume × length × breadth × height multipliers.",
    example: "A rectangle's length rises by 20% while its breadth falls by 10%. Area multiplier = 1.20 × 0.90 = 1.08, so area increases by 8%.",
    tip: "Do not add dimension percentages when calculating area or volume. Multiply the dimension multipliers.",
  },
  {
    id: "weighted-percentage",
    title: "Weighted percentages and combined groups",
    duration: "8 min",
    content: "When groups have different sizes or concentrations, a simple average of percentages is usually wrong. Combine the actual quantities first, or use a weighted average with group sizes as weights.",
    formula: "Combined percentage = (sum of each group’s quantity × its percentage) / total quantity.",
    example: "Mix 10 L of a 90% solution with 20 L of a 75% solution. Pure substance = 9 + 15 = 24 L in 30 L, giving 80% concentration.",
    tip: "If group sizes are unknown but the combined percentage is given, form an equation or use alligation to find the ratio.",
  },
];

export const percentageQuestions = [
  {
    id: "p01", level: "Foundation", topic: "Core calculation", time: 45,
    question: "A student answers 42 questions correctly out of 60. What percentage did the student answer correctly?",
    options: ["65%", "68%", "70%", "72%"], answer: 2,
    explanation: "Correct percentage = (42/60) × 100 = 70%. The total number of questions is the reference whole."
  },
  {
    id: "p02", level: "Foundation", topic: "Core calculation", time: 45,
    question: "If 35% of a number is 252, what is the number?",
    options: ["680", "700", "720", "750"], answer: 2,
    explanation: "Let the number be N. 0.35N = 252, so N = 252/0.35 = 720."
  },
  {
    id: "p03", level: "Foundation", topic: "Core calculation", time: 45,
    question: "A value increases from 480 to 552. Find the percentage increase.",
    options: ["12%", "15%", "18%", "20%"], answer: 1,
    explanation: "Increase = 552 − 480 = 72. Percentage increase = (72/480) × 100 = 15%."
  },
  {
    id: "p04", level: "Foundation", topic: "Reverse percentage", time: 50,
    question: "After a 20% reduction, a number becomes 640. What was the original number?",
    options: ["768", "780", "800", "820"], answer: 2,
    explanation: "640 is 80% of the original. Original = 640/0.8 = 800."
  },
  {
    id: "p05", level: "Foundation", topic: "Comparison", time: 50,
    question: "A is 25% greater than B. By what percentage is B less than A?",
    options: ["15%", "20%", "25%", "30%"], answer: 1,
    explanation: "Let B = 100, so A = 125. Difference as a percentage of A = 25/125 × 100 = 20%."
  },
  {
    id: "p06", level: "Foundation", topic: "Successive changes", time: 55,
    question: "A quantity is increased by 10% and then decreased by 10%. What is the net effect?",
    options: ["No change", "1% increase", "1% decrease", "2% decrease"], answer: 2,
    explanation: "Take 100. After the increase it is 110; after the decrease it is 99. Net change = 1% decrease."
  },
  {
    id: "p07", level: "TCS NQT", topic: "Discount", time: 75,
    question: "A jacket marked at ₹2,500 is offered at successive discounts of 20% and 10%. What is its final selling price?",
    options: ["₹1,750", "₹1,800", "₹1,825", "₹1,875"], answer: 1,
    explanation: "After 20% off: 2500 × 0.8 = ₹2,000. After another 10% off: 2000 × 0.9 = ₹1,800. The equivalent discount is 28%, not 30%."
  },
  {
    id: "p08", level: "TCS NQT", topic: "Reverse percentage", time: 75,
    question: "A shopkeeper gives a 20% discount on the marked price and still makes a 20% profit on cost. If the cost price is ₹800, find the marked price.",
    options: ["₹1,100", "₹1,150", "₹1,200", "₹1,250"], answer: 2,
    explanation: "Selling price = 800 × 1.2 = ₹960. This is 80% of marked price, so marked price = 960/0.8 = ₹1,200."
  },
  {
    id: "p09", level: "TCS NQT", topic: "Marks", time: 75,
    question: "In an examination, 30% of candidates fail. If 560 candidates pass, how many candidates appeared?",
    options: ["720", "760", "800", "840"], answer: 2,
    explanation: "If 30% fail, 70% pass. Thus 70% of total = 560, so total = 560/0.7 = 800."
  },
  {
    id: "p10", level: "TCS NQT", topic: "Comparison", time: 75,
    question: "A's salary is 20% more than B's. B's salary is what percentage less than A's?",
    options: ["15⅔%", "16⅔%", "18%", "20%"], answer: 1,
    explanation: "Let B = 100, so A = 120. Difference relative to A = 20/120 × 100 = 16⅔%."
  },
  {
    id: "p11", level: "TCS NQT", topic: "Dimensions", time: 90,
    question: "The length of a rectangle is increased by 20% and its breadth is decreased by 10%. What is the percentage change in its area?",
    options: ["8% increase", "8% decrease", "10% increase", "10% decrease"], answer: 0,
    explanation: "Area multiplier = 1.20 × 0.90 = 1.08. Therefore the area increases by 8%."
  },
  {
    id: "p12", level: "TCS NQT", topic: "Dimensions", time: 90,
    question: "A cuboid has its length and breadth each reduced by 10%, while its height remains unchanged. By what percentage does its volume decrease?",
    options: ["18%", "19%", "20%", "21%"], answer: 1,
    explanation: "New volume multiplier = 0.9 × 0.9 × 1 = 0.81. The volume becomes 81% of the original, a 19% decrease."
  },
  {
    id: "p13", level: "TCS NQT", topic: "Weighted percentage", time: 90,
    question: "A 90% acid solution is mixed with a 75% acid solution to obtain 30 litres of a 78% solution. How many litres of the 90% solution are required?",
    options: ["4 L", "5 L", "6 L", "8 L"], answer: 2,
    explanation: "Let x litres be the 90% solution. 0.9x + 0.75(30 − x) = 0.78 × 30. This gives 0.15x = 0.9, so x = 6 L."
  },
  {
    id: "p14", level: "TCS NQT", topic: "Average", time: 90,
    question: "A student's average score in 4 tests is 78. What score is needed in the fifth test to make the average 80?",
    options: ["84", "86", "88", "90"], answer: 2,
    explanation: "Current total = 4 × 78 = 312. Required total = 5 × 80 = 400. Fifth score = 400 − 312 = 88."
  },
  {
    id: "p15", level: "TCS NQT", topic: "Set-based percentage", time: 90,
    question: "In a group, 75% passed English, 55% passed Mathematics, and 20% failed both. What percentage passed both subjects?",
    options: ["40%", "45%", "50%", "55%"], answer: 2,
    explanation: "At least one subject passed = 100 − 20 = 80%. By inclusion-exclusion, both = 75 + 55 − 80 = 50%."
  },
  {
    id: "p16", level: "Advanced", topic: "Successive changes", time: 110,
    question: "The price of a product is increased by 25%. By what percentage must the increased price be reduced to restore the original price?",
    options: ["16%", "18%", "20%", "25%"], answer: 2,
    explanation: "Take original price as 100. New price = 125. Required reduction = 25/125 × 100 = 20%."
  },
  {
    id: "p17", level: "Advanced", topic: "Profit and loss", time: 110,
    question: "A trader marks an article 50% above cost price and allows a discount of 20% on the marked price. What is the profit percentage?",
    options: ["15%", "18%", "20%", "25%"], answer: 2,
    explanation: "Let cost price = 100. Marked price = 150. Selling price after 20% discount = 150 × 0.8 = 120. Profit = 20%."
  },
  {
    id: "p18", level: "Advanced", topic: "Value and proportion", time: 120,
    question: "The value of a stone varies directly as the square of its weight. It breaks into two pieces in the ratio 2:3. What is the percentage loss in value?",
    options: ["36%", "40%", "44%", "48%"], answer: 3,
    explanation: "Let the pieces weigh 2x and 3x. Original value is proportional to (5x)² = 25x². New value is proportional to (2x)² + (3x)² = 13x². Loss = 12/25 × 100 = 48%."
  },
  {
    id: "p19", level: "Advanced", topic: "Dimensions", time: 120,
    question: "The volume of a cuboid must be reduced by 19%. Its height remains unchanged and its length and breadth are reduced by the same percentage. By what percentage must each be reduced?",
    options: ["5%", "10%", "12%", "15%"], answer: 1,
    explanation: "The new volume factor is 0.81. Since both length and breadth have the same factor x, x² = 0.81, so x = 0.9. Each is reduced by 10%."
  },
  {
    id: "p20", level: "Advanced", topic: "Weighted percentage", time: 120,
    question: "A solution contains milk and water in the ratio 3:2. If 15 litres of water are added to 25 litres of this solution, what is the new percentage of milk?",
    options: ["30%", "35%", "37.5%", "40%"], answer: 2,
    explanation: "Initial milk = 25 × 3/5 = 15 L. Adding 15 L water makes the total 40 L. Milk percentage = 15/40 × 100 = 37.5%."
  },
  {
    id: "p21", level: "Advanced", topic: "Multi-step application", time: 120,
    question: "A town's population increases by 10% in the first year and 20% in the second year, then decreases by 25% in the third year. What is the net percentage change over the three years?",
    options: ["1% increase", "1% decrease", "2% decrease", "5% increase"], answer: 1,
    explanation: "Net multiplier = 1.10 × 1.20 × 0.75 = 0.99. The final population is 99% of the original, a 1% decrease."
  },
  {
    id: "p22", level: "Advanced", topic: "Reverse percentage", time: 120,
    question: "After a 15% discount, a retailer earns a 19% profit on an item. If its marked price is ₹2,380, what is its cost price?",
    options: ["₹1,600", "₹1,700", "₹1,750", "₹1,800"], answer: 1,
    explanation: "Selling price = 2380 × 0.85 = ₹2,023. This is 119% of cost price. Cost price = 2023/1.19 = ₹1,700."
  },
  {
    id: "p23", level: "Advanced", topic: "Comparison", time: 120,
    question: "A number is first increased by 30%. By what percentage must the result be decreased so that it becomes 9% greater than the original number?",
    options: ["14%", "15%", "16 2/13%", "17%"], answer: 2,
    explanation: "Take original = 100. After increase it is 130. Target is 109. Required decrease = 21/130 × 100 = 16 2/13% (approximately 16.15%). The closest option is 16⅙%."
  },
  {
    id: "p24", level: "Advanced", topic: "Mixed reasoning", time: 130,
    question: "In a test, 40% of students passed in Quantitative Aptitude, 50% passed in Reasoning, and 10% passed both. What percentage failed in both sections?",
    options: ["10%", "15%", "20%", "25%"], answer: 2,
    explanation: "The statement says 10% passed both. At least one = 40 + 50 − 10 = 80%. Therefore failed both = 20%."
  },
];

export const percentageModule = {
  title: "Percentages",
  subject: "Quantitative Aptitude",
  description: "Master percentage reasoning through worked examples, progressively harder TCS NQT-style questions and timed mixed practice.",
  estimatedTime: "60–75 min",
  lessons: percentageLessons,
  questions: percentageQuestions,
};
