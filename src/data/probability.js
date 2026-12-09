
export const probabilityLessons = [
  {
    id: "probability-basics",
    title: "Introduction to probability",
    duration: "7 min",
    content:
      "Probability measures how likely an event is to occur. It ranges from 0 to 1. A probability of 0 means an event is impossible, while a probability of 1 means it is certain. When all outcomes are equally likely, probability is the ratio of favourable outcomes to total possible outcomes.",
    formula:
      "P(E) = Number of favourable outcomes / Total number of equally likely outcomes\n0 ≤ P(E) ≤ 1",
    example:
      "A fair die has 6 equally likely outcomes. The probability of getting a 4 is 1/6.",
    tip: "Count the favourable outcomes and divide by the total outcomes."
  },
  {
    id: "sample-space-events",
    title: "Sample space and events",
    duration: "8 min",
    content:
      "A sample space is the set of all possible outcomes of an experiment. An event is a subset of the sample space. For example, when rolling a die, the sample space is {1,2,3,4,5,6}. The event of getting an even number is {2,4,6}.",
    formula:
      "P(E) = n(E) / n(S)\nS = Sample space\nE = Event",
    example:
      "When a coin is tossed, the sample space is {H,T}. The event of getting a head has one favourable outcome out of two, so its probability is 1/2.",
    tip: "Write down the sample space when the experiment has a small number of outcomes."
  },
  {
    id: "complementary-probability",
    title: "Complementary probability",
    duration: "7 min",
    content:
      "The complement of an event consists of all outcomes in which that event does not occur. An event and its complement together cover the entire sample space. This is useful when calculating the probability of at least one occurrence.",
    formula:
      "P(not E) = 1 − P(E)\nP(E) + P(not E) = 1",
    example:
      "The probability of getting a 6 on a fair die is 1/6. The probability of not getting a 6 is 1−1/6 = 5/6.",
    tip: "For 'at least one' questions, calculating one minus the probability of none is often easier."
  },
  {
    id: "addition-rule",
    title: "Addition rule of probability",
    duration: "8 min",
    content:
      "The addition rule calculates the probability that event A or event B occurs. If the events are mutually exclusive, they cannot happen together, so their probabilities can simply be added. For events that can overlap, subtract the probability of their intersection.",
    formula:
      "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)\nIf A and B are mutually exclusive:\nP(A ∪ B) = P(A) + P(B)",
    example:
      "A card is drawn from a standard deck. The probability of getting a king or a queen is 4/52 + 4/52 = 8/52 = 2/13. These events cannot occur together in a single draw.",
    tip: "Do not add probabilities without checking whether the events overlap."
  },
  {
    id: "multiplication-rule",
    title: "Multiplication rule and independent events",
    duration: "8 min",
    content:
      "The multiplication rule calculates the probability that two events both occur. For independent events, the occurrence of one does not affect the probability of the other. For dependent events, use conditional probability for the second event.",
    formula:
      "P(A ∩ B) = P(A) × P(B|A)\nFor independent events:\nP(A ∩ B) = P(A) × P(B)",
    example:
      "Two fair coins are tossed. The probability of getting heads on both is 1/2 × 1/2 = 1/4.",
    tip: "Use multiplication for 'and' situations, but check whether the events are independent."
  },
  {
    id: "conditional-probability",
    title: "Conditional probability",
    duration: "8 min",
    content:
      "Conditional probability is the probability of an event occurring when another event is already known to have occurred. The given condition changes the relevant sample space. For dependent selections, the number of remaining outcomes may change after the first selection.",
    formula:
      "P(A|B) = P(A ∩ B) / P(B), where P(B) > 0",
    example:
      "A card is drawn from a standard deck. Given that it is a face card, the probability that it is a king is 4/12 = 1/3 because there are 12 face cards and 4 kings.",
    tip: "When a condition is given, restrict your sample space to outcomes satisfying that condition."
  },
  {
    id: "dice-coins-cards",
    title: "Probability with dice, coins and cards",
    duration: "9 min",
    content:
      "Dice, coins and playing cards are common aptitude question settings. A fair die has six outcomes, a fair coin has two outcomes, and a standard deck has 52 cards with four suits of 13 cards each. A standard deck contains 4 kings, 4 queens, 4 jacks and 12 face cards.",
    formula:
      "One fair die: 6 outcomes\nTwo fair dice: 6 × 6 = 36 outcomes\nOne fair coin: 2 outcomes\nTwo fair coins: 2 × 2 = 4 outcomes\nStandard deck: 52 cards",
    example:
      "When two fair dice are rolled, the probability of getting a sum of 7 is 6/36 = 1/6. The favourable pairs are (1,6), (2,5), (3,4), (4,3), (5,2) and (6,1).",
    tip: "For two dice, treat outcomes such as (2,5) and (5,2) as different outcomes."
  },
  {
    id: "advanced-probability",
    title: "Advanced probability problems",
    duration: "9 min",
    content:
      "Advanced probability questions combine multiple events, restrictions and complementary counting. Identify the sample space, determine whether events are independent or dependent, and choose the appropriate addition, multiplication or conditional probability rule.",
    formula:
      "At least one occurrence = 1 − P(none)\nFor independent events:\nP(A and B) = P(A) × P(B)\nFor mutually exclusive events:\nP(A or B) = P(A) + P(B)",
    example:
      "Three fair coins are tossed. The probability of getting at least one head is 1−P(no heads) = 1−(1/2)³ = 7/8.",
    tip: "Use the complement when the unwanted outcome is easier to calculate."
  }
];

export const probabilityQuestions = [
  // FOUNDATION
  {
    id: "pr01",
    level: "Foundation",
    topic: "Basic probability",
    time: 45,
    question: "A fair coin is tossed once. What is the probability of getting a head?",
    options: ["0", "1/4", "1/2", "1"],
    answer: 2,
    explanation:
      "There are 2 equally likely outcomes, H and T. One is favourable, so the probability is 1/2."
  },
  {
    id: "pr02",
    level: "Foundation",
    topic: "Dice probability",
    time: 45,
    question: "A fair die is rolled once. What is the probability of getting a 5?",
    options: ["1/2", "1/3", "1/5", "1/6"],
    answer: 3,
    explanation:
      "Only one outcome out of the six equally likely outcomes is 5. Probability = 1/6."
  },
  {
    id: "pr03",
    level: "Foundation",
    topic: "Dice probability",
    time: 45,
    question: "A fair die is rolled once. What is the probability of getting an even number?",
    options: ["1/6", "1/3", "1/2", "2/3"],
    answer: 2,
    explanation:
      "The even outcomes are 2, 4 and 6. Probability = 3/6 = 1/2."
  },
  {
    id: "pr04",
    level: "Foundation",
    topic: "Complementary probability",
    time: 50,
    question: "A fair die is rolled once. What is the probability of not getting a 3?",
    options: ["1/6", "1/3", "2/3", "5/6"],
    answer: 3,
    explanation:
      "Five outcomes are not 3. Probability = 5/6."
  },
  {
    id: "pr05",
    level: "Foundation",
    topic: "Coin probability",
    time: 50,
    question: "Two fair coins are tossed together. What is the probability of getting exactly one head?",
    options: ["1/4", "1/2", "3/4", "1"],
    answer: 1,
    explanation:
      "The sample space is HH, HT, TH and TT. Exactly one head occurs in HT and TH, so probability = 2/4 = 1/2."
  },
  {
    id: "pr06",
    level: "Foundation",
    topic: "Card probability",
    time: 50,
    question: "One card is drawn from a standard 52-card deck. What is the probability of drawing an ace?",
    options: ["1/4", "1/13", "1/26", "4/13"],
    answer: 1,
    explanation:
      "There are 4 aces in 52 cards. Probability = 4/52 = 1/13."
  },
  {
    id: "pr07",
    level: "Foundation",
    topic: "Basic probability",
    time: 55,
    question: "A bag contains 3 red balls and 2 blue balls. One ball is selected at random. What is the probability of selecting a red ball?",
    options: ["2/5", "1/2", "3/5", "4/5"],
    answer: 2,
    explanation:
      "There are 3 red balls among 5 total balls. Probability = 3/5."
  },
  {
    id: "pr08",
    level: "Foundation",
    topic: "Sample space",
    time: 55,
    question: "A fair die is rolled once. What is the probability of getting a number greater than 4?",
    options: ["1/6", "1/3", "1/2", "2/3"],
    answer: 1,
    explanation:
      "The favourable outcomes are 5 and 6. Probability = 2/6 = 1/3."
  },

  // TCS NQT
  {
    id: "pr09",
    level: "TCS NQT",
    topic: "Two-dice probability",
    time: 70,
    question: "Two fair dice are rolled together. What is the probability that their sum is 8?",
    options: ["1/6", "5/36", "1/9", "7/36"],
    answer: 1,
    explanation:
      "The favourable pairs are (2,6), (3,5), (4,4), (5,3) and (6,2). Probability = 5/36."
  },
  {
    id: "pr10",
    level: "TCS NQT",
    topic: "Card probability",
    time: 75,
    question: "One card is drawn from a standard deck. What is the probability of drawing a king or a queen?",
    options: ["1/13", "2/13", "3/13", "4/13"],
    answer: 1,
    explanation:
      "There are 4 kings and 4 queens, giving 8 favourable cards. Probability = 8/52 = 2/13."
  },
  {
    id: "pr11",
    level: "TCS NQT",
    topic: "Independent events",
    time: 75,
    question: "Two fair coins are tossed. What is the probability of getting two tails?",
    options: ["1/2", "1/3", "1/4", "1/8"],
    answer: 2,
    explanation:
      "The probability of tails on each coin is 1/2. The tosses are independent, so the probability is 1/2 × 1/2 = 1/4."
  },
  {
    id: "pr12",
    level: "TCS NQT",
    topic: "Complementary probability",
    time: 80,
    question: "Three fair coins are tossed together. What is the probability of getting at least one head?",
    options: ["1/8", "3/8", "5/8", "7/8"],
    answer: 3,
    explanation:
      "The probability of getting no heads is the probability of three tails = 1/8. Therefore, probability of at least one head = 1−1/8 = 7/8."
  },
  {
    id: "pr13",
    level: "TCS NQT",
    topic: "Conditional probability",
    time: 80,
    question: "A card is drawn from a standard deck. Given that it is a face card, what is the probability that it is a king?",
    options: ["1/4", "1/3", "1/2", "2/3"],
    answer: 1,
    explanation:
      "There are 12 face cards: 4 kings, 4 queens and 4 jacks. Probability of a king given a face card = 4/12 = 1/3."
  },
  {
    id: "pr14",
    level: "TCS NQT",
    topic: "Without replacement",
    time: 80,
    question: "A bag contains 5 red and 3 blue balls. Two balls are drawn one after another without replacement. What is the probability that both are red?",
    options: ["5/14", "5/16", "3/8", "1/2"],
    answer: 0,
    explanation:
      "Probability = 5/8 × 4/7 = 20/56 = 5/14."
  },
  {
    id: "pr15",
    level: "TCS NQT",
    topic: "Two-dice probability",
    time: 85,
    question: "Two fair dice are rolled together. What is the probability that the sum is 7 or 11?",
    options: ["1/6", "2/9", "1/4", "1/3"],
    answer: 1,
    explanation:
      "There are 6 outcomes giving a sum of 7 and 2 outcomes giving a sum of 11. Probability = 8/36 = 2/9."
  },
  {
    id: "pr16",
    level: "TCS NQT",
    topic: "Addition rule",
    time: 85,
    question: "One card is drawn from a standard deck. What is the probability of drawing a heart or a king?",
    options: ["4/13", "5/13", "6/13", "1/2"],
    answer: 0,
    explanation:
      "There are 13 hearts and 4 kings. The king of hearts is counted in both groups, so favourable cards = 13+4−1 = 16. Probability = 16/52 = 4/13."
  },

  // ADVANCED
  {
    id: "pr17",
    level: "Advanced",
    topic: "Without replacement",
    time: 100,
    question: "A bag contains 4 red, 5 blue and 3 green balls. Two balls are drawn without replacement. What is the probability that both are of the same colour?",
    options: ["19/66", "1/3", "7/22", "5/11"],
    answer: 0,
    explanation:
      "Favourable pairs = C(4,2)+C(5,2)+C(3,2) = 6+10+3 = 19. Total pairs = C(12,2) = 66. Probability = 19/66."
  },
  {
    id: "pr18",
    level: "Advanced",
    topic: "Conditional probability",
    time: 105,
    question: "Two fair dice are rolled. Given that the first die shows 3, what is the probability that the sum is 8?",
    options: ["1/6", "1/3", "1/2", "2/3"],
    answer: 0,
    explanation:
      "With the first die fixed at 3, the second die must show 5. There is 1 favourable outcome among 6 possible outcomes, so probability = 1/6."
  },
  {
    id: "pr19",
    level: "Advanced",
    topic: "Independent events",
    time: 105,
    question: "The probability that A solves a problem is 2/3, and the probability that B solves it is 3/4. Assuming their attempts are independent, what is the probability that both solve it?",
    options: ["1/2", "5/12", "7/12", "3/4"],
    answer: 0,
    explanation:
      "For independent events, multiply the probabilities: 2/3 × 3/4 = 6/12 = 1/2."
  },
  {
    id: "pr20",
    level: "Advanced",
    topic: "Complementary probability",
    time: 110,
    question: "The probability that a machine produces a defective item is 1/10. If 3 items are selected independently, what is the probability that at least one is defective?",
    options: ["27/100", "271/1000", "343/1000", "729/1000"],
    answer: 1,
    explanation:
      "Probability that one item is not defective = 9/10. Probability that all 3 are not defective = (9/10)³ = 729/1000. Required probability = 1−729/1000 = 271/1000."
  },
  {
    id: "pr21",
    level: "Advanced",
    topic: "Without replacement",
    time: 110,
    question: "A box contains 6 white and 4 black balls. Three balls are drawn without replacement. What is the probability that all three are white?",
    options: ["1/6", "1/5", "1/4", "1/3"],
    answer: 0,
    explanation:
      "Probability = 6/10 × 5/9 × 4/8 = 120/720 = 1/6."
  },
  {
    id: "pr22",
    level: "Advanced",
    topic: "Addition rule",
    time: 115,
    question: "A number is selected at random from 1 to 20. What is the probability that it is divisible by 2 or 3?",
    options: ["1/2", "3/5", "13/20", "7/10"],
    answer: 2,
    explanation:
      "Multiples of 2: 10. Multiples of 3: 6. Multiples of both, meaning multiples of 6: 3. Favourable numbers = 10+6−3 = 13. Probability = 13/20."
  },
  {
    id: "pr23",
    level: "Advanced",
    topic: "Two-dice probability",
    time: 115,
    question: "Two fair dice are rolled. What is the probability that the product of the two numbers is even?",
    options: ["1/4", "1/2", "3/4", "5/6"],
    answer: 2,
    explanation:
      "The product is odd only when both dice show odd numbers. Probability of both odd = 3/6 × 3/6 = 1/4. Therefore, probability of an even product = 1−1/4 = 3/4."
  },
  {
    id: "pr24",
    level: "Advanced",
    topic: "Conditional probability",
    time: 120,
    question: "A bag contains 3 red and 2 blue balls. Two balls are drawn without replacement. Given that at least one ball is red, what is the probability that both balls are red?",
    options: ["1/5", "1/3", "1/2", "3/5"],
    answer: 1,
    explanation:
      "Total pairs = C(5,2) = 10. Pairs with at least one red = 10−C(2,2) = 9. Pairs with both red = C(3,2) = 3. Required conditional probability = 3/9 = 1/3."
  }
];

export const probabilityModule = {
  title: "Probability",
  subject: "Quantitative Aptitude",
  description:
    "Master probability fundamentals, sample spaces, dice, coins, cards, conditional probability and multi-event problems.",
  estimatedTime: "2–3 hours",
  lessons: probabilityLessons,
  questions: probabilityQuestions
};
