
export const averagesLessons = [
  {
    id: "average-basics",
    title: "Understanding averages",
    duration: "7 min",
    content: "The average, or arithmetic mean, represents the central value of a group of numbers. It is calculated by dividing the sum of all observations by the number of observations.",
    formula: "Average = Sum of observations / Number of observations\nSum = Average × Number of observations",
    example: "The average of 10, 20, 30 and 40 is (10+20+30+40)/4 = 25.",
    tip: "If the average and number of observations are known, calculate the total using Average × Count."
  },
  {
    id: "missing-observation",
    title: "Finding missing observations",
    duration: "7 min",
    content: "When the average of a group and some observations are known, first calculate the required total. Subtract the sum of the known observations to find the missing value or values.",
    formula: "Missing value = Required total − Sum of known values",
    example: "The average of five numbers is 18. Four numbers add up to 68. The fifth number is 90−68 = 22.",
    tip: "Calculate the total first instead of trying to manipulate the average directly."
  },
  {
    id: "combined-average",
    title: "Combined averages",
    duration: "7 min",
    content: "When two groups have different sizes and averages, their combined average is a weighted average. Multiply each group's average by its size, add the results and divide by the total number of observations.",
    formula: "Combined average = (n₁a₁ + n₂a₂)/(n₁+n₂)",
    example: "A class of 20 students has an average of 60, and another class of 30 has an average of 70. Combined average = (20×60 + 30×70)/50 = 66.",
    tip: "Never take the simple average of two group averages unless the groups have equal sizes."
  },
  {
    id: "replacement-average",
    title: "Replacement and change in average",
    duration: "8 min",
    content: "When one observation is replaced by another, the total changes by the difference between the new and old observations. The change in average is this difference divided by the number of observations.",
    formula: "Change in average = (New value − Old value)/Count\nNew average = Old average + Change in average",
    example: "In a group of 10, a score of 40 is replaced by 70. The average increases by (70−40)/10 = 3.",
    tip: "A replacement affects the total by the difference, not by the entire new value."
  },
  {
    id: "consecutive-numbers",
    title: "Averages of consecutive numbers",
    duration: "7 min",
    content: "For consecutive integers, the average of an odd number of terms is the middle term. For an even number of terms, the average is the mean of the two middle terms. Symmetry makes these calculations easier.",
    formula: "Average of consecutive integers = (First + Last)/2",
    example: "The average of 11, 12, 13, 14 and 15 is 13.",
    tip: "For equally spaced numbers, average = (First term + Last term)/2."
  },
  {
    id: "ages-and-averages",
    title: "Age-based average problems",
    duration: "7 min",
    content: "Age problems use the same total-and-average relationship. When everyone ages by the same number of years, the average age increases by that number. The difference between two people's ages remains constant.",
    formula: "Total age = Average age × Number of people\nNew average after t years = Old average + t",
    example: "The average age of four people is 20. After 5 years, their average age will be 25.",
    tip: "When a person joins or leaves a group, recalculate both the total age and the group size."
  },
  {
    id: "weighted-average",
    title: "Weighted averages and applications",
    duration: "8 min",
    content: "A weighted average gives different importance to different observations. It is useful in examination scores, product prices, production data and groups of unequal sizes.",
    formula: "Weighted average = Sum of (Value × Weight) / Sum of weights",
    example: "A student scores 70 in a test weighted 40% and 80 in a test weighted 60%. Weighted average = 70×0.4 + 80×0.6 = 76.",
    tip: "Identify the weights before calculating. They may be percentages, quantities or group sizes."
  },
  {
    id: "advanced-average",
    title: "Advanced average applications",
    duration: "9 min",
    content: "Advanced problems combine averages with replacement, missing values, group transfers and changing group sizes. Convert every average into a total, account for additions or removals, and calculate the new average.",
    formula: "New average = New total / New count\nNew total = Old total + Added values − Removed values",
    example: "The average of 8 numbers is 15. A number 23 is added. New average = (8×15+23)/9 = 143/9.",
    tip: "Track both the sum and the count whenever the composition of a group changes."
  }
];

export const averagesQuestions = [
  {
    id: "avg01", level: "Foundation", topic: "Basic average", time: 45,
    question: "Find the average of 12, 18, 20, 25 and 25.",
    options: ["18", "19", "20", "21"],
    answer: 2,
    explanation: "Sum = 12+18+20+25+25 = 100. Average = 100/5 = 20."
  },
  {
    id: "avg02", level: "Foundation", topic: "Finding total", time: 45,
    question: "The average of 8 numbers is 15. Find their sum.",
    options: ["100", "110", "120", "130"],
    answer: 2,
    explanation: "Sum = Average × Count = 15×8 = 120."
  },
  {
    id: "avg03", level: "Foundation", topic: "Missing observation", time: 50,
    question: "The average of five numbers is 24. Four numbers are 18, 20, 25 and 27. Find the fifth number.",
    options: ["28", "30", "32", "34"],
    answer: 1,
    explanation: "Required total = 5×24 = 120. Known sum = 90. Missing number = 120−90 = 30."
  },
  {
    id: "avg04", level: "Foundation", topic: "Consecutive numbers", time: 50,
    question: "Find the average of the first 10 positive integers.",
    options: ["5", "5.5", "6", "6.5"],
    answer: 1,
    explanation: "Average = (1+10)/2 = 5.5."
  },
  {
    id: "avg05", level: "Foundation", topic: "Average change", time: 55,
    question: "The average of 6 numbers is 20. If each number increases by 4, what is the new average?",
    options: ["22", "24", "26", "28"],
    answer: 1,
    explanation: "When every observation increases by 4, the average also increases by 4. New average = 24."
  },
  {
    id: "avg06", level: "Foundation", topic: "Combined average", time: 60,
    question: "The average of 5 numbers is 12 and the average of another 5 numbers is 18. Find the combined average.",
    options: ["14", "15", "16", "17"],
    answer: 1,
    explanation: "Combined average = (5×12 + 5×18)/10 = 150/10 = 15."
  },
  {
    id: "avg07", level: "TCS NQT", topic: "Combined average", time: 75,
    question: "The average marks of 30 students is 65, while that of 20 students is 75. Find the average marks of all students.",
    options: ["67", "68", "69", "70"],
    answer: 2,
    explanation: "Combined average = (30×65 + 20×75)/50 = 3450/50 = 69."
  },
  {
    id: "avg08", level: "TCS NQT", topic: "Replacement", time: 75,
    question: "The average of 10 numbers is 45. If 36 is replaced by 56, what is the new average?",
    options: ["46", "47", "48", "49"],
    answer: 1,
    explanation: "The total increases by 56−36 = 20. Average increases by 20/10 = 2. New average = 47."
  },
  {
    id: "avg09", level: "TCS NQT", topic: "Missing value", time: 80,
    question: "The average of 7 numbers is 32. If the average of the first 6 numbers is 30, find the seventh number.",
    options: ["40", "42", "44", "46"],
    answer: 2,
    explanation: "Total of 7 numbers = 224. Total of first 6 = 180. Seventh number = 224−180 = 44."
  },
  {
    id: "avg10", level: "TCS NQT", topic: "Age average", time: 80,
    question: "The average age of 5 people is 24 years. A new person joins and the average becomes 25 years. Find the new person's age.",
    options: ["28 years", "30 years", "32 years", "35 years"],
    answer: 2,
    explanation: "Old total = 5×24 = 120. New total = 6×25 = 150. New person's age = 30 years."
  },
  {
    id: "avg11", level: "TCS NQT", topic: "Consecutive numbers", time: 75,
    question: "The average of 9 consecutive integers is 35. Find the smallest integer.",
    options: ["29", "30", "31", "32"],
    answer: 2,
    explanation: "With 9 consecutive integers, the average is the middle number, 35. The smallest is 35−4 = 31."
  },
  {
    id: "avg12", level: "TCS NQT", topic: "Average speed data", time: 85,
    question: "The average runs scored by a player in 8 innings is 45. If the player scores 81 runs in the next innings, find the new average.",
    options: ["48", "49", "50", "51"],
    answer: 1,
    explanation: "Old total = 8×45 = 360. New total = 441. New average = 441/9 = 49."
  },
  {
    id: "avg13", level: "TCS NQT", topic: "Replacement", time: 85,
    question: "The average weight of 12 people increases by 2 kg when one person weighing 50 kg is replaced. Find the weight of the new person.",
    options: ["68 kg", "70 kg", "72 kg", "74 kg"],
    answer: 4,
    explanation: "Total weight increases by 12×2 = 24 kg. New person's weight = 50+24 = 74 kg.",
  },
  {
    id: "avg14", level: "TCS NQT", topic: "Weighted average", time: 90,
    question: "A student scores 70 in a test carrying 40% weight and 80 in a test carrying 60% weight. Find the weighted average.",
    options: ["74", "75", "76", "77"],
    answer: 2,
    explanation: "Weighted average = 70×0.4 + 80×0.6 = 28+48 = 76."
  },
  {
    id: "avg15", level: "TCS NQT", topic: "Group transfer", time: 95,
    question: "The average age of 20 students is 18 years. A teacher joins the group and the average becomes 19 years. Find the teacher's age.",
    options: ["35 years", "37 years", "39 years", "41 years"],
    answer: 2,
    explanation: "Original total = 20×18 = 360. New total = 21×19 = 399. Teacher's age = 399−360 = 39."
  },
  {
    id: "avg16", level: "Advanced", topic: "Combined average", time: 110,
    question: "The average salary of 40 employees is ₹30,000. The average salary of 10 managers is ₹50,000. Find the average salary of the remaining employees.",
    options: ["₹22,000", "₹23,000", "₹24,000", "₹25,000"],
    answer: 3,
    explanation: "Total salary = 50×30,000 = ₹15,00,000. Managers' total = ₹5,00,000. Remaining total = ₹10,00,000 for 40 employees. Average = ₹25,000."
  },
  {
    id: "avg17", level: "Advanced", topic: "Replacement", time: 110,
    question: "The average of 15 observations is 28. One observation was recorded as 42 instead of 27. Find the correct average.",
    options: ["26", "27", "28", "29"],
    answer: 1,
    explanation: "Correct total decreases by 42−27 = 15. Correct average decreases by 15/15 = 1. New average = 27."
  },
  {
    id: "avg18", level: "Advanced", topic: "Average age", time: 115,
    question: "The average age of a family of 4 members is 25 years. A child is born. What will be the average age of the family after 5 years?",
    options: ["24 years", "25 years", "26 years", "27 years"],
    answer: 1,
    explanation: "Present total age = 4×25 = 100. After 5 years, the four original members add 20 years and the newborn adds 5 years. Total = 125 for 5 members. Average = 25."
  },
  {
    id: "avg19", level: "Advanced", topic: "Consecutive numbers", time: 110,
    question: "The average of 11 consecutive odd integers is 41. Find the largest integer.",
    options: ["49", "51", "53", "55"],
    answer: 1,
    explanation: "The average is the middle integer, 41. The largest is five odd-number steps above it: 41+10 = 51."
  },
  {
    id: "avg20", level: "Advanced", topic: "Combined average", time: 120,
    question: "The average marks of 25 students is 72. When 5 students leave, the average of the remaining students becomes 75. Find the average marks of the students who left.",
    options: ["54", "56", "57", "60"],
    answer: 3,
    explanation: "Original total = 25×72 = 1800. Remaining total = 20×75 = 1500. The 5 students scored 300 in total, giving an average of 60."
  },
  {
    id: "avg21", level: "Advanced", topic: "Average with addition", time: 120,
    question: "The average of 8 numbers is 24. If two numbers, 30 and 40, are added, what is the new average?",
    options: ["25", "26.2", "27", "28"],
    answer: 1,
    explanation: "Original total = 8×24 = 192. New total = 192+30+40 = 262. New average = 262/10 = 26.2. The correct option should be 26.2."
  },
  {
    id: "avg22", level: "Advanced", topic: "Average runs", time: 120,
    question: "A cricketer has an average of 48 runs after 20 innings. How many runs must the player score in the next innings to raise the average to 50?",
    options: ["80", "85", "90", "95"],
    answer: 2,
    explanation: "Current total = 20×48 = 960. Required total = 21×50 = 1050. Required score = 1050−960 = 90."
  },
  {
    id: "avg23", level: "Advanced", topic: "Weighted average", time: 125,
    question: "A shopkeeper buys 20 kg of rice at ₹40/kg and 30 kg at ₹50/kg. Find the average cost per kg.",
    options: ["₹44", "₹45", "₹46", "₹48"],
    answer: 2,
    explanation: "Total cost = 20×40 + 30×50 = ₹2300. Total quantity = 50 kg. Average = ₹2300/50 = ₹46."
  },
  {
    id: "avg24", level: "Advanced", topic: "Group replacement", time: 130,
    question: "The average age of 30 people is 24 years. Two people aged 20 and 25 leave, and two new people join. The average becomes 25 years. What is the combined age of the two new people?",
    options: ["70 years", "75 years", "80 years", "85 years"],
    answer: 1,
    explanation: "Original total = 30×24 = 720. New total = 30×25 = 750. The two departing people total 45 years. New arrivals total = 750−720+45 = 75 years."
  }
];

export const averagesModule = {
  title: "Averages",
  subject: "Quantitative Aptitude",
  description: "Master arithmetic mean, combined averages, missing values, replacement, weighted averages and age-based problems.",
  estimatedTime: "60–75 min",
  lessons: averagesLessons,
  questions: averagesQuestions,
};
