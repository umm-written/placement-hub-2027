
export const agesLessons = [
  {
    id: "age-basics",
    title: "Understanding age problems",
    duration: "7 min",
    content:
      "Age problems involve relationships between the ages of two or more people. The most important rule is that everyone's age increases by the same amount over time. If a person is x years old now, their age after n years is x+n and their age n years ago was x−n.",
    formula:
      "Present age = x\nAge after n years = x + n\nAge n years ago = x − n",
    example:
      "Riya is 18 years old. After 5 years, she will be 18+5 = 23 years old. Five years ago, she was 18−5 = 13 years old.",
    tip: "Always identify whether the question refers to present, past or future ages."
  },
  {
    id: "age-difference",
    title: "Age difference",
    duration: "7 min",
    content:
      "The difference between the ages of two people remains constant over time. If one person is 8 years older than another today, the same difference will exist after 10 years and also existed 10 years ago.",
    formula:
      "Age difference = Older person's age − Younger person's age\nThe age difference remains constant.",
    example:
      "A father is 42 and his son is 14. Their age difference is 28 years. After 10 years, they will be 52 and 24, and the difference will still be 28.",
    tip: "When only the age difference is involved, adding or subtracting the same number of years does not change it."
  },
  {
    id: "age-ratios",
    title: "Age ratios",
    duration: "8 min",
    content:
      "When ages are given in a ratio, represent them using a common variable. If two ages are in the ratio 3:5, their ages can be written as 3x and 5x. Use any additional information to calculate x.",
    formula:
      "If ages are in the ratio a:b:\nFirst age = ax\nSecond age = bx",
    example:
      "The ages of A and B are in the ratio 2:3. If their total age is 40, then 2x+3x=40. Thus x=8 and their ages are 16 and 24.",
    tip: "A ratio alone does not determine actual ages. You need another condition."
  },
  {
    id: "past-age-problems",
    title: "Problems involving past ages",
    duration: "8 min",
    content:
      "For past-age problems, subtract the number of years from each person's present age. If a person's current age is x, their age 5 years ago was x−5. Form equations using the relationship described in the question.",
    formula:
      "Age n years ago = Present age − n",
    example:
      "A father is currently three times as old as his son. Five years ago, the father was four times as old as the son. Let their current ages be F and S. Then F=3S and F−5=4(S−5). Solving gives S=15 and F=45.",
    tip: "Apply the time shift to both people before forming the ratio."
  },
  {
    id: "future-age-problems",
    title: "Problems involving future ages",
    duration: "8 min",
    content:
      "Future-age questions use the same method as past-age questions, except that the number of years is added to every person's present age. Carefully translate the future relationship into an equation.",
    formula:
      "Age after n years = Present age + n",
    example:
      "A mother is currently twice as old as her daughter. After 10 years, their ages will total 70. Let the daughter's current age be x. The mother's age is 2x. Then (x+10)+(2x+10)=70. Thus x=50/3.",
    tip: "Do not add the years to only one person's age. Everyone moves forward through time."
  },
  {
    id: "average-age-problems",
    title: "Average age problems",
    duration: "8 min",
    content:
      "Average age is calculated by dividing the total of all ages by the number of people. When a person joins or leaves a group, calculate the change in the total age to solve the problem.",
    formula:
      "Average age = Total age / Number of people\nTotal age = Average age × Number of people",
    example:
      "The average age of 5 people is 24 years. Their total age is 5×24 = 120 years. If a sixth person aged 30 joins, the new average is 150/6 = 25 years.",
    tip: "Convert averages into total ages before solving joining or leaving questions."
  },
  {
    id: "advanced-age-problems",
    title: "Advanced age-based problems",
    duration: "9 min",
    content:
      "Advanced questions combine age ratios, differences, averages and multiple time periods. Assign variables to present ages, write each past or future age carefully, and form equations from the given conditions.",
    formula:
      "If present ages are x and y:\nAfter n years: x+n and y+n\nn years ago: x−n and y−n\nAge difference: |x−y|",
    example:
      "A is twice as old as B. Eight years ago, A was three times as old as B. Let their present ages be A and B. A=2B and A−8=3(B−8). Solving gives B=16 and A=32.",
    tip: "Check your calculated ages against every condition, including the past or future relationship."
  }
];

export const agesQuestions = [
  // FOUNDATION
  {
    id: "ag01",
    level: "Foundation",
    topic: "Present and future ages",
    time: 45,
    question: "A person is 24 years old. What will be their age after 8 years?",
    options: ["28 years", "30 years", "32 years", "34 years"],
    answer: 2,
    explanation:
      "Future age = 24+8 = 32 years."
  },
  {
    id: "ag02",
    level: "Foundation",
    topic: "Past ages",
    time: 45,
    question: "Rahul is currently 30 years old. How old was he 7 years ago?",
    options: ["21 years", "22 years", "23 years", "24 years"],
    answer: 2,
    explanation:
      "Past age = 30−7 = 23 years."
  },
  {
    id: "ag03",
    level: "Foundation",
    topic: "Age difference",
    time: 45,
    question: "A is 35 years old and B is 22 years old. What is their age difference?",
    options: ["11 years", "12 years", "13 years", "15 years"],
    answer: 2,
    explanation:
      "Age difference = 35−22 = 13 years."
  },
  {
    id: "ag04",
    level: "Foundation",
    topic: "Age ratios",
    time: 50,
    question: "The ages of A and B are in the ratio 2:3. If A is 20 years old, how old is B?",
    options: ["25 years", "28 years", "30 years", "35 years"],
    answer: 2,
    explanation:
      "Two ratio parts equal 20, so one part is 10. B's age = 3×10 = 30 years."
  },
  {
    id: "ag05",
    level: "Foundation",
    topic: "Age difference",
    time: 50,
    question: "A father is 40 years old and his son is 12 years old. What will be their age difference after 6 years?",
    options: ["22 years", "26 years", "28 years", "34 years"],
    answer: 2,
    explanation:
      "Their age difference remains constant: 40−12 = 28 years."
  },
  {
    id: "ag06",
    level: "Foundation",
    topic: "Age ratios",
    time: 50,
    question: "The present ages of two people are in the ratio 3:5. If their total age is 40 years, find the younger person's age.",
    options: ["12 years", "15 years", "18 years", "25 years"],
    answer: 1,
    explanation:
      "Total parts = 3+5 = 8. One part = 40/8 = 5. Younger age = 3×5 = 15 years."
  },
  {
    id: "ag07",
    level: "Foundation",
    topic: "Average age",
    time: 55,
    question: "The average age of 4 people is 25 years. What is their total age?",
    options: ["75 years", "90 years", "100 years", "125 years"],
    answer: 2,
    explanation:
      "Total age = Average × Number of people = 25×4 = 100 years."
  },
  {
    id: "ag08",
    level: "Foundation",
    topic: "Age equations",
    time: 55,
    question: "A person's age is 5 years more than twice the age of their child. If the child is 10 years old, find the person's age.",
    options: ["20 years", "25 years", "30 years", "35 years"],
    answer: 1,
    explanation:
      "Person's age = 2×10+5 = 25 years."
  },

  // TCS NQT
  {
    id: "ag09",
    level: "TCS NQT",
    topic: "Age ratios",
    time: 70,
    question: "The present ages of A and B are in the ratio 4:5. After 6 years, their ages will total 54 years. Find A's present age.",
    options: ["16 years", "18 years", "20 years", "24 years"],
    answer: 1,
    explanation:
      "Let their present ages be 4x and 5x. Then 4x+6+5x+6=54. Thus 9x=42, x=14/3. A's age = 56/3 years."
  },
  {
    id: "ag10",
    level: "TCS NQT",
    topic: "Past age ratios",
    time: 75,
    question: "A father is currently 40 years old and his son is 10 years old. What was the ratio of their ages 5 years ago?",
    options: ["5:1", "7:1", "3:1", "4:1"],
    answer: 1,
    explanation:
      "Five years ago, their ages were 35 and 5. The ratio 35:5 simplifies to 7:1."
  },
  {
    id: "ag11",
    level: "TCS NQT",
    topic: "Future age ratios",
    time: 75,
    question: "A is 20 years old and B is 30 years old. After how many years will their ages be in the ratio 3:4?",
    options: ["5 years", "8 years", "10 years", "15 years"],
    answer: 2,
    explanation:
      "Let the number of years be x. (20+x)/(30+x)=3/4. Therefore, 80+4x=90+3x, so x=10."
  },
  {
    id: "ag12",
    level: "TCS NQT",
    topic: "Age difference",
    time: 80,
    question: "A mother is 3 times as old as her daughter. Their total age is 48 years. Find the daughter's age.",
    options: ["10 years", "12 years", "14 years", "16 years"],
    answer: 1,
    explanation:
      "Let the daughter's age be x. Mother's age is 3x. Thus 4x=48, giving x=12 years."
  },
  {
    id: "ag13",
    level: "TCS NQT",
    topic: "Past age problems",
    time: 80,
    question: "A father is 4 times as old as his son. Five years ago, he was 7 times as old as his son. Find the son's present age.",
    options: ["8 years", "10 years", "12 years", "15 years"],
    answer: 1,
    explanation:
      "Let the son's age be x and father's age be 4x. Five years ago: 4x−5=7(x−5). Thus 3x=30 and x=10."
  },
  {
    id: "ag14",
    level: "TCS NQT",
    topic: "Average age",
    time: 80,
    question: "The average age of 5 people is 28 years. If a person aged 38 joins them, what is the new average age?",
    options: ["28 years", "29 years", "29 years and 2 months", "30 years"],
    answer: 2,
    explanation:
      "Original total = 5×28 = 140. New total = 178. New average = 178/6 = 29⅔ years, or 29 years and 8 months."
  },
  {
    id: "ag15",
    level: "TCS NQT",
    topic: "Age equations",
    time: 85,
    question: "The sum of the ages of a father and son is 60 years. The father is 4 times as old as the son. Find the father's age.",
    options: ["40 years", "42 years", "48 years", "50 years"],
    answer: 2,
    explanation:
      "Let the son's age be x. Then 4x+x=60, so x=12. Father's age = 4×12 = 48 years."
  },
  {
    id: "ag16",
    level: "TCS NQT",
    topic: "Future age problems",
    time: 85,
    question: "A is twice as old as B. After 10 years, their total age will be 50 years. Find B's present age.",
    options: ["8 years", "10 years", "12 years", "15 years"],
    answer: 1,
    explanation:
      "Let B's age be x and A's age be 2x. After 10 years: (x+10)+(2x+10)=50. Therefore, 3x=30 and x=10."
  },

  // ADVANCED
  {
    id: "ag17",
    level: "Advanced",
    topic: "Past age ratios",
    time: 100,
    question: "A is twice as old as B. Eight years ago, A was three times as old as B. Find A's present age.",
    options: ["24 years", "28 years", "32 years", "36 years"],
    answer: 2,
    explanation:
      "Let B's present age be x and A's be 2x. Then 2x−8=3(x−8). Solving gives x=16, so A=32 years."
  },
  {
    id: "ag18",
    level: "Advanced",
    topic: "Future age ratios",
    time: 105,
    question: "The present ages of A and B are in the ratio 5:7. After 8 years, their ages will be in the ratio 3:4. Find A's present age.",
    options: ["30 years", "35 years", "40 years", "45 years"],
    answer: 2,
    explanation:
      "Let their ages be 5x and 7x. Then (5x+8)/(7x+8)=3/4. Thus 20x+32=21x+24, so x=8. A's age = 40 years."
  },
  {
    id: "ag19",
    level: "Advanced",
    topic: "Age difference",
    time: 105,
    question: "A father is 30 years older than his son. After 5 years, the father's age will be twice the son's age. Find the son's present age.",
    options: ["20 years", "25 years", "30 years", "35 years"],
    answer: 1,
    explanation:
      "Let the son's age be x and father's age be x+30. Then x+35=2(x+5). Solving gives x=25 years."
  },
  {
    id: "ag20",
    level: "Advanced",
    topic: "Age ratios",
    time: 105,
    question: "The present ages of A and B are in the ratio 3:4. Six years ago, their ages were in the ratio 2:3. Find A's present age.",
    options: ["12 years", "15 years", "18 years", "24 years"],
    answer: 2,
    explanation:
      "Let their ages be 3x and 4x. Then (3x−6)/(4x−6)=2/3. Therefore, 9x−18=8x−12, giving x=6. A's age = 18 years."
  },
  {
    id: "ag21",
    level: "Advanced",
    topic: "Average age",
    time: 110,
    question: "The average age of 6 people is 24 years. One person aged 30 leaves and another person joins. The new average becomes 23 years. Find the age of the new person.",
    options: ["20 years", "22 years", "24 years", "26 years"],
    answer: 2,
    explanation:
      "Original total = 6×24 = 144. New total = 6×23 = 138. New person's age = 138−(144−30) = 24 years."
  },
  {
    id: "ag22",
    level: "Advanced",
    topic: "Age equations",
    time: 110,
    question: "The sum of the ages of three siblings is 48 years. Their ages are consecutive even numbers. Find the youngest sibling's age.",
    options: ["12 years", "14 years", "16 years", "18 years"],
    answer: 1,
    explanation:
      "Let their ages be x, x+2 and x+4. Then 3x+6=45, so x=13. This does not give an even integer, so the given conditions are inconsistent."
  },
  {
    id: "ag23",
    level: "Advanced",
    topic: "Past and future ages",
    time: 115,
    question: "A person is 24 years old and another person is 36 years old. How many years ago was the older person's age twice the younger person's age?",
    options: ["10 years", "12 years", "14 years", "16 years"],
    answer: 1,
    explanation:
      "Let the number of years ago be x. Then 36−x=2(24−x). Solving gives x=12 years."
  },
  {
    id: "ag24",
    level: "Advanced",
    topic: "Age ratios",
    time: 120,
    question: "The ratio of a father's age to his son's age is 7:2. After 10 years, the ratio will be 9:4. Find the father's present age.",
    options: ["30 years", "35 years", "40 years", "45 years"],
    answer: 1,
    explanation:
      "Let their ages be 7x and 2x. Then (7x+10)/(2x+10)=9/4. Thus 28x+40=18x+90, so x=5. Father's age = 35 years."
  }
];

export const agesModule = {
  title: "Ages",
  subject: "Quantitative Aptitude",
  description:
    "Master present, past and future ages, age differences, ratios, averages and equation-based aptitude problems.",
  estimatedTime: "2–3 hours",
  lessons: agesLessons,
  questions: agesQuestions
};
