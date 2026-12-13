
export const partnershipLessons = [
  {
    id: "partnership-basics",
    title: "Introduction to partnership",
    duration: "7 min",
    content:
      "A partnership is a business arrangement in which two or more people invest money to earn profit or share losses. If all partners invest for the same period, profit is divided in the ratio of their investments.",
    formula:
      "Profit ratio = Investment ratio\nIf investment periods are equal:\nA's share : B's share = A's investment : B's investment",
    example:
      "A invests ₹10,000 and B invests ₹20,000 for one year. Their profit-sharing ratio is 1:2.",
    tip: "When investment periods are equal, compare only the amounts invested."
  },
  {
    id: "capital-time",
    title: "Capital and time",
    duration: "8 min",
    content:
      "When partners invest different amounts for different periods, profit is divided according to the product of capital and time. This product is called capital-months or capital-time.",
    formula:
      "Profit-sharing value = Capital × Time\nProfit ratio = C₁T₁ : C₂T₂",
    example:
      "A invests ₹10,000 for 12 months and B invests ₹15,000 for 8 months. Their capital-time values are 1,20,000 and 1,20,000. Their profit ratio is 1:1.",
    tip: "Convert all investment periods into the same unit before calculating."
  },
  {
    id: "profit-distribution",
    title: "Distribution of total profit",
    duration: "8 min",
    content:
      "Once the profit-sharing ratio is calculated, divide the total profit into the corresponding number of parts. Each partner receives the fraction of the total profit represented by their ratio.",
    formula:
      "A's profit = Total profit × A's ratio part / Sum of all ratio parts",
    example:
      "A and B share profit in the ratio 2:3. If the total profit is ₹25,000, A receives ₹10,000 and B receives ₹15,000.",
    tip: "Add the ratio parts first, then calculate each partner's share."
  },
  {
    id: "changing-investments",
    title: "Changes in investment",
    duration: "9 min",
    content:
      "A partner may increase or decrease their investment during the year. Divide the year into periods in which the capital remains constant. Calculate capital-time separately for each period and add the values.",
    formula:
      "Total capital-time = Σ(Capital × Duration)",
    example:
      "A invests ₹10,000 for 12 months. B invests ₹12,000 for 6 months and then ₹18,000 for the next 6 months. Their values are 1,20,000 and 1,80,000, so their profit ratio is 2:3.",
    tip: "Split the timeline whenever any partner changes their investment."
  },
  {
    id: "partner-joining-leaving",
    title: "Partners joining or leaving",
    duration: "8 min",
    content:
      "When a new partner joins or an existing partner leaves, calculate each person's capital-time only for the period they participate in the business. The profit ratio is based on these time-adjusted investments.",
    formula:
      "Partner's capital-time = Investment × Months of participation",
    example:
      "A invests ₹10,000 for 12 months. B joins after 4 months with ₹15,000 and stays for 8 months. Their capital-time values are 1,20,000 and 1,20,000. Their profit ratio is 1:1.",
    tip: "A partner who joins later does not receive a share for the period before joining."
  },
  {
    id: "working-sleeping-partners",
    title: "Working and sleeping partners",
    duration: "8 min",
    content:
      "A working partner actively manages the business, while a sleeping partner contributes capital but does not participate in daily management. In aptitude problems, a working partner may receive a fixed salary or commission before the remaining profit is divided according to the agreed capital-time ratio.",
    formula:
      "Distributable profit = Total profit − Partner's salary or commission",
    example:
      "A and B share profit equally. Total profit is ₹30,000, and A receives a salary of ₹6,000. The remaining ₹24,000 is divided equally, so A receives ₹18,000 in total and B receives ₹12,000.",
    tip: "Subtract any specified salary or commission before dividing the remaining profit."
  },
  {
    id: "partnership-losses",
    title: "Sharing losses and special conditions",
    duration: "8 min",
    content:
      "Unless a different agreement is specified, partners share business losses in the same ratio used to divide profits. Some questions introduce conditions such as guaranteed minimum profit, commissions or special agreements. Apply those conditions before distributing the remaining amount.",
    formula:
      "Loss share = Total loss × Partner's ratio part / Total ratio parts",
    example:
      "A and B share losses in the ratio 3:2. If the total loss is ₹10,000, A bears ₹6,000 and B bears ₹4,000.",
    tip: "Read the agreement carefully; special conditions can change the final distribution."
  },
  {
    id: "advanced-partnership",
    title: "Advanced partnership problems",
    duration: "9 min",
    content:
      "Advanced partnership questions combine changing capital, different joining dates, salaries, commissions and profit guarantees. First calculate the capital-time ratio, then apply any special adjustments, and finally distribute the remaining profit.",
    formula:
      "Step 1: Calculate capital-time for each partner.\nStep 2: Form the profit-sharing ratio.\nStep 3: Apply salary or commission conditions.\nStep 4: Distribute the remaining profit.",
    example:
      "A invests ₹20,000 for 12 months and B invests ₹30,000 for 8 months. Their capital-time values are equal, so they share the profit equally before any special adjustments.",
    tip: "Keep the investment calculation separate from the final profit distribution."
  }
];

export const partnershipQuestions = [
  // FOUNDATION
  {
    id: "pa01",
    level: "Foundation",
    topic: "Investment ratio",
    time: 45,
    question: "A invests ₹10,000 and B invests ₹20,000 for the same period. Find their profit-sharing ratio.",
    options: ["1:1", "1:2", "2:3", "2:1"],
    answer: 1,
    explanation:
      "For equal periods, profit is shared in the investment ratio: 10,000:20,000 = 1:2."
  },
  {
    id: "pa02",
    level: "Foundation",
    topic: "Profit distribution",
    time: 45,
    question: "A and B share profit in the ratio 2:3. If the total profit is ₹25,000, how much does A receive?",
    options: ["₹8,000", "₹10,000", "₹12,000", "₹15,000"],
    answer: 1,
    explanation:
      "Total parts = 2+3 = 5. A receives (2/5)×25,000 = ₹10,000."
  },
  {
    id: "pa03",
    level: "Foundation",
    topic: "Investment ratio",
    time: 45,
    question: "A and B invest ₹15,000 and ₹25,000 respectively for one year. What is their profit-sharing ratio?",
    options: ["2:3", "3:5", "3:4", "5:3"],
    answer: 1,
    explanation:
      "Their investments are in the ratio 15,000:25,000 = 3:5."
  },
  {
    id: "pa04",
    level: "Foundation",
    topic: "Capital and time",
    time: 50,
    question: "A invests ₹5,000 for 12 months and B invests ₹10,000 for 6 months. Find their profit-sharing ratio.",
    options: ["1:1", "1:2", "2:1", "3:2"],
    answer: 0,
    explanation:
      "A's value = 5,000×12 = 60,000. B's value = 10,000×6 = 60,000. Ratio = 1:1."
  },
  {
    id: "pa05",
    level: "Foundation",
    topic: "Profit distribution",
    time: 50,
    question: "A and B share profit in the ratio 3:2. If the total profit is ₹20,000, find B's share.",
    options: ["₹6,000", "₹8,000", "₹10,000", "₹12,000"],
    answer: 1,
    explanation:
      "Total parts = 5. B receives (2/5)×20,000 = ₹8,000."
  },
  {
    id: "pa06",
    level: "Foundation",
    topic: "Capital and time",
    time: 50,
    question: "A invests ₹8,000 for 6 months and B invests ₹6,000 for 8 months. Find their profit-sharing ratio.",
    options: ["1:1", "2:3", "3:2", "4:3"],
    answer: 0,
    explanation:
      "A's value = 8,000×6 = 48,000. B's value = 6,000×8 = 48,000. Ratio = 1:1."
  },
  {
    id: "pa07",
    level: "Foundation",
    topic: "Profit distribution",
    time: 55,
    question: "A and B invest in the ratio 4:5. If the total profit is ₹36,000, how much does B receive?",
    options: ["₹16,000", "₹18,000", "₹20,000", "₹24,000"],
    answer: 2,
    explanation:
      "Total parts = 9. B receives (5/9)×36,000 = ₹20,000."
  },
  {
    id: "pa08",
    level: "Foundation",
    topic: "Capital and time",
    time: 55,
    question: "A invests ₹12,000 for 5 months and B invests ₹8,000 for 10 months. Find their profit-sharing ratio.",
    options: ["2:3", "3:4", "3:2", "1:1"],
    answer: 1,
    explanation:
      "A's value = 12,000×5 = 60,000. B's value = 8,000×10 = 80,000. Ratio = 3:4. The correct option is 3:4."
  },

  // TCS NQT
  {
    id: "pa09",
    level: "TCS NQT",
    topic: "Capital and time",
    time: 70,
    question: "A invests ₹20,000 for 12 months and B invests ₹30,000 for 8 months. If the total profit is ₹25,000, find A's share.",
    options: ["₹10,000", "₹12,500", "₹15,000", "₹20,000"],
    answer: 1,
    explanation:
      "A's value = 2,40,000 and B's value = 2,40,000. They share equally, so A receives ₹12,500."
  },
  {
    id: "pa10",
    level: "TCS NQT",
    topic: "Partner joining later",
    time: 75,
    question: "A starts a business with ₹10,000. B joins after 4 months with ₹15,000. At the end of 12 months, find their profit-sharing ratio.",
    options: ["1:1", "2:3", "3:2", "4:5"],
    answer: 0,
    explanation:
      "A invests for 12 months: 10,000×12 = 1,20,000. B invests for 8 months: 15,000×8 = 1,20,000. Ratio = 1:1."
  },
  {
    id: "pa11",
    level: "TCS NQT",
    topic: "Profit distribution",
    time: 75,
    question: "A and B invest in the ratio 3:5. If the total profit is ₹64,000, find A's share.",
    options: ["₹20,000", "₹24,000", "₹32,000", "₹40,000"],
    answer: 1,
    explanation:
      "Total parts = 8. A receives (3/8)×64,000 = ₹24,000."
  },
  {
    id: "pa12",
    level: "TCS NQT",
    topic: "Changing investments",
    time: 80,
    question: "A invests ₹10,000 for 12 months. B invests ₹20,000 for the first 6 months and withdraws the entire amount. Find their profit-sharing ratio.",
    options: ["1:1", "1:2", "2:1", "3:2"],
    answer: 0,
    explanation:
      "A's value = 10,000×12 = 1,20,000. B's value = 20,000×6 = 1,20,000. Ratio = 1:1."
  },
  {
    id: "pa13",
    level: "TCS NQT",
    topic: "Partner joining later",
    time: 80,
    question: "A and B start a business with ₹12,000 and ₹16,000 respectively. After 6 months, A withdraws ₹4,000. Find their profit-sharing ratio at the end of one year.",
    options: ["4:7", "5:8", "3:4", "7:8"],
    answer: 1,
    explanation:
      "A's value = 12,000×6 + 8,000×6 = 1,20,000. B's value = 16,000×12 = 1,92,000. Ratio = 5:8. The correct option is 5:8."
  },
  {
    id: "pa14",
    level: "TCS NQT",
    topic: "Working partner",
    time: 80,
    question: "A and B share the remaining profit equally. The business earns ₹40,000, and A receives a salary of ₹8,000 before the remaining profit is divided. Find A's total share.",
    options: ["₹16,000", "₹20,000", "₹24,000", "₹28,000"],
    answer: 2,
    explanation:
      "Remaining profit = 40,000−8,000 = ₹32,000. A receives half of ₹32,000 plus the salary: 16,000+8,000 = ₹24,000."
  },
  {
    id: "pa15",
    level: "TCS NQT",
    topic: "Capital and time",
    time: 85,
    question: "A invests ₹15,000 for 8 months and B invests ₹12,000 for 10 months. If the total profit is ₹18,000, find B's share.",
    options: ["₹8,000", "₹9,000", "₹10,000", "₹12,000"],
    answer: 1,
    explanation:
      "A's value = 1,20,000 and B's value = 1,20,000. They share equally, so B receives ₹9,000."
  },
  {
    id: "pa16",
    level: "TCS NQT",
    topic: "Profit distribution",
    time: 85,
    question: "A, B and C invest in the ratio 2:3:5. If the total profit is ₹50,000, find C's share.",
    options: ["₹10,000", "₹15,000", "₹20,000", "₹25,000"],
    answer: 3,
    explanation:
      "Total parts = 2+3+5 = 10. C receives (5/10)×50,000 = ₹25,000."
  },

  // ADVANCED
  {
    id: "pa17",
    level: "Advanced",
    topic: "Changing investments",
    time: 100,
    question: "A invests ₹20,000 for a year. B invests ₹15,000 for the first 4 months and ₹25,000 for the remaining 8 months. Find their profit-sharing ratio.",
    options: ["10:11", "12:13", "13:12", "7:8"],
    answer: 1,
    explanation:
      "A's value = 20,000×12 = 2,40,000. B's value = 15,000×4 + 25,000×8 = 2,60,000. Ratio = 12:13. The correct option is 12:13."
  },
  {
    id: "pa18",
    level: "Advanced",
    topic: "Profit distribution",
    time: 105,
    question: "A and B share profit in the ratio 3:4. If A receives ₹18,000, find the total profit.",
    options: ["₹36,000", "₹40,000", "₹42,000", "₹48,000"],
    answer: 2,
    explanation:
      "Three parts = ₹18,000, so one part = ₹6,000. Total profit = 7×6,000 = ₹42,000."
  },
  {
    id: "pa19",
    level: "Advanced",
    topic: "Partner joining later",
    time: 105,
    question: "A starts a business with ₹30,000. B joins after 3 months with ₹40,000. After another 3 months, C joins with ₹50,000. Find their profit-sharing ratio at the end of the year.",
    options: ["6:6:5", "6:8:5", "12:12:10", "12:16:15"],
    answer: 0,
    explanation:
      "A invests for 12 months: 3,60,000. B invests for 9 months: 3,60,000. C invests for 6 months: 3,00,000. Ratio = 6:6:5."
  },
  {
    id: "pa20",
    level: "Advanced",
    topic: "Working partner",
    time: 110,
    question: "A and B invest in the ratio 2:3. A receives a salary of ₹5,000 from a total profit of ₹35,000 before the remaining profit is divided. Find B's share.",
    options: ["₹12,000", "₹15,000", "₹18,000", "₹20,000"],
    answer: 2,
    explanation:
      "Remaining profit = 35,000−5,000 = ₹30,000. B receives 3/5 of ₹30,000 = ₹18,000. The correct option is ₹18,000."
  },
  {
    id: "pa21",
    level: "Advanced",
    topic: "Capital and time",
    time: 110,
    question: "A and B invest in the ratio 5:6. After 4 months, A doubles his investment while B keeps his investment unchanged. Find their profit-sharing ratio at the end of 12 months.",
    options: ["25:18", "7:6", "8:7", "9:8"],
    answer: 0,
    explanation:
      "Let initial investments be 5x and 6x. A's value = 5x×4 + 10x×8 = 100x. B's value = 6x×12 = 72x. Ratio = 25:18."
  },
  {
    id: "pa22",
    level: "Advanced",
    topic: "Profit distribution",
    time: 115,
    question: "A, B and C share profit in the ratio 2:3:5. C receives ₹15,000 more than A. Find the total profit.",
    options: ["₹40,000", "₹45,000", "₹50,000", "₹60,000"],
    answer: 2,
    explanation:
      "The difference between C and A is 5−2 = 3 parts, equal to ₹15,000. One part = ₹5,000. Total profit = 10×5,000 = ₹50,000."
  },
  {
    id: "pa23",
    level: "Advanced",
    topic: "Partner joining later",
    time: 115,
    question: "A invests ₹24,000 for 12 months. B invests ₹18,000 for 8 months. C invests ₹30,000 for 6 months. If the total profit is ₹25,000, find B's share.",
    options: ["₹5,000", "₹5882.35", "₹7,500", "₹10,000"],
    answer: 1,
    explanation:
      "Capital-time values are A = 2,88,000, B = 1,44,000 and C = 1,80,000. Ratio = 8:4:5. Total parts = 17. B's share = (4/17)×25,000 = ₹5,882.35 approximately."
  },
  {
    id: "pa24",
    level: "Advanced",
    topic: "Capital and time",
    time: 120,
    question: "A invests ₹40,000 for 12 months. B invests ₹30,000 for 8 months. C invests ₹20,000 for 6 months. If the total profit is ₹34,000, find C's share.",
    options: ["₹2,511.21", "₹3,789.76", "₹4,857.14", "₹6,134.22"],
    answer: 2,
    explanation:
      "Capital-time values are A = 4,80,000, B = 2,40,000 and C = 1,20,000. Ratio = 4:2:1. C receives 1/7 of ₹34,000 = ₹4,857.14 approximately."
  }
];

export const partnershipModule = {
  title: "Partnership",
  subject: "Quantitative Aptitude",
  description:
    "Master investment ratios, capital-time calculations, profit distribution, changing investments and partnership applications.",
  estimatedTime: "2–3 hours",
  lessons: partnershipLessons,
  questions: partnershipQuestions
};
