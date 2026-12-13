export const simpleInterestLessons = [
  {
    id: "interest-basics",
    title: "Principal, rate, time and interest",
    duration: "7 min",
    content: "Interest is the amount paid for using money or earned by lending/investing it. The principal (P) is the original amount, the rate (R) is the percentage charged or earned per year, and time (T) is the duration. Unless a question states otherwise, the rate is annual and time must be expressed in years.",
    formula: "Simple Interest (SI) = (P × R × T) / 100\nAmount = Principal + Interest = P + SI",
    example: "If ₹5,000 is invested at 8% simple interest for 2 years, SI = (5000 × 8 × 2)/100 = ₹800. The amount is ₹5,800.",
    tip: "Check the time unit before substituting. Convert months to years by dividing by 12."
  },
  {
    id: "simple-interest-rearrangement",
    title: "Finding principal, rate or time",
    duration: "7 min",
    content: "The simple-interest formula can be rearranged to find any missing variable. If interest, rate and time are known, calculate principal. If principal, interest and time are known, calculate the annual rate. If principal, interest and rate are known, calculate time.",
    formula: "P = (SI × 100) / (R × T)\nR = (SI × 100) / (P × T)\nT = (SI × 100) / (P × R)",
    example: "A sum earns ₹900 simple interest in 3 years at 6% per annum. P = (900 × 100)/(6 × 3) = ₹5,000.",
    tip: "Write down the four values P, R, T and SI first. This prevents mixing up the amount with the interest."
  },
  {
    id: "time-conversion",
    title: "Time in months and days",
    duration: "6 min",
    content: "Simple interest is proportional to time. Convert months into years by dividing by 12. For day-based questions, use the convention stated in the question; if none is stated, many aptitude problems use 365 days in a year.",
    formula: "T (in years) = months / 12\nT (in years) = days / 365 (unless a different convention is specified)",
    example: "₹12,000 at 10% per annum for 9 months: SI = 12000 × 10 × (9/12) / 100 = ₹900.",
    tip: "Do not use 9 as the time for 9 months. Convert it to 9/12 years."
  },
  {
    id: "compound-interest-basics",
    title: "Compound interest fundamentals",
    duration: "8 min",
    content: "In compound interest, interest is added to the principal at the end of each compounding period. The next period's interest is calculated on the updated amount, so interest can earn interest. For annual compounding, the amount after T years is found by applying the growth factor once per year.",
    formula: "Amount (A) = P × (1 + R/100)^T\nCompound Interest (CI) = A − P",
    example: "₹10,000 at 10% compounded annually for 2 years: A = 10000 × 1.1² = ₹12,100. CI = ₹2,100.",
    tip: "Calculate the final amount first, then subtract the original principal to get CI."
  },
  {
    id: "compounding-frequency",
    title: "Half-yearly and quarterly compounding",
    duration: "8 min",
    content: "When interest is compounded more than once a year, adjust both the rate and the number of periods. For half-yearly compounding, use half the annual rate and twice the number of years. For quarterly compounding, use one-fourth of the annual rate and four times the number of years.",
    formula: "Half-yearly: A = P × (1 + R/200)^(2T)\nQuarterly: A = P × (1 + R/400)^(4T)",
    example: "₹8,000 at 12% per annum compounded half-yearly for 1 year: periodic rate = 6%, periods = 2. A = 8000 × 1.06² = ₹8,988.80.",
    tip: "The periodic rate and number of periods must change together."
  },
  {
    id: "si-ci-comparison",
    title: "Difference between CI and SI",
    duration: "8 min",
    content: "For the same principal, annual rate and a two-year period, compound interest exceeds simple interest because the second year's compound interest is earned on the first year's interest as well. This gives a useful shortcut for two years.",
    formula: "For 2 years with annual compounding:\nCI − SI = P × (R/100)²",
    example: "For ₹5,000 at 10% for 2 years: difference = 5000 × (10/100)² = ₹50. SI = ₹1,000, so CI = ₹1,050.",
    tip: "Use the shortcut only when the period is exactly two years and compounding is annual."
  },
  {
    id: "growth-depreciation",
    title: "Repeated growth and depreciation",
    duration: "7 min",
    content: "Compound growth also models population growth, asset appreciation and depreciation. For growth, multiply by (1 + rate/100) each period. For depreciation, multiply by (1 − rate/100) each period.",
    formula: "Growth: Final value = P × (1 + R/100)^T\nDepreciation: Final value = P × (1 − R/100)^T",
    example: "A machine worth ₹50,000 depreciates by 10% annually. After 2 years its value is 50000 × 0.9² = ₹40,500.",
    tip: "A repeated percentage change is multiplicative, not additive. Apply the multiplier for every period."
  },
  {
    id: "mixed-interest-applications",
    title: "Mixed SI and CI applications",
    duration: "8 min",
    content: "Placement questions may ask for an unknown rate, principal, duration or the difference between simple and compound interest. Identify the compounding frequency, convert time correctly and form an equation from the amount or interest given.",
    formula: "Amount = P + SI (simple interest)\nAmount = P × (1 + periodic rate)^number of periods (compound interest)",
    example: "A sum becomes ₹6,600 from ₹6,000 in 2 years at simple interest. SI = ₹600, so annual rate = (600 × 100)/(6000 × 2) = 5%.",
    tip: "Read carefully whether the question asks for interest or the final amount. They are not interchangeable."
  }
];

export const simpleInterestQuestions = [
  { id: "si01", level: "Foundation", topic: "Basic simple interest", time: 45, question: "Find the simple interest on ₹4,000 at 5% per annum for 3 years.", options: ["₹500", "₹550", "₹600", "₹650"], answer: 2, explanation: "SI = (4000 × 5 × 3)/100 = ₹600." },
  { id: "si02", level: "Foundation", topic: "Finding amount", time: 45, question: "A sum of ₹2,500 is lent at 8% simple interest for 2 years. What amount is due?", options: ["₹2,800", "₹2,850", "₹2,900", "₹3,000"], answer: 2, explanation: "SI = 2500 × 8 × 2/100 = ₹400. Amount = 2500 + 400 = ₹2,900." },
  { id: "si03", level: "Foundation", topic: "Finding rate", time: 50, question: "₹3,000 earns ₹450 simple interest in 3 years. Find the annual rate.", options: ["4%", "5%", "6%", "7.5%"], answer: 1, explanation: "R = (450 × 100)/(3000 × 3) = 5% per annum." },
  { id: "si04", level: "Foundation", topic: "Finding time", time: 50, question: "In how many years will ₹2,000 earn ₹600 simple interest at 10% per annum?", options: ["2 years", "2.5 years", "3 years", "4 years"], answer: 2, explanation: "T = (600 × 100)/(2000 × 10) = 3 years." },
  { id: "si05", level: "Foundation", topic: "Finding principal", time: 55, question: "What principal earns ₹720 simple interest in 4 years at 6% per annum?", options: ["₹2,500", "₹2,800", "₹3,000", "₹3,200"], answer: 2, explanation: "P = (720 × 100)/(6 × 4) = ₹3,000." },
  { id: "si06", level: "Foundation", topic: "Months to years", time: 55, question: "Find the simple interest on ₹6,000 at 10% per annum for 6 months.", options: ["₹250", "₹300", "₹350", "₹600"], answer: 1, explanation: "6 months = 1/2 year. SI = 6000 × 10 × 1/2 / 100 = ₹300." },
  { id: "si07", level: "TCS NQT", topic: "Simple interest comparison", time: 75, question: "A sum amounts to ₹6,600 in 2 years and ₹6,900 in 3 years at simple interest. Find the principal.", options: ["₹5,800", "₹6,000", "₹6,100", "₹6,300"], answer: 1, explanation: "One year's interest = 6900 − 6600 = ₹300. Two years' interest = ₹600. Principal = 6600 − 600 = ₹6,000." },
  { id: "si08", level: "TCS NQT", topic: "Rate from amount", time: 75, question: "A sum of ₹8,000 becomes ₹9,200 in 3 years at simple interest. Find the annual rate.", options: ["4%", "5%", "6%", "7.5%"], answer: 1, explanation: "SI = 9200 − 8000 = ₹1,200. R = 1200 × 100/(8000 × 3) = 5%." },
  { id: "si09", level: "TCS NQT", topic: "Different rates", time: 80, question: "A sum is lent at 8% simple interest for 2 years and at 10% for the next 3 years. If the principal is ₹5,000, find the total interest.", options: ["₹2,100", "₹2,200", "₹2,300", "₹2,400"], answer: 2, explanation: "First 2 years: 5000 × 8 × 2/100 = ₹800. Next 3 years: 5000 × 10 × 3/100 = ₹1,500. Total = ₹2,300." },
  { id: "si10", level: "TCS NQT", topic: "Equal interest", time: 80, question: "At what annual simple-interest rate will a sum double itself in 10 years?", options: ["5%", "8%", "10%", "12%"], answer: 2, explanation: "To double, interest must equal the principal. P × R × 10/100 = P, so R = 10%." },
  { id: "si11", level: "TCS NQT", topic: "Compound interest", time: 80, question: "Find the compound interest on ₹5,000 at 10% per annum for 2 years, compounded annually.", options: ["₹1,000", "₹1,050", "₹1,100", "₹1,150"], answer: 1, explanation: "A = 5000 × 1.1² = ₹6,050. CI = 6050 − 5000 = ₹1,050." },
  { id: "si12", level: "TCS NQT", topic: "Compound amount", time: 85, question: "What is the amount on ₹8,000 at 5% compound interest per annum for 2 years?", options: ["₹8,800", "₹8,820", "₹8,840", "₹8,900"], answer: 1, explanation: "A = 8000 × 1.05² = ₹8,820." },
  { id: "si13", level: "TCS NQT", topic: "Half-yearly compounding", time: 90, question: "₹10,000 is invested at 8% per annum compounded half-yearly for 1 year. Find the amount.", options: ["₹10,800", "₹10,816", "₹10,820", "₹10,864"], answer: 1, explanation: "Periodic rate = 4%; number of periods = 2. A = 10000 × 1.04² = ₹10,816." },
  { id: "si14", level: "TCS NQT", topic: "Quarterly compounding", time: 90, question: "₹16,000 is invested at 8% per annum compounded quarterly for 6 months. Find the amount.", options: ["₹16,320", "₹16,484.86", "₹16,640", "₹16,646.40"], answer: 3, explanation: "Quarterly rate = 2%; 6 months gives 2 quarters. A = 16000 × 1.02² = ₹16,646.40." },
  { id: "si15", level: "TCS NQT", topic: "CI and SI difference", time: 90, question: "Find the difference between CI and SI on ₹4,000 at 5% per annum for 2 years, compounded annually.", options: ["₹5", "₹10", "₹15", "₹20"], answer: 1, explanation: "Difference = P × (R/100)² = 4000 × 0.05² = ₹10." },
  { id: "si16", level: "TCS NQT", topic: "Depreciation", time: 90, question: "A car worth ₹4,00,000 depreciates by 10% each year. What is its value after 2 years?", options: ["₹3,20,000", "₹3,24,000", "₹3,30,000", "₹3,40,000"], answer: 1, explanation: "Value = 400000 × 0.9² = ₹3,24,000." },
  { id: "si17", level: "Advanced", topic: "CI and SI comparison", time: 110, question: "The difference between CI and SI for 2 years at 10% per annum is ₹80. Find the principal.", options: ["₹6,000", "₹7,000", "₹8,000", "₹9,000"], answer: 2, explanation: "80 = P × 0.1² = 0.01P. Therefore P = ₹8,000." },
  { id: "si18", level: "Advanced", topic: "Compound interest rate", time: 110, question: "A sum of ₹10,000 amounts to ₹12,100 in 2 years at annual compounding. Find the annual rate.", options: ["8%", "9%", "10%", "11%"], answer: 2, explanation: "12100/10000 = 1.21 = 1.1². Therefore the annual rate is 10%." },
  { id: "si19", level: "Advanced", topic: "Compound growth", time: 115, question: "A town has a population of 20,000. It increases by 5% each year. What will its population be after 2 years?", options: ["21,000", "21,500", "22,000", "22,050"], answer: 3, explanation: "Population = 20000 × 1.05² = 22,050." },
  { id: "si20", level: "Advanced", topic: "Depreciation", time: 115, question: "A machine worth ₹80,000 depreciates by 20% in the first year and 10% in the second year. Find its value after 2 years.", options: ["₹56,000", "₹57,600", "₹58,000", "₹60,000"], answer: 1, explanation: "Value = 80000 × 0.8 × 0.9 = ₹57,600." },
  { id: "si21", level: "Advanced", topic: "Compound amount and interest", time: 120, question: "The compound interest on a sum for 2 years at 10% per annum is ₹2,100. Find the principal.", options: ["₹8,000", "₹9,000", "₹10,000", "₹12,000"], answer: 2, explanation: "For 2 years at 10%, CI = P(1.1² − 1) = 0.21P. Thus P = 2100/0.21 = ₹10,000." },
  { id: "si22", level: "Advanced", topic: "Simple interest and compound interest", time: 120, question: "A sum earns ₹1,200 simple interest in 3 years at 8% per annum. Find the principal.", options: ["₹4,500", "₹5,000", "₹5,500", "₹6,000"], answer: 1, explanation: "P = 1200 × 100/(8 × 3) = ₹5,000." },
  { id: "si23", level: "Advanced", topic: "Compounding frequency", time: 125, question: "₹20,000 is invested at 12% per annum compounded half-yearly for 1 year. Find the compound interest.", options: ["₹2,400", "₹2,472", "₹2,500", "₹2,544"], answer: 1, explanation: "Half-yearly rate = 6%; periods = 2. A = 20000 × 1.06² = ₹22,472. CI = ₹2,472." },
  { id: "si24", level: "Advanced", topic: "Mixed interest", time: 130, question: "A sum of ₹5,000 is invested at 10% simple interest for 2 years. The interest earned is then added to the principal, and the new amount is invested for 1 more year at 10% simple interest. What is the final amount?", options: ["₹6,400", "₹6,500", "₹6,600", "₹6,700"], answer: 2, explanation: "First 2-year SI = ₹1,000, giving ₹6,000. One more year at 10% simple interest on ₹6,000 earns ₹600. Final amount = ₹6,600." }
];

export const simpleInterestModule = {
  title: "Simple Interest & Compound Interest",
  subject: "Quantitative Aptitude",
  description: "Master simple interest, compound interest, compounding frequency, depreciation and TCS NQT-style applications.",
  estimatedTime: "65–80 min",
  lessons: simpleInterestLessons,
  questions: simpleInterestQuestions
};
