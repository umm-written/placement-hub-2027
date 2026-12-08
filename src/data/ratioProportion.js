export const ratioProportionLessons = [
  {
    id: "ratio-basics",
    title: "Understanding and simplifying ratios",
    duration: "7 min",
    content: "A ratio compares quantities by division. The order matters: a:b compares the first quantity with the second. Before simplifying, express both quantities in the same units. Divide both terms by their greatest common factor to obtain the simplest form.",
    formula: "a:b = a/b\nEquivalent ratio: a:b = ka:kb (k ≠ 0)",
    example: "The ratio of 24 boys to 36 girls is 24:36. Divide both terms by 12 to get 2:3.",
    tip: "Convert units first. A ratio of 2 metres to 50 centimetres is 200:50 = 4:1, not 2:50."
  },
  {
    id: "sharing-ratio",
    title: "Dividing a quantity in a given ratio",
    duration: "7 min",
    content: "To divide a total into parts in a:b, add the ratio terms to find the total number of equal units. Divide the quantity by that sum, then multiply by each ratio term.",
    formula: "First share = Total × a/(a+b)\nSecond share = Total × b/(a+b)",
    example: "Divide ₹840 in the ratio 3:4. Total units = 7; one unit = 840/7 = ₹120. Shares are ₹360 and ₹480.",
    tip: "Check that the shares add back to the original total."
  },
  {
    id: "compound-ratios",
    title: "Compound and duplicate ratios",
    duration: "7 min",
    content: "A compound ratio is formed by multiplying corresponding terms of two or more ratios. The duplicate ratio of a:b is a²:b²; the triplicate ratio is a³:b³. The sub-duplicate ratio is the square-root ratio.",
    formula: "Compound ratio of a:b and c:d = ac:bd\nDuplicate ratio of a:b = a²:b²",
    example: "The compound ratio of 2:3 and 4:5 is (2×4):(3×5) = 8:15.",
    tip: "Multiply corresponding terms, not the two terms within the same ratio."
  },
  {
    id: "proportion",
    title: "Proportion and the fourth proportional",
    duration: "7 min",
    content: "Four quantities a, b, c and d are in proportion when a:b = c:d. In a proportion, the product of the extremes equals the product of the means. This relationship helps find a missing term.",
    formula: "a:b = c:d ⇔ ad = bc\nFourth proportional d = (b×c)/a",
    example: "Find x if 4:7 = 12:x. Cross-multiplying gives 4x = 84, so x = 21.",
    tip: "Write the ratios in the same order before cross-multiplying."
  },
  {
    id: "direct-inverse",
    title: "Direct and inverse proportion",
    duration: "8 min",
    content: "Two quantities are directly proportional when they increase or decrease together at a constant rate. They are inversely proportional when one increases as the other decreases so that their product remains constant.",
    formula: "Direct proportion: y/x = constant\nInverse proportion: xy = constant",
    example: "If 5 notebooks cost ₹150, 8 notebooks cost 150×8/5 = ₹240, assuming the price per notebook is constant.",
    tip: "Ask what happens to the second quantity when the first is doubled. If it doubles, the relation may be direct; if it halves, it may be inverse."
  },
  {
    id: "continued-proportion",
    title: "Continued proportion and mean proportional",
    duration: "7 min",
    content: "Three quantities a, b and c are in continued proportion when a:b = b:c. The middle term is the mean proportional between the other two. This is useful in geometric scaling and numerical aptitude problems.",
    formula: "a:b = b:c ⇒ b² = ac\nMean proportional between a and c = √(ac)",
    example: "The mean proportional between 4 and 25 is √(4×25) = √100 = 10.",
    tip: "The mean proportional is a geometric mean, not the arithmetic average."
  },
  {
    id: "partnership",
    title: "Ratios in partnership and investments",
    duration: "8 min",
    content: "When partners invest different amounts for different periods, profit is divided in the ratio of capital multiplied by time. If all partners invest for the same duration, the ratio reduces to their capital ratio.",
    formula: "Profit-sharing ratio = (Capital₁ × Time₁):(Capital₂ × Time₂)",
    example: "A invests ₹20,000 for 12 months and B invests ₹30,000 for 8 months. Their products are 2,40,000 and 2,40,000, so they share profit equally.",
    tip: "Use the number of months each amount remains invested, especially when a partner joins or leaves during the year."
  },
  {
    id: "advanced-ratio",
    title: "Changing ratios and mixed applications",
    duration: "9 min",
    content: "A ratio may change when the same amount is added to or subtracted from both quantities, or when quantities are transferred between groups. Represent the original quantities using a common multiplier, then form an equation from the new ratio.",
    formula: "If A:B = m:n, write A = mx and B = nx.\nUse the changed quantities to form an equation for x.",
    example: "A:B = 3:5 and their total is 64. Let A = 3x and B = 5x. Then 8x = 64, so A = 24 and B = 40.",
    tip: "When a ratio changes after a transfer, track which group gains and which group loses the transferred amount."
  }
];

export const ratioProportionQuestions = [
  {
    id: "rp01", level: "Foundation", topic: "Simplifying ratios", time: 45,
    question: "Simplify the ratio 42:56.",
    options: ["2:3", "3:4", "4:5", "5:6"], answer: 1,
    explanation: "The greatest common factor of 42 and 56 is 14. Dividing both terms by 14 gives 3:4."
  },
  {
    id: "rp02", level: "Foundation", topic: "Unit conversion", time: 50,
    question: "Find the ratio of 2.5 metres to 75 centimetres in simplest form.",
    options: ["5:2", "10:3", "3:2", "25:75"], answer: 1,
    explanation: "Convert 2.5 metres to 250 cm. The ratio is 250:75. Divide by 25 to get 10:3."
  },
  {
    id: "rp03", level: "Foundation", topic: "Dividing a quantity", time: 50,
    question: "Divide ₹720 between A and B in the ratio 5:7. What is A's share?",
    options: ["₹280", "₹300", "₹320", "₹420"], answer: 1,
    explanation: "Total units = 5+7 = 12. One unit = 720/12 = ₹60. A receives 5×60 = ₹300."
  },
  {
    id: "rp04", level: "Foundation", topic: "Finding a ratio", time: 50,
    question: "The ratio of red balls to blue balls is 4:9. If there are 36 blue balls, how many red balls are there?",
    options: ["12", "14", "16", "18"], answer: 2,
    explanation: "Nine ratio units represent 36, so one unit is 4. Red balls = 4×4 = 16."
  },
  {
    id: "rp05", level: "Foundation", topic: "Proportion", time: 55,
    question: "Find x if 6:10 = x:25.",
    options: ["12", "15", "18", "20"], answer: 1,
    explanation: "6/10 = x/25. Cross-multiplying gives 10x = 150, so x = 15."
  },
  {
    id: "rp06", level: "Foundation", topic: "Direct proportion", time: 55,
    question: "If 7 pens cost ₹84, what is the cost of 12 pens at the same rate?",
    options: ["₹124", "₹132", "₹144", "₹156"], answer: 2,
    explanation: "One pen costs 84/7 = ₹12. Therefore 12 pens cost 12×12 = ₹144."
  },
  {
    id: "rp07", level: "TCS NQT", topic: "Sharing in a ratio", time: 75,
    question: "A sum of ₹1,260 is divided among P, Q and R in the ratio 2:3:4. Find Q's share.",
    options: ["₹280", "₹360", "₹420", "₹560"], answer: 2,
    explanation: "Total units = 2+3+4 = 9. One unit = 1260/9 = ₹140. Q receives 3×140 = ₹420. Correct option: ₹420.", 
  },
  {
    id: "rp08", level: "TCS NQT", topic: "Compound ratio", time: 75,
    question: "Find the compound ratio of 3:4 and 8:9.",
    options: ["2:3", "3:2", "4:3", "8:9"], answer: 0,
    explanation: "Multiply corresponding terms: (3×8):(4×9) = 24:36 = 2:3."
  },
  {
    id: "rp09", level: "TCS NQT", topic: "Inverse proportion", time: 80,
    question: "Twelve workers complete a task in 15 days. At the same rate, how many days will 20 workers take?",
    options: ["8 days", "9 days", "10 days", "12 days"], answer: 1,
    explanation: "Workers and days are inversely proportional. Required days = 12×15/20 = 9."
  },
  {
    id: "rp10", level: "TCS NQT", topic: "Age ratio", time: 80,
    question: "The present ages of A and B are in the ratio 4:5. If their total age is 45 years, what is B's age?",
    options: ["20 years", "25 years", "28 years", "30 years"], answer: 1,
    explanation: "Total units = 9, so one unit = 45/9 = 5. B's age = 5×5 = 25 years."
  },
  {
    id: "rp11", level: "TCS NQT", topic: "Fourth proportional", time: 80,
    question: "Find the fourth proportional to 6, 9 and 14.",
    options: ["18", "20", "21", "24"], answer: 2,
    explanation: "Let 6:9 = 14:x. Then 6x = 9×14 = 126, so x = 21."
  },
  {
    id: "rp12", level: "TCS NQT", topic: "Partnership", time: 90,
    question: "A invests ₹15,000 for 12 months and B invests ₹20,000 for 9 months. In what ratio should they divide the profit?",
    options: ["2:3", "1:1", "3:4", "4:5"], answer: 1,
    explanation: "Profit ratio = 15000×12 : 20000×9 = 180000:180000 = 1:1."
  },
  {
    id: "rp13", level: "TCS NQT", topic: "Changing ratio", time: 90,
    question: "A and B have money in the ratio 3:5. If their total is ₹640, how much money does B have?",
    options: ["₹240", "₹320", "₹400", "₹480"], answer: 2,
    explanation: "Total units = 8, so one unit = 640/8 = ₹80. B has 5×80 = ₹400."
  },
  {
    id: "rp14", level: "TCS NQT", topic: "Mean proportional", time: 85,
    question: "Find the mean proportional between 9 and 16.",
    options: ["10", "11", "12", "13"], answer: 2,
    explanation: "Mean proportional = √(9×16) = √144 = 12."
  },
  {
    id: "rp15", level: "TCS NQT", topic: "Mixture ratio", time: 95,
    question: "Milk and water are mixed in the ratio 5:3. If the mixture contains 40 litres, how much water is present?",
    options: ["12 L", "15 L", "20 L", "25 L"], answer: 1,
    explanation: "Total units = 8. Water is 3/8 of 40 = 15 litres."
  },
  {
    id: "rp16", level: "Advanced", topic: "Ratio after transfer", time: 110,
    question: "A and B have amounts in the ratio 5:7. If ₹12 is transferred from B to A, their amounts become equal. What was their total amount?",
    options: ["₹120", "₹132", "₹144", "₹156"], answer: 2,
    explanation: "Let amounts be 5x and 7x. After transfer: 5x+12 = 7x−12, so 2x=24 and x=12. Total = 12x = ₹144."
  },
  {
    id: "rp17", level: "Advanced", topic: "Partnership with time", time: 110,
    question: "A starts a business with ₹40,000. After 4 months, B joins with ₹60,000. At the end of 12 months, what is the profit-sharing ratio A:B?",
    options: ["1:1", "2:3", "3:4", "4:5"], answer: 0,
    explanation: "A's capital-time = 40000×12 = 480000. B invests for 8 months: 60000×8 = 480000. Ratio = 1:1. Correct option: 1:1."
  },
  {
    id: "rp18", level: "Advanced", topic: "Combined ratio", time: 110,
    question: "If A:B = 2:3 and B:C = 4:5, find A:B:C.",
    options: ["8:12:15", "2:4:5", "6:9:10", "8:9:15"], answer: 0,
    explanation: "Make B equal: multiply 2:3 by 4 to get 8:12, and 4:5 by 3 to get 12:15. Therefore A:B:C = 8:12:15."
  },
  {
    id: "rp19", level: "Advanced", topic: "Inverse proportion", time: 115,
    question: "A vehicle takes 6 hours to cover a journey at 50 km/h. How long will it take at 75 km/h, assuming the distance is unchanged?",
    options: ["3 hours", "4 hours", "4.5 hours", "5 hours"], answer: 1,
    explanation: "For a fixed distance, time is inversely proportional to speed. New time = 6×50/75 = 4 hours."
  },
  {
    id: "rp20", level: "Advanced", topic: "Age ratio change", time: 120,
    question: "The present ages of A and B are in the ratio 5:7. After 6 years, their ages will be in the ratio 3:4. Find A's present age.",
    options: ["20 years", "24 years", "30 years", "35 years"], answer: 2,
    explanation: "Let ages be 5x and 7x. (5x+6)/(7x+6)=3/4 gives 20x+24=21x+18, so x=6. A's age is 5x=30 years."
  },
  {
    id: "rp21", level: "Advanced", topic: "Mixture and replacement", time: 125,
    question: "A 40-litre mixture contains milk and water in the ratio 7:3. How much water must be added to make the ratio 7:5?",
    options: ["6 L", "8 L", "10 L", "12 L"], answer: 1,
    explanation: "Milk = 40×7/10 = 28 L and water = 12 L. For a 7:5 ratio, 28 L milk requires 20 L water. Add 8 L."
  },
  {
    id: "rp22", level: "Advanced", topic: "Direct and inverse variation", time: 120,
    question: "If x varies directly as y and inversely as z, and x=12 when y=8 and z=4, find x when y=10 and z=5.",
    options: ["10", "12", "15", "18"], answer: 1,
    explanation: "x = k(y/z). From 12 = k(8/4), k=6. New x = 6(10/5) = 12."
  },
  {
    id: "rp23", level: "Advanced", topic: "Ratio with a fixed difference", time: 120,
    question: "Two numbers are in the ratio 7:11. Their difference is 36. Find the smaller number.",
    options: ["54", "63", "72", "81"], answer: 1,
    explanation: "The difference is 4 units, so one unit = 36/4 = 9. The smaller number is 7×9 = 63."
  },
  {
    id: "rp24", level: "Advanced", topic: "Partnership profit", time: 130,
    question: "A and B invest in the ratio 3:4 for the same period. If the total profit is ₹28,000, how much does B receive?",
    options: ["₹12,000", "₹14,000", "₹16,000", "₹18,000"], answer: 2,
    explanation: "B receives 4/7 of the profit: 28000×4/7 = ₹16,000."
  }
];

export const ratioProportionModule = {
  title: "Ratio & Proportion",
  subject: "Quantitative Aptitude",
  description: "Build confidence with ratios, proportions, variation, partnership and multi-step TCS NQT-style problems.",
  estimatedTime: "60–75 min",
  lessons: ratioProportionLessons,
  questions: ratioProportionQuestions,
};
