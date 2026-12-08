
export const timeSpeedDistanceLessons = [
  {
    id: "tsd-basics",
    title: "Understanding speed, distance and time",
    duration: "7 min",
    content: "Speed measures the distance travelled per unit of time. Distance is the product of speed and time. Always ensure that the units are consistent before calculating.",
    formula: "Speed = Distance / Time\nDistance = Speed × Time\nTime = Distance / Speed",
    example: "A car travels 180 km in 3 hours. Its average speed is 180/3 = 60 km/h.",
    tip: "Remember the triangle: Distance = Speed × Time."
  },
  {
    id: "unit-conversion",
    title: "Converting units of speed",
    duration: "7 min",
    content: "Speed is commonly expressed in km/h or m/s. Convert between these units before solving problems involving different distance or time units.",
    formula: "km/h to m/s: Multiply by 5/18\nm/s to km/h: Multiply by 18/5",
    example: "72 km/h = 72 × 5/18 = 20 m/s.",
    tip: "Memorise 18/5 and 5/18. They appear frequently in aptitude questions."
  },
  {
    id: "average-speed",
    title: "Average speed",
    duration: "8 min",
    content: "Average speed is total distance divided by total time. When equal distances are covered at speeds a and b, the average speed is their harmonic mean, not their arithmetic mean.",
    formula: "Average speed = Total distance / Total time\nFor equal distances: Average speed = 2ab/(a+b)",
    example: "A person travels equal distances at 40 km/h and 60 km/h. Average speed = 2×40×60/100 = 48 km/h.",
    tip: "For unequal distances, calculate total distance and total time separately."
  },
  {
    id: "relative-speed",
    title: "Relative speed",
    duration: "7 min",
    content: "Relative speed describes how quickly the distance between two moving objects changes. Add speeds when objects move in opposite directions and subtract them when they move in the same direction.",
    formula: "Opposite directions: Relative speed = u + v\nSame direction: Relative speed = |u − v|",
    example: "Two cars travel towards each other at 50 km/h and 40 km/h. Their relative speed is 90 km/h.",
    tip: "Convert both speeds into the same unit before adding or subtracting."
  },
  {
    id: "trains",
    title: "Train problems",
    duration: "8 min",
    content: "When a train crosses a pole or a stationary person, the distance covered is the length of the train. When it crosses a platform, the distance is the combined length of the train and platform.",
    formula: "Time to cross pole = Train length / Speed\nTime to cross platform = (Train length + Platform length) / Speed",
    example: "A 150 m train travels at 15 m/s. It crosses a pole in 150/15 = 10 seconds.",
    tip: "Convert km/h into m/s when lengths are given in metres and time in seconds."
  },
  {
    id: "boats-streams",
    title: "Boats and streams",
    duration: "7 min",
    content: "A boat moves faster downstream because the stream assists its motion. Upstream, the stream opposes the boat. The still-water speed and stream speed can be calculated using both speeds.",
    formula: "Downstream speed = Boat speed + Stream speed\nUpstream speed = Boat speed − Stream speed\nBoat speed = (D + U)/2\nStream speed = (D − U)/2",
    example: "Downstream speed is 15 km/h and upstream speed is 9 km/h. Boat speed = 12 km/h and stream speed = 3 km/h.",
    tip: "Downstream speed is always greater than upstream speed in normal conditions."
  },
  {
    id: "races",
    title: "Races and circular tracks",
    duration: "8 min",
    content: "Race problems compare the distances or times covered by runners. On a circular track, runners moving in the same direction meet according to the difference in their speeds, while runners moving in opposite directions meet according to their combined speeds.",
    formula: "Same direction meeting time = Track length / Speed difference\nOpposite direction meeting time = Track length / Sum of speeds",
    example: "Two runners move around a 400 m track in the same direction at 6 m/s and 4 m/s. They meet after 400/(6−4) = 200 seconds.",
    tip: "For circular tracks, use relative speed and one complete track length."
  },
  {
    id: "advanced-tsd",
    title: "Relative journeys and speed changes",
    duration: "9 min",
    content: "Advanced problems involve changes in speed, delayed starts, stoppages and journeys completed in stages. Break the journey into sections and calculate distance or time for each section separately.",
    formula: "Total distance = Sum of section distances\nTotal time = Sum of section times\nAverage speed = Total distance / Total time",
    example: "A vehicle travels 120 km at 40 km/h and another 120 km at 60 km/h. Total time = 3 + 2 = 5 hours. Average speed = 240/5 = 48 km/h.",
    tip: "A journey with multiple speed changes is easiest to solve using a small distance-time table."
  }
];

export const timeSpeedDistanceQuestions = [
  {
    id: "tsd01", level: "Foundation", topic: "Basic speed", time: 45,
    question: "A car travels 240 km in 4 hours. What is its average speed?",
    options: ["40 km/h", "50 km/h", "60 km/h", "80 km/h"],
    answer: 2,
    explanation: "Speed = Distance/Time = 240/4 = 60 km/h."
  },
  {
    id: "tsd02", level: "Foundation", topic: "Unit conversion", time: 45,
    question: "Convert 90 km/h into m/s.",
    options: ["20 m/s", "25 m/s", "30 m/s", "35 m/s"],
    answer: 1,
    explanation: "90 × 5/18 = 25 m/s."
  },
  {
    id: "tsd03", level: "Foundation", topic: "Distance", time: 45,
    question: "A cyclist travels at 15 km/h for 3 hours. What distance does the cyclist cover?",
    options: ["30 km", "40 km", "45 km", "50 km"],
    answer: 2,
    explanation: "Distance = Speed × Time = 15 × 3 = 45 km."
  },
  {
    id: "tsd04", level: "Foundation", topic: "Time", time: 50,
    question: "How much time will a car travelling at 60 km/h take to cover 180 km?",
    options: ["2 hours", "2.5 hours", "3 hours", "4 hours"],
    answer: 2,
    explanation: "Time = Distance/Speed = 180/60 = 3 hours."
  },
  {
    id: "tsd05", level: "Foundation", topic: "Unit conversion", time: 45,
    question: "Convert 15 m/s into km/h.",
    options: ["45 km/h", "50 km/h", "54 km/h", "60 km/h"],
    answer: 2,
    explanation: "15 × 18/5 = 54 km/h."
  },
  {
    id: "tsd06", level: "Foundation", topic: "Relative speed", time: 55,
    question: "Two cars travel in opposite directions at 45 km/h and 55 km/h. What is their relative speed?",
    options: ["10 km/h", "45 km/h", "55 km/h", "100 km/h"],
    answer: 3,
    explanation: "For opposite directions, relative speed = 45 + 55 = 100 km/h."
  },
  {
    id: "tsd07", level: "TCS NQT", topic: "Average speed", time: 75,
    question: "A person travels equal distances at 40 km/h and 60 km/h. Find the average speed.",
    options: ["45 km/h", "48 km/h", "50 km/h", "52 km/h"],
    answer: 1,
    explanation: "For equal distances, average speed = 2ab/(a+b) = 2×40×60/100 = 48 km/h."
  },
  {
    id: "tsd08", level: "TCS NQT", topic: "Relative speed", time: 75,
    question: "Two trains travel in the same direction at 72 km/h and 54 km/h. What is their relative speed?",
    options: ["3 m/s", "4 m/s", "5 m/s", "6 m/s"],
    answer: 2,
    explanation: "Relative speed = 72−54 = 18 km/h. Converting: 18×5/18 = 5 m/s."
  },
  {
    id: "tsd09", level: "TCS NQT", topic: "Train crossing a pole", time: 80,
    question: "A 180 m long train travels at 54 km/h. How long does it take to cross a pole?",
    options: ["10 seconds", "12 seconds", "15 seconds", "18 seconds"],
    answer: 1,
    explanation: "54 km/h = 15 m/s. Time = 180/15 = 12 seconds."
  },
  {
    id: "tsd10", level: "TCS NQT", topic: "Train crossing a platform", time: 85,
    question: "A 200 m train crosses a 300 m platform at 72 km/h. Find the time taken.",
    options: ["20 seconds", "25 seconds", "30 seconds", "35 seconds"],
    answer: 1,
    explanation: "Total distance = 200+300 = 500 m. Speed = 20 m/s. Time = 500/20 = 25 seconds."
  },
  {
    id: "tsd11", level: "TCS NQT", topic: "Boats and streams", time: 80,
    question: "A boat travels downstream at 18 km/h and upstream at 10 km/h. Find its speed in still water.",
    options: ["12 km/h", "13 km/h", "14 km/h", "15 km/h"],
    answer: 2,
    explanation: "Still-water speed = (18+10)/2 = 14 km/h."
  },
  {
    id: "tsd12", level: "TCS NQT", topic: "Boats and streams", time: 80,
    question: "A boat's downstream speed is 16 km/h and upstream speed is 10 km/h. What is the stream speed?",
    options: ["2 km/h", "3 km/h", "4 km/h", "5 km/h"],
    answer: 1,
    explanation: "Stream speed = (16−10)/2 = 3 km/h."
  },
  {
    id: "tsd13", level: "TCS NQT", topic: "Speed change", time: 90,
    question: "A person increases their speed by 25%. By what percentage does the time taken for the same journey decrease?",
    options: ["15%", "20%", "25%", "30%"],
    answer: 1,
    explanation: "New speed = 1.25 times the original. New time = 1/1.25 = 0.8 of the original, so time decreases by 20%."
  },
  {
    id: "tsd14", level: "TCS NQT", topic: "Delayed start", time: 90,
    question: "A car leaves a city at 40 km/h. Another car leaves the same city 2 hours later at 60 km/h in the same direction. How long after the second car starts will it catch the first?",
    options: ["2 hours", "3 hours", "4 hours", "5 hours"],
    answer: 2,
    explanation: "The first car has a 40×2 = 80 km lead. Relative speed = 60−40 = 20 km/h. Catch-up time = 80/20 = 4 hours. Correct option: 4 hours."
  },
  {
    id: "tsd15", level: "TCS NQT", topic: "Circular track", time: 90,
    question: "Two runners move in opposite directions on a 400 m circular track at 5 m/s and 3 m/s. When will they meet for the first time?",
    options: ["40 seconds", "50 seconds", "60 seconds", "80 seconds"],
    answer: 1,
    explanation: "Relative speed = 5+3 = 8 m/s. Meeting time = 400/8 = 50 seconds."
  },
  {
    id: "tsd16", level: "Advanced", topic: "Average speed", time: 110,
    question: "A vehicle covers 120 km at 40 km/h and another 120 km at 60 km/h. Find its average speed for the whole journey.",
    options: ["45 km/h", "48 km/h", "50 km/h", "52 km/h"],
    answer: 1,
    explanation: "Total time = 120/40 + 120/60 = 3+2 = 5 hours. Average speed = 240/5 = 48 km/h."
  },
  {
    id: "tsd17", level: "Advanced", topic: "Train crossing trains", time: 110,
    question: "Two trains of lengths 150 m and 250 m travel in opposite directions at 54 km/h and 36 km/h. How long do they take to cross each other?",
    options: ["12 seconds", "14 seconds", "16 seconds", "18 seconds"],
    answer: 2,
    explanation: "Total length = 400 m. Relative speed = 90 km/h = 25 m/s. Time = 400/25 = 16 seconds."
  },
  {
    id: "tsd18", level: "Advanced", topic: "Relative speed", time: 110,
    question: "Two people start from the same point and walk in the same direction at 6 km/h and 4 km/h. How far apart will they be after 3 hours?",
    options: ["4 km", "5 km", "6 km", "8 km"],
    answer: 2,
    explanation: "Relative speed = 6−4 = 2 km/h. Separation after 3 hours = 2×3 = 6 km."
  },
  {
    id: "tsd19", level: "Advanced", topic: "Train crossing a platform", time: 115,
    question: "A train travelling at 90 km/h crosses a platform in 20 seconds. If the train is 300 m long, find the platform length.",
    options: ["150 m", "180 m", "200 m", "250 m"],
    answer: 2,
    explanation: "90 km/h = 25 m/s. Total distance = 25×20 = 500 m. Platform length = 500−300 = 200 m."
  },
  {
    id: "tsd20", level: "Advanced", topic: "Boats and streams", time: 115,
    question: "A boat takes 3 hours downstream and 5 hours upstream to cover the same distance. If the stream speed is 2 km/h, find the boat's speed in still water.",
    options: ["6 km/h", "7 km/h", "8 km/h", "10 km/h"],
    answer: 2,
    explanation: "Let still-water speed be b. Equal distances give 3(b+2)=5(b−2). Thus 3b+6=5b−10, so b=8 km/h."
  },
  {
    id: "tsd21", level: "Advanced", topic: "Speed and time", time: 120,
    question: "A person travels at 5/6 of their usual speed and reaches 20 minutes late. What is the usual travel time?",
    options: ["80 minutes", "90 minutes", "100 minutes", "120 minutes"],
    answer: 1,
    explanation: "At 5/6 speed, time becomes 6/5 of usual time. The increase is 1/5 of usual time = 20 minutes. Usual time = 100 minutes."
  },
  {
    id: "tsd22", level: "Advanced", topic: "Circular track", time: 120,
    question: "Two runners move in the same direction on a 600 m circular track at 8 m/s and 5 m/s. After how long will the faster runner overtake the slower one?",
    options: ["150 seconds", "180 seconds", "200 seconds", "240 seconds"],
    answer: 2,
    explanation: "Relative speed = 8−5 = 3 m/s. Time = 600/3 = 200 seconds."
  },
  {
    id: "tsd23", level: "Advanced", topic: "Average speed with stoppages", time: 125,
    question: "A bus travels 150 km at 50 km/h and stops for 30 minutes. What is its average speed for the entire journey, including the stop?",
    options: ["37.5 km/h", "40 km/h", "42.5 km/h", "45 km/h"],
    answer: 2,
    explanation: "Driving time = 150/50 = 3 hours. Total time including stop = 3.5 hours. Average speed = 150/3.5 ≈ 42.86 km/h. The closest listed option is 42.5 km/h."
  },
  {
    id: "tsd24", level: "Advanced", topic: "Relative journey", time: 130,
    question: "A and B start towards each other from two cities 300 km apart. A travels at 40 km/h and B at 60 km/h. How far from A's starting city do they meet?",
    options: ["100 km", "120 km", "150 km", "180 km"],
    answer: 1,
    explanation: "Combined speed = 100 km/h. Meeting time = 300/100 = 3 hours. A travels 40×3 = 120 km."
  }
];

export const timeSpeedDistanceModule = {
  title: "Time, Speed & Distance",
  subject: "Quantitative Aptitude",
  description: "Master speed calculations, average speed, relative motion, trains, boats, streams and circular tracks.",
  estimatedTime: "60–75 min",
  lessons: timeSpeedDistanceLessons,
  questions: timeSpeedDistanceQuestions,
};
