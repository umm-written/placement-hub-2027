
export const pipesCisternsLessons = [
  {
    id: "pipe-rate-basics",
    title: "Understanding pipe rates",
    duration: "7 min",
    content: "A pipe that fills a tank in a certain number of hours completes an equal fraction of the tank every hour. Its one-hour work is called its rate.",
    formula: "Filling rate = 1 / Time taken\nWork done = Rate × Time",
    example: "A pipe fills a tank in 8 hours. Its rate is 1/8 of the tank per hour. In 3 hours, it fills 3/8 of the tank.",
    tip: "Convert the time taken into a fraction of the tank filled per hour."
  },
  {
    id: "combined-inlets",
    title: "Two or more inlet pipes",
    duration: "7 min",
    content: "When multiple inlet pipes are opened together, their filling rates are added. The combined rate tells us what fraction of the tank is filled in one hour.",
    formula: "Combined rate = 1/A + 1/B\nTime taken = 1 / Combined rate",
    example: "One pipe fills a tank in 6 hours and another in 3 hours. Combined rate = 1/6 + 1/3 = 1/2. Together they fill the tank in 2 hours.",
    tip: "Add rates, not the times taken by the pipes."
  },
  {
    id: "outlet-pipes",
    title: "Inlet and outlet pipes",
    duration: "8 min",
    content: "An inlet pipe fills the tank, while an outlet pipe empties it. When both are open, subtract the outlet rate from the inlet rate to find the net filling rate.",
    formula: "Net rate = Inlet rate − Outlet rate\nTime = 1 / Net rate",
    example: "An inlet fills a tank in 6 hours and an outlet empties it in 12 hours. Net rate = 1/6 − 1/12 = 1/12. The tank fills in 12 hours.",
    tip: "Treat emptying as negative work."
  },
  {
    id: "multiple-pipes",
    title: "Multiple inlets and outlets",
    duration: "8 min",
    content: "For several pipes, add the rates of all inlets and subtract the rates of all outlets. The resulting net rate determines whether the tank fills or empties.",
    formula: "Net rate = Sum of inlet rates − Sum of outlet rates",
    example: "Two inlets fill a tank in 10 and 15 hours. Their combined rate is 1/10 + 1/15 = 1/6, so they fill the tank in 6 hours.",
    tip: "Use a positive sign for filling and a negative sign for emptying."
  },
  {
    id: "partial-filling",
    title: "Partially filled tanks",
    duration: "7 min",
    content: "Some problems ask how much time is needed after a pipe has already filled part of the tank. First calculate the fraction already filled, then work with the remaining fraction.",
    formula: "Remaining work = 1 − Work already completed\nTime required = Remaining work / Rate",
    example: "A pipe fills 1/3 of a tank in 2 hours. The remaining 2/3 takes 4 more hours at the same rate.",
    tip: "Do not calculate the full-tank time again when only part of the tank remains."
  },
  {
    id: "alternate-pipes",
    title: "Alternate operation of pipes",
    duration: "8 min",
    content: "When pipes operate alternately, calculate the work completed in one complete operating cycle. Repeat the cycle while enough work remains, then calculate the final partial period separately.",
    formula: "Work per cycle = Rate of first pipe × Its operating time + Rate of second pipe × Its operating time",
    example: "Pipe A fills 1/6 of a tank per hour and pipe B fills 1/8. If each works for one hour alternately, a two-hour cycle fills 1/6 + 1/8 = 7/24 of the tank.",
    tip: "Pay attention to which pipe starts and which pipe operates in the final period."
  },
  {
    id: "leaks-and-efficiency",
    title: "Leaks and changing rates",
    duration: "8 min",
    content: "A leak behaves like an outlet pipe. If a leak begins after some time, calculate the work completed before the leak starts and then use the new net rate.",
    formula: "Net rate after leak = Inlet rate − Leak rate\nRemaining time = Remaining work / Net rate",
    example: "A pipe fills a tank in 10 hours. A leak empties it in 20 hours. With both open, the net rate is 1/10 − 1/20 = 1/20, so the tank fills in 20 hours.",
    tip: "Separate the timeline into stages whenever a pipe opens, closes or changes its rate."
  },
  {
    id: "advanced-cistern-problems",
    title: "Advanced tank problems",
    duration: "9 min",
    content: "Advanced questions combine multiple pipes, partial filling, alternate operation and leaks. Divide the problem into stages, calculate the work completed in each stage and add the times.",
    formula: "Total work = Sum of work in each stage\nTime in a stage = Work in that stage / Net rate",
    example: "A pipe fills 1/4 of a tank in 4 hours. A second pipe then joins, and their combined rate is 1/6 of the tank per hour. The remaining 3/4 takes 4.5 hours.",
    tip: "Keep track of both the remaining tank capacity and the active pipes at every stage."
  }
];

export const pipesCisternsQuestions = [
  {
    id: "pc01", level: "Foundation", topic: "Single inlet", time: 45,
    question: "A pipe can fill a tank in 6 hours. What fraction of the tank does it fill in one hour?",
    options: ["1/3", "1/6", "1/5", "1/4"],
    answer: 1,
    explanation: "The pipe fills the entire tank in 6 hours. Its one-hour rate is 1/6 of the tank."
  },
  {
    id: "pc02", level: "Foundation", topic: "Combined inlets", time: 50,
    question: "Pipe A fills a tank in 8 hours and pipe B fills it in 12 hours. How long will they take together?",
    options: ["4 hours", "4 hours 48 minutes", "5 hours", "6 hours"],
    answer: 1,
    explanation: "Combined rate = 1/8 + 1/12 = 5/24. Time = 24/5 hours = 4.8 hours = 4 hours 48 minutes."
  },
  {
    id: "pc03", level: "Foundation", topic: "Combined inlets", time: 50,
    question: "One pipe fills a tank in 10 hours and another in 15 hours. Find the time taken when both are opened together.",
    options: ["5 hours", "6 hours", "7 hours", "8 hours"],
    answer: 1,
    explanation: "Combined rate = 1/10 + 1/15 = 1/6. Therefore, the tank fills in 6 hours."
  },
  {
    id: "pc04", level: "Foundation", topic: "Inlet and outlet", time: 55,
    question: "An inlet fills a tank in 12 hours, while an outlet empties it in 18 hours. If both are opened together, how long will the tank take to fill?",
    options: ["24 hours", "30 hours", "36 hours", "40 hours"],
    answer: 2,
    explanation: "Net rate = 1/12 − 1/18 = 1/36. The tank fills in 36 hours."
  },
  {
    id: "pc05", level: "Foundation", topic: "Multiple inlets", time: 55,
    question: "Two pipes can fill a tank in 10 hours and 15 hours respectively. How long will they take together?",
    options: ["5 hours", "6 hours", "7 hours", "8 hours"],
    answer: 1,
    explanation: "Combined rate = 1/10 + 1/15 = 1/6. Time taken = 6 hours."
  },
  {
    id: "pc06", level: "Foundation", topic: "Partial filling", time: 60,
    question: "Pipe A fills a tank in 6 hours and pipe B in 12 hours. A is opened alone for 2 hours, after which B is also opened. How much total time is needed to fill the tank?",
    options: ["4 hours", "4 hours 30 minutes", "4 hours 40 minutes", "5 hours"],
    answer: 2,
    explanation: "A fills 2/6 = 1/3 in 2 hours. Remaining work = 2/3. Combined rate = 1/6 + 1/12 = 1/4. Remaining time = (2/3)/(1/4) = 8/3 hours. Total = 2 + 8/3 = 14/3 hours = 4 hours 40 minutes."
  },
  {
    id: "pc07", level: "Foundation", topic: "Inlet and outlet", time: 60,
    question: "An inlet fills a tank in 5 hours and an outlet empties it in 10 hours. If both operate together, how long will the tank take to fill?",
    options: ["8 hours", "10 hours", "12 hours", "15 hours"],
    answer: 1,
    explanation: "Net rate = 1/5 − 1/10 = 1/10. The tank fills in 10 hours."
  },
  {
    id: "pc08", level: "Foundation", topic: "Three inlets", time: 65,
    question: "Three pipes fill a tank in 12, 18 and 24 hours respectively. How long will they take together?",
    options: ["5 hours", "72/13 hours", "6 hours", "13/2 hours"],
    answer: 1,
    explanation: "Combined rate = 1/12 + 1/18 + 1/24 = 6/72 + 4/72 + 3/72 = 13/72. Time = 72/13 hours."
  },
  {
    id: "pc09", level: "TCS NQT", topic: "Combined inlets", time: 75,
    question: "Three pipes can fill a tank in 20, 30 and 60 hours respectively. How long will they take if all are opened together?",
    options: ["8 hours", "10 hours", "12 hours", "15 hours"],
    answer: 1,
    explanation: "Combined rate = 1/20 + 1/30 + 1/60 = 6/60 = 1/10. Time taken = 10 hours."
  },
  {
    id: "pc10", level: "TCS NQT", topic: "Two inlets and outlet", time: 80,
    question: "Two inlet pipes fill a tank in 8 and 12 hours, while an outlet empties it in 24 hours. If all are opened together, how long will the tank take to fill?",
    options: ["5 hours", "6 hours", "8 hours", "10 hours"],
    answer: 1,
    explanation: "Net rate = 1/8 + 1/12 − 1/24 = 4/24 = 1/6. Time taken = 6 hours."
  },
  {
    id: "pc11", level: "TCS NQT", topic: "Leak", time: 80,
    question: "A pipe fills a tank in 15 hours, but a leak can empty the full tank in 30 hours. How long will the tank take to fill with the leak open?",
    options: ["20 hours", "25 hours", "30 hours", "45 hours"],
    answer: 2,
    explanation: "Net rate = 1/15 − 1/30 = 1/30. The tank fills in 30 hours."
  },
  {
  id: "pc12", level: "TCS NQT", topic: "Partial filling", time: 90,
  question: "Pipe A fills a tank in 12 hours and pipe B in 18 hours. Both are opened for 3 hours. Then A is closed and B continues alone. How much total time is needed to fill the tank?",
  options: ["12 hours", "13 hours", "13 hours 30 minutes", "14 hours"],
  answer: 2,
  explanation: "In 3 hours, both fill 3 × (1/12 + 1/18) = 5/12. Remaining work = 7/12. B takes (7/12)/(1/18) = 10.5 hours more. Total time = 13.5 hours."
},
  {
    id: "pc13", level: "TCS NQT", topic: "Alternate operation", time: 95,
    question: "Pipe A fills a tank in 6 hours and pipe B in 8 hours. They are opened alternately for one hour each, starting with A. How long will the tank take to fill?",
    options: ["6 hours 30 minutes", "6 hours 45 minutes", "7 hours", "7 hours 15 minutes"],
    answer: 1,
    explanation: "In each 2-hour cycle, they fill 1/6 + 1/8 = 7/24. After 3 cycles (6 hours), 7/8 is filled. A works next and fills the remaining 1/8 in (1/8)/(1/6) = 3/4 hour. Total = 6 hours 45 minutes."
  },
  {
    id: "pc14", level: "TCS NQT", topic: "Combined inlets", time: 80,
    question: "Two pipes fill a tank in 10 hours and 15 hours respectively. What is the time taken when both are opened together?",
    options: ["5 hours", "6 hours", "7 hours", "8 hours"],
    answer: 1,
    explanation: "Combined rate = 1/10 + 1/15 = 1/6. The tank fills in 6 hours."
  },
  {
    id: "pc15", level: "TCS NQT", topic: "Two inlets and outlet", time: 90,
    question: "Two inlet pipes fill a tank in 20 and 30 hours, while an outlet empties it in 60 hours. How long will the tank take to fill when all three are open?",
    options: ["12 hours", "15 hours", "18 hours", "20 hours"],
    answer: 1,
    explanation: "Net rate = 1/20 + 1/30 − 1/60 = 4/60 = 1/15. Time taken = 15 hours."
  },
  {
    id: "pc16", level: "TCS NQT", topic: "Leak starts later", time: 95,
    question: "A pipe fills a tank in 4 hours. It works alone for 3 hours, after which a leak that can empty a full tank in 12 hours develops. How long from the start will the tank take to fill?",
    options: ["4 hours", "4 hours 30 minutes", "5 hours", "5 hours 30 minutes"],
    answer: 1,
    explanation: "In 3 hours, the pipe fills 3/4 of the tank. Remaining work = 1/4. Net rate after the leak starts = 1/4 − 1/12 = 1/6 per hour. Remaining time = (1/4)/(1/6) = 1.5 hours. Total = 4.5 hours."
  },
  {
  id: "pc17", level: "Advanced", topic: "Three inlets", time: 105,
  question: "Three pipes can fill a tank in 10, 15 and 30 hours respectively. If all three are opened together, how long will they take?",
  options: ["4 hours", "5 hours", "6 hours", "8 hours"],
  answer: 1,
  explanation: "Combined rate = 1/10 + 1/15 + 1/30 = 6/30 = 1/5. Time taken = 5 hours."
  },
  {
    id: "pc18", level: "Advanced", topic: "Alternate operation", time: 110,
    question: "Pipe A fills a tank in 9 hours and pipe B in 18 hours. They work alternately for one hour each, starting with A. How long will the tank take to fill?",
    options: ["10 hours", "11 hours", "11 hours 30 minutes", "12 hours"],
    answer: 2,
    explanation: "Each two-hour cycle fills 1/9 + 1/18 = 1/6. After 5 cycles, 5/6 is filled in 10 hours. A works next and fills the remaining 1/6 in (1/6)/(1/9) = 1.5 hours. Total = 11 hours 30 minutes."
  },
  {
    id: "pc19", level: "Advanced", topic: "Two inlets and leak", time: 110,
    question: "Two pipes fill a tank in 12 and 16 hours, while a leak empties it in 48 hours. If all are open together, how long will the tank take to fill?",
    options: ["6 hours", "8 hours", "10 hours", "12 hours"],
    answer: 1,
    explanation: "Net rate = 1/12 + 1/16 − 1/48 = 4/48 + 3/48 − 1/48 = 6/48 = 1/8. Time taken = 8 hours."
  },
  {
    id: "pc20", level: "Advanced", topic: "Partial filling", time: 110,
    question: "Pipe A fills a tank in 6 hours and pipe B in 8 hours. Both are opened together for 2 hours, after which B is closed. How much total time is needed to fill the tank?",
    options: ["4 hours", "4 hours 30 minutes", "5 hours", "5 hours 30 minutes"],
    answer: 1,
    explanation: "In 2 hours, both fill 2 × (1/6 + 1/8) = 7/12. Remaining work = 5/12. A takes (5/12)/(1/6) = 2.5 hours more. Total = 4.5 hours."
  },
  {
    id: "pc21", level: "Advanced", topic: "Pipe joins later", time: 110,
    question: "A pipe fills a tank in 24 hours. It works alone for 6 hours, after which another pipe that fills the tank in 12 hours is opened. How long from the start will the tank take to fill?",
    options: ["10 hours", "12 hours", "14 hours", "16 hours"],
    answer: 1,
    explanation: "The first pipe fills 6/24 = 1/4. Remaining work = 3/4. Combined rate = 1/24 + 1/12 = 1/8. Remaining time = (3/4)/(1/8) = 6 hours. Total = 12 hours."
  },
  {
    id: "pc22", level: "Advanced", topic: "Two inlets and outlet", time: 115,
    question: "Two inlet pipes fill a tank in 15 and 20 hours, while an outlet empties it in 60 hours. Find the time taken when all three operate together.",
    options: ["8 hours", "10 hours", "12 hours", "15 hours"],
    answer: 1,
    explanation: "Net rate = 1/15 + 1/20 − 1/60 = 4/60 + 3/60 − 1/60 = 6/60 = 1/10. Time taken = 10 hours."
  },
  {
    id: "pc23", level: "Advanced", topic: "Multiple pipes", time: 115,
    question: "Two inlet pipes fill a tank in 8 and 12 hours, while a drain empties it in 24 hours. If all three are opened together, how long will the tank take to fill?",
    options: ["4 hours", "5 hours", "6 hours", "8 hours"],
    answer: 2,
    explanation: "Net rate = 1/8 + 1/12 − 1/24 = 3/24 + 2/24 − 1/24 = 1/6. Time taken = 6 hours."
  },
  {
    id: "pc24", level: "Advanced", topic: "Leak starts later", time: 120,
    question: "A pipe fills a tank in 16 hours. It works alone for 4 hours, after which a leak that can empty the full tank in 32 hours develops. How long from the start will the tank take to fill?",
    options: ["24 hours", "26 hours", "28 hours", "30 hours"],
    answer: 2,
    explanation: "In 4 hours, the pipe fills 1/4 of the tank. Remaining work = 3/4. Net rate after the leak starts = 1/16 − 1/32 = 1/32. Remaining time = (3/4)/(1/32) = 24 hours. Total = 28 hours."
  }
];

export const pipesCisternsModule = {
  title: "Pipes & Cisterns",
  subject: "Quantitative Aptitude",
  description:
    "Master inlet and outlet rates, combined pipes, leaks, alternate operation and multi-stage tank problems.",
  estimatedTime: "2–3 hours",
  lessons: pipesCisternsLessons,
  questions: pipesCisternsQuestions
};
