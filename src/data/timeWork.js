
export const timeWorkLessons = [
  {
    id: "work-basics",
    title: "Understanding work and efficiency",
    duration: "7 min",
    content: "Total work is treated as a fixed quantity. Efficiency is the amount of work completed per unit of time. If a person completes a job in D days, their one-day work is 1/D.",
    formula: "One-day work = 1 / Number of days\nTotal work = Efficiency × Time",
    example: "If A completes a job in 10 days, A's one-day work is 1/10.",
    tip: "Use fractions of the complete job rather than assuming an actual number of units."
  },
  {
    id: "combined-work",
    title: "Working together",
    duration: "7 min",
    content: "When people work together, their individual work rates are added. If A completes a job in x days and B in y days, their combined one-day work is 1/x + 1/y.",
    formula: "Combined rate = 1/x + 1/y\nTime together = xy/(x+y)",
    example: "A takes 10 days and B takes 15 days. Together they finish in 6 days.",
    tip: "Add rates, not the number of days."
  },
  {
    id: "efficiency-ratio",
    title: "Efficiency and time ratios",
    duration: "7 min",
    content: "For the same amount of work, efficiency and time are inversely proportional. If efficiencies are in the ratio m:n, times are in the ratio n:m.",
    formula: "Efficiency₁ : Efficiency₂ = Time₂ : Time₁\nTime ∝ 1 / Efficiency",
    example: "If A is twice as efficient as B and B takes 18 days, A takes 9 days.",
    tip: "Reverse the efficiency ratio when converting it into a time ratio."
  },
  {
    id: "men-days",
    title: "Workers, days and hours",
    duration: "8 min",
    content: "For workers with equal efficiency, work is proportional to workers multiplied by time. Include working hours per day when they differ.",
    formula: "Work ∝ Workers × Days × Hours\nM₁D₁H₁ = M₂D₂H₂",
    example: "12 workers working 8 hours daily finish in 10 days. 15 workers working 8 hours daily finish in 8 days.",
    tip: "Use this relation when worker efficiency remains constant."
  },
  {
    id: "alternate-work",
    title: "Alternate-day work",
    duration: "8 min",
    content: "In alternate-day problems, calculate the work completed in a complete cycle of days. Then account for the remaining work on the final day.",
    formula: "Work in a two-day cycle = A's one-day work + B's one-day work",
    example: "A does 1/6 per day and B does 1/3. In two alternating days they complete 1/2 of the job.",
    tip: "Do not divide the combined rate by two unless both workers work simultaneously."
  },
  {
    id: "work-and-wages",
    title: "Work and wages",
    duration: "7 min",
    content: "Wages are divided according to the work contributed. Compare efficiency multiplied by working time.",
    formula: "Work contribution = Efficiency × Time\nWage ratio = Work contribution ratio",
    example: "If A is twice as efficient as B and both work equally long, their wages are divided 2:1.",
    tip: "Wages depend on work contributed, not merely the number of workers."
  },
  {
    id: "pipes-cisterns",
    title: "Pipes and cisterns",
    duration: "8 min",
    content: "Pipes that fill a tank have positive rates, while pipes that empty it have negative rates. Add all rates with their signs.",
    formula: "Net rate = Filling rates − Emptying rates\nTime = 1 / Net rate",
    example: "A pipe fills a tank in 6 hours and an outlet empties it in 12 hours. Together they fill it in 12 hours.",
    tip: "Check that the net rate is positive."
  },
  {
    id: "advanced-work",
    title: "Work left, joining and leaving",
    duration: "9 min",
    content: "When workers join or leave during a task, calculate each person's contribution during each period separately. Subtract completed work from the total.",
    formula: "Remaining work = Total work − Work completed\nWork completed = Daily rate × Days",
    example: "A completes 1/10 per day and works for 3 days. A completes 3/10, leaving 7/10.",
    tip: "Create a timeline when workers join or leave at different stages."
  }
];

export const timeWorkQuestions = [
  {
    id: "tw01", level: "Foundation", topic: "One-day work", time: 45,
    question: "A can complete a job in 12 days. What fraction does A complete in one day?",
    options: ["1/6", "1/10", "1/12", "1/15"], answer: 2,
    explanation: "One-day work is 1/12 of the job."
  },
  {
    id: "tw02", level: "Foundation", topic: "Combined work", time: 55,
    question: "A completes a job in 10 days and B in 15 days. How long together?",
    options: ["5 days", "6 days", "7 days", "8 days"], answer: 1,
    explanation: "Combined rate = 1/10 + 1/15 = 1/6. They finish in 6 days."
  },
  {
    id: "tw03", level: "Foundation", topic: "Efficiency", time: 50,
    question: "A is twice as efficient as B. B takes 18 days. How long does A take?",
    options: ["6 days", "8 days", "9 days", "12 days"], answer: 2,
    explanation: "Time is inversely proportional to efficiency. A takes 18/2 = 9 days."
  },
  {
    id: "tw04", level: "Foundation", topic: "Combined work", time: 55,
    question: "A and B together finish in 8 days. A alone takes 12 days. How long does B take?",
    options: ["18 days", "20 days", "24 days", "30 days"], answer: 2,
    explanation: "B's rate = 1/8 − 1/12 = 1/24. B takes 24 days."
  },
  {
    id: "tw05", level: "Foundation", topic: "Workers and days", time: 55,
    question: "12 workers finish a job in 15 days. How long will 20 workers take?",
    options: ["8 days", "9 days", "10 days", "12 days"], answer: 1,
    explanation: "Days = 12 × 15 / 20 = 9."
  },
  {
    id: "tw06", level: "Foundation", topic: "Work completed", time: 50,
    question: "A completes 1/8 of a job daily. What remains after 3 days?",
    options: ["3/8", "5/8", "1/2", "3/4"], answer: 1,
    explanation: "Completed work = 3/8. Remaining = 1 − 3/8 = 5/8."
  },
  {
    id: "tw07", level: "TCS NQT", topic: "Combined work", time: 75,
    question: "A takes 20 days and B takes 30 days. Together they work for 5 days. What fraction remains?",
    options: ["1/2", "7/12", "5/12", "2/3"], answer: 1,
    explanation: "Combined rate = 1/12. In 5 days they complete 5/12, leaving 7/12."
  },
  {
    id: "tw08", level: "TCS NQT", topic: "Efficiency ratio", time: 75,
    question: "Efficiency ratio A:B = 3:2. A takes 12 days. How long does B take?",
    options: ["8 days", "16 days", "18 days", "20 days"], answer: 2,
    explanation: "Time ratio is 2:3. B takes 12 × 3/2 = 18 days."
  },
  {
    id: "tw09", level: "TCS NQT", topic: "Men and hours", time: 85,
    question: "8 workers working 6 hours daily finish in 12 days. How long will 12 workers working 8 hours daily take?",
    options: ["4 days", "5 days", "6 days", "8 days"], answer: 2,
    explanation: "Days = (8 × 6 × 12)/(12 × 8) = 6."
  },
  {
    id: "tw10", level: "TCS NQT", topic: "Alternate-day work", time: 90,
    question: "A finishes a job in 6 days and B in 12 days. They work on alternate days, starting with A. How long will the job take?",
    options: ["6 days", "7.5 days", "8 days", "9 days"], answer: 1,
    explanation: "Each two-day cycle completes 1/4. After 6 days, 3/4 is complete. A needs 1.5 more days. Total = 7.5 days."
  },
  {
    id: "tw11", level: "TCS NQT", topic: "Work and wages", time: 80,
    question: "A completes 2/5 of a job and B completes the rest. Total payment is ₹5,000. What does B receive?",
    options: ["₹2,000", "₹2,500", "₹3,000", "₹3,500"], answer: 2,
    explanation: "B completes 3/5. Payment = 5000 × 3/5 = ₹3,000."
  },
  {
    id: "tw12", level: "TCS NQT", topic: "Workers joining", time: 95,
    question: "A takes 10 days to complete a job. A works alone for 2 days, then B joins. They finish in 4 more days. How long would B take alone?",
    options: ["8 days", "10 days", "12 days", "15 days"], answer: 1,
    explanation: "A completes 1/5, leaving 4/5. Combined rate = 1/5 per day. B's rate = 1/5 − 1/10 = 1/10. B takes 10 days."
  },
  {
    id: "tw13", level: "TCS NQT", topic: "Pipes and cisterns", time: 85,
    question: "One pipe fills a tank in 8 hours and another in 12 hours. How long together?",
    options: ["4 hours", "4 hours 48 minutes", "5 hours", "6 hours"], answer: 1,
    explanation: "Combined rate = 1/8 + 1/12 = 5/24. Time = 24/5 = 4.8 hours."
  },
  {
    id: "tw14", level: "TCS NQT", topic: "Pipes and cisterns", time: 90,
    question: "A pipe fills a tank in 6 hours and an outlet empties it in 9 hours. How long to fill with both open?",
    options: ["12 hours", "15 hours", "18 hours", "24 hours"], answer: 2,
    explanation: "Net rate = 1/6 − 1/9 = 1/18. Time = 18 hours."
  },
  {
    id: "tw15", level: "TCS NQT", topic: "Efficiency and time", time: 90,
    question: "A is 50% more efficient than B. B takes 24 days. How long does A take?",
    options: ["12 days", "14 days", "16 days", "18 days"], answer: 2,
    explanation: "A's efficiency is 1.5 times B's. Time = 24/1.5 = 16 days."
  },
  {
    id: "tw16", level: "Advanced", topic: "Three workers", time: 110,
    question: "A, B and C finish a job individually in 12, 15 and 20 days. How long together?",
    options: ["4 days", "5 days", "6 days", "7 days"], answer: 1,
    explanation: "Combined rate = 1/12 + 1/15 + 1/20 = 1/5. Time = 5 days."
  },
  {
    id: "tw17", level: "Advanced", topic: "Work completed in stages", time: 110,
    question: "A takes 16 days and B takes 24 days. A works alone for 4 days. How many more days does B need?",
    options: ["12 days", "15 days", "18 days", "20 days"], answer: 2,
    explanation: "A completes 1/4, leaving 3/4. B needs (3/4) × 24 = 18 days."
  },
  {
    id: "tw18", level: "Advanced", topic: "Alternate-day work", time: 115,
    question: "A takes 8 days and B takes 12 days. They work on alternate days, starting with A. How long?",
    options: ["9 days", "9.5 days", "10 days", "10.5 days"], answer: 1,
    explanation: "Each two-day cycle completes 5/24. After 8 days, 5/6 is complete. A works on day 9, then B needs half a day. Total = 9.5 days."
  },
  {
    id: "tw19", level: "Advanced", topic: "Workers and efficiency", time: 115,
    question: "15 men finish a job in 20 days. After 5 days, 5 men leave. How many more days do the remaining men need?",
    options: ["20 days", "22.5 days", "25 days", "30 days"], answer: 1,
    explanation: "Total work = 300 man-days. Completed = 75. Remaining = 225 man-days. With 10 men, time = 22.5 days."
  },
  {
    id: "tw20", level: "Advanced", topic: "Pipes and cisterns", time: 120,
    question: "Two pipes fill a tank in 10 and 15 hours. A leak empties it in 30 hours. How long with all open?",
    options: ["6 hours", "7.5 hours", "8 hours", "10 hours"], answer: 1,
    explanation: "Net rate = 1/10 + 1/15 − 1/30 = 2/15. Time = 7.5 hours."
  },
  {
    id: "tw21", level: "Advanced", topic: "Work and wages", time: 120,
    question: "A takes 12 days and B takes 18 days. They work together and earn ₹5,000. What is the wage ratio A:B?",
    options: ["2:3", "3:2", "1:2", "1:1"], answer: 1,
    explanation: "Their work-rate ratio is 1/12:1/18 = 3:2. Wages are divided 3:2."
  },
  {
    id: "tw22", level: "Advanced", topic: "Joining and leaving", time: 125,
    question: "A takes 15 days and B takes 10 days. A works alone for 3 days, then B joins. How many more days do they need?",
    options: ["4.8 days", "5 days", "6 days", "7 days"], answer: 0,
    explanation: "A completes 1/5, leaving 4/5. Combined rate = 1/6. Time = (4/5) × 6 = 4.8 days."
  },
  {
    id: "tw23", level: "Advanced", topic: "Efficiency ratio", time: 120,
    question: "A and B together finish a job in 6 days. A alone takes 10 days. How long does B take?",
    options: ["12 days", "15 days", "18 days", "20 days"], answer: 1,
    explanation: "B's rate = 1/6 − 1/10 = 1/15. B takes 15 days."
  },
  {
    id: "tw24", level: "Advanced", topic: "Work rate and remaining work", time: 130,
    question: "A and B together finish a job in 8 days. After working together for 3 days, A leaves. B finishes the remaining work in 10 days. How long would A take alone?",
    options: ["12 days", "15 days", "16 days", "24 days"], answer: 2,
    explanation: "They complete 3/8, leaving 5/8. B's rate = 1/16. A's rate = 1/8 − 1/16 = 1/16. A takes 16 days."
  }
];

export const timeWorkModule = {
  title: "Time & Work",
  subject: "Quantitative Aptitude",
  description: "Master work rates, combined efficiency, workers and days, wages, alternate-day work and pipes and cisterns.",
  estimatedTime: "60–75 min",
  lessons: timeWorkLessons,
  questions: timeWorkQuestions,
};
