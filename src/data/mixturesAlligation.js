
export const mixturesAlligationLessons = [
  {
    id: "mixture-basics",
    title: "Understanding mixtures",
    duration: "7 min",
    content: "A mixture contains two or more substances combined in different proportions. In aptitude problems, the quantities and concentrations of the components are used to calculate the composition of the final mixture.",
    formula: "Component quantity = Total mixture × Component percentage / 100",
    example: "A 20-litre solution contains 30% alcohol. Alcohol quantity = 20 × 30/100 = 6 litres.",
    tip: "Always distinguish between the total mixture and the quantity of the individual component."
  },
  {
    id: "ratio-mixtures",
    title: "Ratios in mixtures",
    duration: "7 min",
    content: "The ratio of two substances tells us how the total quantity is divided. If milk and water are mixed in the ratio a:b, the total number of parts is a+b.",
    formula: "First component = Total × a/(a+b)\nSecond component = Total × b/(a+b)",
    example: "In 35 litres of a milk-water mixture with ratio 5:2, milk = 35 × 5/7 = 25 litres and water = 10 litres.",
    tip: "Add the ratio terms before calculating individual quantities."
  },
  {
    id: "alligation-rule",
    title: "The rule of alligation",
    duration: "8 min",
    content: "Alligation is a shortcut for finding the ratio in which two ingredients with different prices or concentrations must be mixed to obtain a desired mean value.",
    formula: "Quantity of cheaper/lower value : Quantity of dearer/higher value\n= (Higher value − Mean) : (Mean − Lower value)",
    example: "Mix ingredients costing ₹20 and ₹30 per kg to obtain a mixture worth ₹24 per kg. Ratio = (30−24):(24−20) = 6:4 = 3:2.",
    tip: "The mean value must lie between the two ingredient values."
  },
  {
    id: "weighted-concentration",
    title: "Calculating final concentration",
    duration: "7 min",
    content: "When solutions of different concentrations are mixed, the final concentration is calculated by adding the actual quantities of the relevant component and dividing by the total solution quantity.",
    formula: "Final concentration = Total solute / Total solution × 100",
    example: "Mix 20 litres of a 30% solution with 30 litres of a 50% solution. Solute = 6+15 = 21 litres. Final concentration = 21/50 × 100 = 42%.",
    tip: "Never take a simple average of concentrations unless the quantities being mixed are equal."
  },
  {
    id: "dilution",
    title: "Dilution by adding water",
    duration: "7 min",
    content: "Adding pure water increases the total quantity of a solution but does not change the amount of solute. The concentration therefore decreases.",
    formula: "Initial solute = Initial volume × Initial concentration\nFinal concentration = Solute / Final volume × 100",
    example: "A 40-litre solution contains 25% salt. Adding 10 litres of water gives 10/50 × 100 = 20% salt concentration.",
    tip: "The amount of solute remains constant when only water is added."
  },
  {
    id: "replacement-method",
    title: "Removal and replacement",
    duration: "8 min",
    content: "When some mixture is removed and replaced with another substance, the removed quantity contains the same proportions as the original mixture. Calculate the amount of each component removed before adding the replacement.",
    formula: "Component removed = Quantity removed × Original component fraction\nNew component quantity = Remaining quantity + Added quantity",
    example: "A 50-litre milk solution is pure milk. Removing 10 litres and replacing it with water leaves 40 litres of milk in 50 litres of mixture, giving 80% milk.",
    tip: "Calculate the composition of the removed portion before adding the replacement."
  },
  {
    id: "repeated-replacement",
    title: "Repeated replacement problems",
    duration: "8 min",
    content: "When a quantity is removed and replaced repeatedly, the concentration changes after every operation. For equal quantities removed and replaced, the remaining original substance follows a repeated reduction pattern.",
    formula: "Original substance remaining = Initial quantity × (1 − x/V)^n\nx = Quantity replaced each time\nV = Total mixture volume",
    example: "From a 100-litre container, 10 litres are removed and replaced with water twice. Original liquid remaining = 100 × (0.9)^2 = 81 litres.",
    tip: "Use the repeated replacement formula only when the same quantity is removed and replaced each time."
  },
  {
    id: "advanced-mixtures",
    title: "Advanced mixture applications",
    duration: "9 min",
    content: "Advanced problems combine concentration, price, replacement and multiple ingredients. Convert percentages into actual quantities, form equations for the required final mixture, and solve for the unknown quantity.",
    formula: "Final concentration = Total solute / Total mixture × 100\nFor cost mixtures: Mean cost = Total cost / Total quantity",
    example: "Mix 60 kg of rice at ₹30/kg with 40 kg at ₹45/kg. Total cost = ₹1,800+₹1,800 = ₹3,600. Mean cost = ₹36/kg.",
    tip: "Work with actual quantities and totals before simplifying the final ratio."
  }
];

export const mixturesAlligationQuestions = [
  {
    id: "ma01", level: "Foundation", topic: "Basic mixture ratio", time: 45,
    question: "Milk and water are mixed in the ratio 2:3. If the total mixture is 25 litres, how much milk is present?",
    options: ["8 litres", "10 litres", "12 litres", "15 litres"],
    answer: 1,
    explanation: "Total parts = 2+3 = 5. Milk = 25 × 2/5 = 10 litres."
  },
  {
    id: "ma02", level: "Foundation", topic: "Concentration", time: 45,
    question: "A 30-litre solution contains 20% salt. How much salt is present?",
    options: ["4 litres", "5 litres", "6 litres", "8 litres"],
    answer: 2,
    explanation: "Salt = 30 × 20/100 = 6 litres."
  },
  {
    id: "ma03", level: "Foundation", topic: "Combining solutions", time: 55,
    question: "20 litres of a 30% solution is mixed with 30 litres of a 50% solution. Find the final concentration.",
    options: ["36%", "38%", "40%", "42%"],
    answer: 3,
    explanation: "Solute = 20×0.30 + 30×0.50 = 6+15 = 21 litres. Total = 50 litres. Concentration = 21/50 × 100 = 42%."
  },
  {
    id: "ma04", level: "Foundation", topic: "Mixture ratio", time: 50,
    question: "Milk and water are mixed in the ratio 5:2. If the mixture contains 35 litres, how much milk is present?",
    options: ["20 litres", "25 litres", "28 litres", "30 litres"],
    answer: 1,
    explanation: "Total parts = 7. Milk = 35 × 5/7 = 25 litres."
  },
  {
    id: "ma05", level: "Foundation", topic: "Alligation", time: 55,
    question: "In what ratio should ingredients costing ₹40/kg and ₹60/kg be mixed to obtain a mixture costing ₹50/kg?",
    options: ["1:2", "1:1", "2:3", "3:2"],
    answer: 1,
    explanation: "Cheaper:Dearer = (60−50):(50−40) = 10:10 = 1:1."
  },
  {
    id: "ma06", level: "Foundation", topic: "Average price", time: 55,
    question: "30 kg of rice costing ₹40/kg is mixed with 20 kg costing ₹50/kg. Find the average cost per kg.",
    options: ["₹42", "₹43", "₹44", "₹45"],
    answer: 2,
    explanation: "Total cost = 30×40 + 20×50 = ₹2,200. Total quantity = 50 kg. Average = ₹2,200/50 = ₹44/kg."
  },
  {
    id: "ma07", level: "TCS NQT", topic: "Combining concentrations", time: 75,
    question: "10 litres of a 40% solution is mixed with 15 litres of a 20% solution. What is the final concentration?",
    options: ["24%", "26%", "28%", "30%"],
    answer: 2,
    explanation: "Solute = 10×0.40 + 15×0.20 = 4+3 = 7 litres. Total = 25 litres. Concentration = 28%."
  },
  {
    id: "ma08", level: "TCS NQT", topic: "Alligation", time: 75,
    question: "In what ratio should 60% and 30% solutions be mixed to obtain a 45% solution?",
    options: ["1:2", "1:1", "2:3", "3:2"],
    answer: 1,
    explanation: "Higher:Lower quantity ratio = (45−30):(60−45) = 15:15 = 1:1."
  },
  {
    id: "ma09", level: "TCS NQT", topic: "Dilution", time: 80,
    question: "A 40-litre solution contains 25% salt. How much water must be added to reduce the concentration to 20%?",
    options: ["5 litres", "8 litres", "10 litres", "12 litres"],
    answer: 2,
    explanation: "Salt quantity = 40×0.25 = 10 litres. For 20% concentration, total volume must be 10/0.20 = 50 litres. Water to add = 50−40 = 10 litres."
  },
  {
    id: "ma10", level: "TCS NQT", topic: "Replacement", time: 90,
    question: "A 40-litre mixture contains milk and water in the ratio 3:1. If 10 litres of the mixture is removed and replaced with water, what percentage of the final mixture is milk?",
    options: ["50%", "55%", "56.25%", "60%"],
    answer: 2,
    explanation: "Initial milk = 30 litres. Removing 10 litres removes 7.5 litres of milk. Milk remaining = 22.5 litres. Final volume = 40 litres. Milk percentage = 22.5/40 × 100 = 56.25%."
  },
  {
    id: "ma11", level: "TCS NQT", topic: "Replacement", time: 85,
    question: "A 50-litre container contains pure milk. If 10 litres are removed and replaced with water, what percentage of the final mixture is milk?",
    options: ["70%", "75%", "80%", "85%"],
    answer: 2,
    explanation: "Milk remaining = 50−10 = 40 litres. Total mixture = 50 litres. Milk percentage = 40/50 × 100 = 80%."
  },
  {
    id: "ma12", level: "TCS NQT", topic: "Acid solutions", time: 85,
    question: "20 litres of a 30% acid solution is mixed with 30 litres of a 50% acid solution. Find the final acid concentration.",
    options: ["38%", "40%", "42%", "45%"],
    answer: 2,
    explanation: "Acid quantity = 20×0.30 + 30×0.50 = 21 litres. Total = 50 litres. Concentration = 42%."
  },
  {
    id: "ma13", level: "TCS NQT", topic: "Alligation and price", time: 85,
    question: "Rice costing ₹20/kg and ₹30/kg is mixed to obtain a mixture costing ₹24/kg. Find the ratio of cheaper rice to dearer rice.",
    options: ["2:1", "3:2", "2:3", "3:1"],
    answer: 1,
    explanation: "Cheaper:Dearer = (30−24):(24−20) = 6:4 = 3:2."
  },
  {
    id: "ma14", level: "TCS NQT", topic: "Dilution", time: 90,
    question: "How much water must be added to 25 litres of a 40% solution to reduce its concentration to 25%?",
    options: ["10 litres", "12 litres", "15 litres", "20 litres"],
    answer: 2,
    explanation: "Solute = 25×0.40 = 10 litres. At 25%, the final volume must be 10/0.25 = 40 litres. Water added = 40−25 = 15 litres."
  },
  {
    id: "ma15", level: "TCS NQT", topic: "Replacement ratio", time: 95,
    question: "A 60-litre mixture contains milk and water in the ratio 7:5. If 12 litres of the mixture is removed and replaced with water, what is the final ratio of milk to water?",
    options: ["7:8", "3:4", "4:5", "5:7"],
    answer: 0,
    explanation: "Initial milk = 35 litres and water = 25 litres. Removing 12 litres removes 7 litres of milk and 5 litres of water. Remaining milk = 28 and water = 20. Adding 12 litres of water gives 32 litres of water. Ratio = 28:32 = 7:8."
  },
  {
    id: "ma16", level: "Advanced", topic: "Equal quantity mixtures", time: 105,
    question: "Equal quantities of 20% and 50% solutions are mixed. What is the final concentration?",
    options: ["30%", "35%", "40%", "45%"],
    answer: 1,
    explanation: "For equal quantities, the mean concentration is (20+50)/2 = 35%."
  },
  {
  id: "ma17", level: "Advanced", topic: "Replacement with solution", time: 110,
  question: "An 80-litre solution contains 25% salt. 20 litres of the solution is removed and replaced with an 80% salt solution. What is the final salt concentration?",
  options: ["35%", "37.5%", "38.75%", "40%"],
  answer: 2,
  explanation: "Initial salt = 20 litres. Removing 20 litres removes 5 litres of salt, leaving 15. Added salt = 20×0.80 = 16 litres. Final salt = 31 litres in 80 litres, giving 38.75%."
},
  {
    id: "ma18", level: "Advanced", topic: "Alligation with unknown quantity", time: 110,
    question: "40 litres of a 25% solution is mixed with some quantity of a 50% solution to obtain a 40% solution. How much of the 50% solution is required?",
    options: ["40 litres", "50 litres", "60 litres", "80 litres"],
    answer: 2,
    explanation: "Let the required quantity be x. (40×0.25 + 0.50x)/(40+x) = 0.40. Thus 10+0.5x = 16+0.4x, so x = 60 litres."
  },
  {
    id: "ma19", level: "Advanced", topic: "Alligation", time: 110,
    question: "In what ratio should ingredients costing ₹15/kg and ₹45/kg be mixed to obtain a mixture costing ₹25/kg?",
    options: ["2:1", "1:2", "3:2", "2:3"],
    answer: 0,
    explanation: "Cheaper:Dearer = (45−25):(25−15) = 20:10 = 2:1."
  },
  {
    id: "ma20", level: "Advanced", topic: "Replacement", time: 115,
    question: "A 64-litre mixture contains milk and water in the ratio 3:5. 16 litres of the mixture is removed and replaced with pure milk. Find the final milk-to-water ratio.",
    options: ["17:15", "15:17", "3:5", "5:3"],
    answer: 0,
    explanation: "Initial milk = 24 litres and water = 40 litres. Removing 16 litres removes 6 litres of milk and 10 litres of water. Remaining milk = 18 and water = 30. Adding 16 litres of milk gives 34:30 = 17:15."
  },
  {
    id: "ma21", level: "Advanced", topic: "Evaporation", time: 115,
    question: "A 50-litre salt solution contains 30% salt. How much water must evaporate to increase the concentration to 40%?",
    options: ["10 litres", "12.5 litres", "15 litres", "17.5 litres"],
    answer: 1,
    explanation: "Salt quantity = 50×0.30 = 15 litres. At 40% concentration, total volume must be 15/0.40 = 37.5 litres. Water evaporated = 50−37.5 = 12.5 litres."
  },
  {
    id: "ma22", level: "Advanced", topic: "Combining solutions", time: 120,
    question: "5 litres of an 80% solution is mixed with 15 litres of a 20% solution. Find the final concentration.",
    options: ["30%", "35%", "40%", "45%"],
    answer: 1,
    explanation: "Solute = 5×0.80 + 15×0.20 = 4+3 = 7 litres. Total = 20 litres. Concentration = 35%."
  },
  {
    id: "ma23", level: "Advanced", topic: "Average price", time: 120,
    question: "A shopkeeper mixes 60 kg of rice costing ₹30/kg with 40 kg costing ₹45/kg. Find the average cost per kg.",
    options: ["₹33", "₹35", "₹36", "₹38"],
    answer: 2,
    explanation: "Total cost = 60×30 + 40×45 = ₹3,600. Total quantity = 100 kg. Average cost = ₹36/kg."
  },
  {
    id: "ma24", level: "Advanced", topic: "Replacement ratio", time: 125,
    question: "A 100-litre mixture contains milk and water in the ratio 4:1. 20 litres of the mixture is removed and replaced with water. Find the final milk-to-water ratio.",
    options: ["16:9", "9:16", "4:5", "3:2"],
    answer: 0,
    explanation: "Initial milk = 80 litres and water = 20 litres. Removing 20 litres removes 16 litres of milk and 4 litres of water. Remaining quantities are 64 litres milk and 16 litres water. Adding 20 litres water gives 64:36 = 16:9."
  }
];

export const mixturesAlligationModule = {
  title: "Mixtures & Alligation",
  subject: "Quantitative Aptitude",
  description: "Master mixture ratios, concentrations, alligation, dilution, replacement and weighted price problems.",
  estimatedTime: "60–75 min",
  lessons: mixturesAlligationLessons,
  questions: mixturesAlligationQuestions,
};
