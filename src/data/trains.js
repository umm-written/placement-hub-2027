
export const trainsLessons = [
  {
    id: "train-speed-basics",
    title: "Speed, distance and time",
    duration: "7 min",
    content: "Train problems use the relationship between speed, distance and time. Since train lengths and platform lengths are usually measured in metres, convert speed from kilometres per hour into metres per second before calculating.",
    formula: "Speed = Distance / Time\nDistance = Speed × Time\n1 km/h = 5/18 m/s\n1 m/s = 18/5 km/h",
    example: "A train moves at 72 km/h. Its speed in metres per second is 72 × 5/18 = 20 m/s.",
    tip: "Convert all speeds to m/s when distances are given in metres and time is required in seconds."
  },
  {
    id: "crossing-poles",
    title: "Crossing a pole or stationary person",
    duration: "7 min",
    content: "When a train crosses a pole or a stationary person, it covers a distance equal to its own length. The time depends on the train's length and speed.",
    formula: "Time = Train length / Train speed\nTrain length = Speed × Time",
    example: "A 180-metre train travels at 54 km/h, or 15 m/s. Time to cross a pole = 180/15 = 12 seconds.",
    tip: "A pole has no length to add to the distance."
  },
  {
    id: "platform-crossing",
    title: "Crossing a platform or bridge",
    duration: "8 min",
    content: "To completely cross a platform, bridge or tunnel, a train must cover its own length plus the length of the structure.",
    formula: "Distance = Train length + Platform length\nTime = (Train length + Platform length) / Speed",
    example: "A 150-metre train crosses a 250-metre platform at 20 m/s. Time = (150+250)/20 = 20 seconds.",
    tip: "Add both lengths because the rear of the train must clear the structure."
  },
  {
    id: "crossing-person",
    title: "Crossing a moving person",
    duration: "8 min",
    content: "When a train crosses a moving person, use relative speed. Subtract speeds when both move in the same direction and add speeds when they move in opposite directions.",
    formula: "Same direction: Relative speed = Train speed − Person speed\nOpposite directions: Relative speed = Train speed + Person speed\nTime = Train length / Relative speed",
    example: "A train travels at 54 km/h and overtakes a person walking at 18 km/h in the same direction. Relative speed = 36 km/h = 10 m/s.",
    tip: "Convert both speeds into the same unit before finding relative speed."
  },
  {
    id: "two-trains-opposite",
    title: "Two trains moving in opposite directions",
    duration: "8 min",
    content: "When two trains approach each other, their relative speed is the sum of their speeds. To completely cross, they cover a combined distance equal to the sum of their lengths.",
    formula: "Relative speed = Speed of train A + Speed of train B\nDistance = Length A + Length B\nTime = Combined length / Relative speed",
    example: "Two trains of lengths 120 m and 180 m move towards each other at 15 m/s and 10 m/s. Time = 300/25 = 12 seconds.",
    tip: "Add both train lengths and both speeds for opposite-direction crossing."
  },
  {
    id: "two-trains-same",
    title: "Two trains moving in the same direction",
    duration: "8 min",
    content: "When a faster train overtakes a slower train, their relative speed is the difference between their speeds. The faster train must cover the sum of their lengths to completely pass the slower train.",
    formula: "Relative speed = Faster speed − Slower speed\nDistance = Length A + Length B\nTime = Combined length / Relative speed",
    example: "A 150-metre train at 72 km/h overtakes a 100-metre train at 54 km/h. Relative speed = 5 m/s. Time = 250/5 = 50 seconds.",
    tip: "Use the difference in speeds for trains moving in the same direction."
  },
  {
    id: "train-length-speed",
    title: "Finding train length or speed",
    duration: "8 min",
    content: "Some questions provide the crossing time and ask for the train's length or speed. Rearrange the basic distance-speed-time formula, remembering to include the platform length when a platform is crossed.",
    formula: "Train length = Speed × Time (when crossing a pole)\nSpeed = (Train length + Platform length) / Time",
    example: "A train crosses a pole in 15 seconds at 20 m/s. Its length is 20 × 15 = 300 metres.",
    tip: "Identify whether the train crosses a pole, person, platform or another train before choosing the distance."
  },
  {
    id: "advanced-train-problems",
    title: "Advanced train problems",
    duration: "9 min",
    content: "Advanced questions combine speed conversion, relative motion, platform crossing and unknown lengths. Convert units first, write the total distance covered, calculate relative speed and then solve for the unknown.",
    formula: "Time = Total distance / Relative speed\nTotal distance depends on what is being crossed.",
    example: "Two trains of lengths 180 m and 220 m move in opposite directions at 72 km/h and 54 km/h. Relative speed = 35 m/s. Crossing time = 400/35 ≈ 11.43 seconds.",
    tip: "Draw a quick diagram if the question combines multiple trains or structures."
  }
];

export const trainsQuestions = [
  {
    id: "tr01", level: "Foundation", topic: "Speed conversion", time: 45,
    question: "Convert 54 km/h into metres per second.",
    options: ["12 m/s", "15 m/s", "18 m/s", "20 m/s"],
    answer: 1,
    explanation: "54 × 5/18 = 15 m/s."
  },
  {
    id: "tr02", level: "Foundation", topic: "Distance and time", time: 45,
    question: "A train travels at 15 m/s. How far will it travel in 12 seconds?",
    options: ["150 m", "160 m", "180 m", "200 m"],
    answer: 2,
    explanation: "Distance = Speed × Time = 15 × 12 = 180 metres."
  },
  {
    id: "tr03", level: "Foundation", topic: "Crossing a pole", time: 50,
    question: "A 150-metre train travels at 54 km/h. How long will it take to cross a pole?",
    options: ["8 seconds", "10 seconds", "12 seconds", "15 seconds"],
    answer: 1,
    explanation: "54 km/h = 15 m/s. Time = 150/15 = 10 seconds."
  },
  {
    id: "tr04", level: "Foundation", topic: "Platform crossing", time: 55,
    question: "A 150-metre train moving at 72 km/h crosses a 250-metre platform. Find the time taken.",
    options: ["15 seconds", "18 seconds", "20 seconds", "25 seconds"],
    answer: 2,
    explanation: "Total distance = 150+250 = 400 m. Speed = 20 m/s. Time = 400/20 = 20 seconds."
  },
  {
  id: "tr05", level: "Foundation", topic: "Opposite directions", time: 60,
  question: "Two trains of lengths 120 m and 180 m move in opposite directions at 60 km/h and 40 km/h. How long will they take to cross each other?",
  options: ["9.8 seconds", "10.8 seconds", "12 seconds", "15 seconds"],
  answer: 1,
  explanation: "Combined length = 300 m. Relative speed = 100 km/h = 250/9 m/s. Time = 300 ÷ (250/9) = 10.8 seconds."
  },
  {
    id: "tr06", level: "Foundation", topic: "Same direction", time: 60,
    question: "A 150-metre train moving at 72 km/h overtakes a 100-metre train moving at 54 km/h in the same direction. Find the time taken.",
    options: ["40 seconds", "45 seconds", "50 seconds", "60 seconds"],
    answer: 2,
    explanation: "Relative speed = 18 km/h = 5 m/s. Combined length = 250 m. Time = 250/5 = 50 seconds."
  },
  {
  id: "tr07", level: "Foundation", topic: "Crossing a person", time: 55,
  question: "A 120-metre train travels at 36 km/h. How long will it take to cross a stationary person?",
  options: ["10 seconds", "12 seconds", "15 seconds", "18 seconds"],
  answer: 1,
  explanation: "36 km/h = 10 m/s. Time = 120/10 = 12 seconds."
  },
  {
    id: "tr08", level: "Foundation", topic: "Finding train length", time: 55,
    question: "A train travelling at 54 km/h crosses a pole in 18 seconds. Find its length.",
    options: ["240 m", "250 m", "270 m", "300 m"],
    answer: 2,
    explanation: "54 km/h = 15 m/s. Length = 15 × 18 = 270 metres."
  },
  {
    id: "tr09", level: "TCS NQT", topic: "Platform crossing", time: 75,
    question: "A 200-metre train crosses a 300-metre platform at 72 km/h. Find the time taken.",
    options: ["20 seconds", "25 seconds", "30 seconds", "35 seconds"],
    answer: 1,
    explanation: "Total distance = 200+300 = 500 m. Speed = 20 m/s. Time = 500/20 = 25 seconds."
  },
  {
    id: "tr10", level: "TCS NQT", topic: "Opposite directions", time: 80,
    question: "Two trains of lengths 260 m and 300 m travel in opposite directions at 90 km/h and 54 km/h. How long will they take to cross each other?",
    options: ["12 seconds", "14 seconds", "16 seconds", "18 seconds"],
    answer: 1,
    explanation: "Combined length = 560 m. Relative speed = 144 km/h = 40 m/s. Time = 560/40 = 14 seconds."
  },
  {
    id: "tr11", level: "TCS NQT", topic: "Same direction", time: 85,
    question: "A 180-metre train moving at 90 km/h overtakes a 120-metre train moving at 72 km/h. Find the crossing time.",
    options: ["45 seconds", "50 seconds", "60 seconds", "72 seconds"],
    answer: 2,
    explanation: "Combined length = 300 m. Relative speed = 18 km/h = 5 m/s. Time = 300/5 = 60 seconds."
  },
  {
    id: "tr12", level: "TCS NQT", topic: "Finding speed", time: 80,
    question: "A 180-metre train crosses a 270-metre platform in 30 seconds. Find its speed in km/h.",
    options: ["45 km/h", "54 km/h", "60 km/h", "72 km/h"],
    answer: 1,
    explanation: "Total distance = 450 m. Speed = 450/30 = 15 m/s = 54 km/h."
  },
  {
    id: "tr13", level: "TCS NQT", topic: "Crossing a pole", time: 80,
    question: "A train travelling at 54 km/h crosses a pole in 12 seconds. What is its length?",
    options: ["150 m", "160 m", "180 m", "200 m"],
    answer: 2,
    explanation: "54 km/h = 15 m/s. Length = 15 × 12 = 180 metres."
  },
  {
    id: "tr14", level: "TCS NQT", topic: "Platform crossing", time: 85,
    question: "A 240-metre train crosses a 160-metre platform in 20 seconds. Find its speed.",
    options: ["54 km/h", "60 km/h", "72 km/h", "80 km/h"],
    answer: 2,
    explanation: "Total distance = 400 m. Speed = 400/20 = 20 m/s = 72 km/h."
  },
  {
    id: "tr15", level: "TCS NQT", topic: "Bridge crossing", time: 85,
    question: "A 180-metre train crosses a 220-metre bridge in 20 seconds. Find its speed.",
    options: ["54 km/h", "60 km/h", "72 km/h", "90 km/h"],
    answer: 2,
    explanation: "Total distance = 180+220 = 400 m. Speed = 400/20 = 20 m/s = 72 km/h."
  },
  {
    id: "tr16", level: "TCS NQT", topic: "Moving person", time: 90,
    question: "A 100-metre train travelling at 54 km/h crosses a person walking at 18 km/h in the same direction. How long does it take?",
    options: ["8 seconds", "10 seconds", "12 seconds", "15 seconds"],
    answer: 1,
    explanation: "Relative speed = 54−18 = 36 km/h = 10 m/s. Time = 100/10 = 10 seconds."
  },
  {
    id: "tr17", level: "TCS NQT", topic: "Moving person", time: 90,
    question: "A 180-metre train travels at 54 km/h. A person walks towards it at 18 km/h. How long does the train take to cross the person?",
    options: ["6 seconds", "9 seconds", "12 seconds", "15 seconds"],
    answer: 1,
    explanation: "Relative speed = 54+18 = 72 km/h = 20 m/s. Time = 180/20 = 9 seconds."
  },
  {
    id: "tr18", level: "Advanced", topic: "Opposite directions", time: 105,
    question: "Two trains of lengths 150 m and 150 m travel in opposite directions at 90 km/h and 54 km/h. How long will they take to cross each other?",
    options: ["6 seconds", "7.5 seconds", "9 seconds", "10 seconds"],
    answer: 1,
    explanation: "Combined length = 300 m. Relative speed = 144 km/h = 40 m/s. Time = 300/40 = 7.5 seconds."
  },
  {
    id: "tr19", level: "Advanced", topic: "Finding train length", time: 105,
    question: "A train travelling at 54 km/h crosses a 200-metre platform in 20 seconds. Find the train's length.",
    options: ["80 m", "100 m", "120 m", "150 m"],
    answer: 1,
    explanation: "Speed = 15 m/s. Total distance = 15×20 = 300 m. Train length = 300−200 = 100 metres."
  },
  {
    id: "tr20", level: "Advanced", topic: "Finding speed", time: 105,
    question: "A 240-metre train crosses a pole in 16 seconds. Find its speed in km/h.",
    options: ["45 km/h", "50 km/h", "54 km/h", "60 km/h"],
    answer: 2,
    explanation: "Speed = 240/16 = 15 m/s. In km/h, 15×18/5 = 54 km/h."
  },
  {
    id: "tr21", level: "Advanced", topic: "Same direction", time: 110,
    question: "Two trains of lengths 250 m and 150 m travel in the same direction at 108 km/h and 72 km/h. How long will the faster train take to overtake the slower one?",
    options: ["30 seconds", "35 seconds", "40 seconds", "45 seconds"],
    answer: 2,
    explanation: "Combined length = 400 m. Relative speed = 36 km/h = 10 m/s. Time = 400/10 = 40 seconds."
  },
  {
    id: "tr22", level: "Advanced", topic: "Bridge crossing", time: 110,
    question: "A 300-metre train crosses a 200-metre bridge in 25 seconds. Find its speed.",
    options: ["54 km/h", "60 km/h", "72 km/h", "80 km/h"],
    answer: 2,
    explanation: "Total distance = 500 m. Speed = 500/25 = 20 m/s = 72 km/h."
  },
  {
    id: "tr23", level: "Advanced", topic: "Opposite directions", time: 115,
    question: "Two trains of lengths 180 m and 220 m move in opposite directions at 72 km/h and 54 km/h. Find the time taken to cross each other.",
    options: ["10 seconds", "11.43 seconds", "12 seconds", "14 seconds"],
    answer: 1,
    explanation: "Combined length = 400 m. Relative speed = 126 km/h = 35 m/s. Time = 400/35 ≈ 11.43 seconds."
  },
  {
    id: "tr24", level: "Advanced", topic: "Platform crossing", time: 115,
    question: "A 150-metre train moving at 72 km/h crosses a 250-metre platform. Find the time taken.",
    options: ["15 seconds", "18 seconds", "20 seconds", "25 seconds"],
    answer: 2,
    explanation: "Total distance = 150+250 = 400 m. Speed = 20 m/s. Time = 400/20 = 20 seconds."
  }
];

export const trainsModule = {
  title: "Trains",
  subject: "Quantitative Aptitude",
  description:
    "Master train speed, pole and platform crossings, relative motion and two-train problems.",
  estimatedTime: "2–3 hours",
  lessons: trainsLessons,
  questions: trainsQuestions
};
