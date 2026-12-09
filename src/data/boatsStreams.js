
export const boatsStreamsLessons = [
  {
    id: "boat-speed-basics",
    title: "Understanding boat and stream speed",
    duration: "7 min",
    content:
      "A boat moves through water, while the stream may also move in a particular direction. The boat's speed in still water is its own speed without the stream. When the boat moves with the stream, the stream helps it. When it moves against the stream, the stream slows it down.",
    formula:
      "Downstream speed = Boat speed + Stream speed\nUpstream speed = Boat speed − Stream speed",
    example:
      "A boat moves at 12 km/h in still water and the stream flows at 3 km/h. Downstream speed = 12+3 = 15 km/h. Upstream speed = 12−3 = 9 km/h.",
    tip: "Downstream means moving with the current; upstream means moving against it."
  },
  {
    id: "downstream-problems",
    title: "Downstream journeys",
    duration: "7 min",
    content:
      "A downstream journey happens when the boat travels in the same direction as the stream. The stream adds to the boat's speed, so the effective speed is higher than its speed in still water.",
    formula:
      "Downstream speed = Boat speed + Stream speed\nTime = Distance / Downstream speed\nDistance = Downstream speed × Time",
    example:
      "A boat's speed in still water is 10 km/h and the stream speed is 2 km/h. It travels downstream for 3 hours. Distance = (10+2)×3 = 36 km.",
    tip: "Add the two speeds before calculating downstream time or distance."
  },
  {
    id: "upstream-problems",
    title: "Upstream journeys",
    duration: "7 min",
    content:
      "An upstream journey happens when the boat travels against the direction of the stream. The current opposes the boat's movement, reducing its effective speed.",
    formula:
      "Upstream speed = Boat speed − Stream speed\nTime = Distance / Upstream speed",
    example:
      "A boat moves at 15 km/h in still water and the stream flows at 3 km/h. Its upstream speed is 15−3 = 12 km/h. It takes 2 hours to travel 24 km upstream.",
    tip: "Subtract the stream speed. Ensure the boat's speed in still water is greater than the stream speed."
  },
  {
    id: "find-boat-speed",
    title: "Finding speed in still water",
    duration: "8 min",
    content:
      "If downstream and upstream speeds are known, you can calculate the boat's speed in still water by taking their average. The stream's speed can also be found from the difference between these two speeds.",
    formula:
      "Boat speed = (Downstream speed + Upstream speed) / 2\nStream speed = (Downstream speed − Upstream speed) / 2",
    example:
      "A boat travels downstream at 18 km/h and upstream at 10 km/h. Boat speed = (18+10)/2 = 14 km/h. Stream speed = (18−10)/2 = 4 km/h.",
    tip: "The average gives the boat's own speed; half the difference gives the stream speed."
  },
  {
    id: "find-stream-speed",
    title: "Finding stream speed",
    duration: "8 min",
    content:
      "The stream speed is the difference between downstream and upstream speeds divided by two. This works because the stream increases the downstream speed and decreases the upstream speed by the same amount.",
    formula:
      "Stream speed = (Downstream speed − Upstream speed) / 2",
    example:
      "A boat's downstream speed is 20 km/h and its upstream speed is 14 km/h. Stream speed = (20−14)/2 = 3 km/h.",
    tip: "Do not use the full difference as the stream speed. Divide it by two."
  },
  {
    id: "boat-time-distance",
    title: "Time, distance and round trips",
    duration: "8 min",
    content:
      "For journeys involving both upstream and downstream travel, calculate the time for each leg separately. The total time is the sum of both journey times. For equal distances, average speed is not the simple average of the two speeds.",
    formula:
      "Time = Distance / Speed\nTotal time = Upstream time + Downstream time\nAverage speed = Total distance / Total time",
    example:
      "A boat covers 24 km downstream at 12 km/h and returns 24 km upstream at 8 km/h. Total time = 24/12 + 24/8 = 2+3 = 5 hours. Average speed = 48/5 = 9.6 km/h.",
    tip: "For a round trip, calculate total distance divided by total time."
  },
  {
    id: "boat-relative-motion",
    title: "Relative motion and floating objects",
    duration: "8 min",
    content:
      "A floating object moves with the stream because it has no independent speed through the water. Its speed relative to the riverbank is therefore equal to the stream speed. A boat moving upstream or downstream can also be compared with a floating object using relative speed.",
    formula:
      "Speed of floating object = Stream speed\nBoat relative to floating object = Boat speed in still water",
    example:
      "A boat moves downstream at 16 km/h and upstream at 10 km/h. The stream speed is 3 km/h. A floating object travels at 3 km/h relative to the riverbank.",
    tip: "A floating object has no self-propelled movement; it simply follows the current."
  },
  {
    id: "advanced-boat-problems",
    title: "Advanced boats and streams problems",
    duration: "9 min",
    content:
      "Advanced questions combine speed calculations, journey times, equal-distance trips and changing stream conditions. Identify the direction of travel first, calculate the effective speed and then apply the distance-speed-time relationship.",
    formula:
      "Downstream speed = Boat speed + Stream speed\nUpstream speed = Boat speed − Stream speed\nTotal time = Sum of individual journey times",
    example:
      "A boat covers 30 km downstream in 2 hours and the same distance upstream in 3 hours. Downstream speed = 15 km/h and upstream speed = 10 km/h. Boat speed = 12.5 km/h and stream speed = 2.5 km/h.",
    tip: "Convert the given journey information into speeds first. Avoid mixing upstream and downstream values."
  }
];

export const boatsStreamsQuestions = [
  // FOUNDATION
  {
    id: "bs01",
    level: "Foundation",
    topic: "Downstream speed",
    time: 45,
    question:
      "A boat moves at 12 km/h in still water. The stream speed is 3 km/h. What is its downstream speed?",
    options: ["9 km/h", "12 km/h", "15 km/h", "18 km/h"],
    answer: 2,
    explanation:
      "Downstream speed = Boat speed + Stream speed = 12+3 = 15 km/h."
  },
  {
    id: "bs02",
    level: "Foundation",
    topic: "Upstream speed",
    time: 45,
    question:
      "A boat moves at 15 km/h in still water. The stream speed is 4 km/h. Find its upstream speed.",
    options: ["9 km/h", "11 km/h", "15 km/h", "19 km/h"],
    answer: 1,
    explanation:
      "Upstream speed = 15−4 = 11 km/h."
  },
  {
    id: "bs03",
    level: "Foundation",
    topic: "Downstream distance",
    time: 50,
    question:
      "A boat travels downstream at 18 km/h for 2 hours. How far does it travel?",
    options: ["30 km", "32 km", "36 km", "40 km"],
    answer: 2,
    explanation:
      "Distance = Speed × Time = 18×2 = 36 km."
  },
  {
    id: "bs04",
    level: "Foundation",
    topic: "Upstream time",
    time: 50,
    question:
      "A boat travels 36 km upstream at 9 km/h. How much time does it take?",
    options: ["3 hours", "4 hours", "5 hours", "6 hours"],
    answer: 1,
    explanation:
      "Time = Distance/Speed = 36/9 = 4 hours."
  },
  {
    id: "bs05",
    level: "Foundation",
    topic: "Boat speed",
    time: 55,
    question:
      "A boat's downstream speed is 20 km/h and its upstream speed is 12 km/h. Find its speed in still water.",
    options: ["12 km/h", "14 km/h", "16 km/h", "18 km/h"],
    answer: 2,
    explanation:
      "Boat speed = (20+12)/2 = 16 km/h."
  },
  {
    id: "bs06",
    level: "Foundation",
    topic: "Stream speed",
    time: 55,
    question:
      "A boat's downstream speed is 18 km/h and its upstream speed is 10 km/h. Find the stream speed.",
    options: ["2 km/h", "4 km/h", "6 km/h", "8 km/h"],
    answer: 1,
    explanation:
      "Stream speed = (18−10)/2 = 4 km/h."
  },
  {
    id: "bs07",
    level: "Foundation",
    topic: "Downstream time",
    time: 55,
    question:
      "A boat travels 45 km downstream at 15 km/h. Find the time taken.",
    options: ["2 hours", "3 hours", "4 hours", "5 hours"],
    answer: 1,
    explanation:
      "Time = 45/15 = 3 hours."
  },
  {
    id: "bs08",
    level: "Foundation",
    topic: "Upstream speed",
    time: 55,
    question:
      "A boat's speed in still water is 20 km/h and the stream speed is 5 km/h. How far will it travel upstream in 2 hours?",
    options: ["25 km", "30 km", "35 km", "40 km"],
    answer: 1,
    explanation:
      "Upstream speed = 20−5 = 15 km/h. Distance = 15×2 = 30 km."
  },

  // TCS NQT
  {
    id: "bs09",
    level: "TCS NQT",
    topic: "Finding boat and stream speeds",
    time: 75,
    question:
      "A boat covers 48 km downstream in 3 hours and 32 km upstream in 4 hours. Find its speed in still water.",
    options: ["10 km/h", "12 km/h", "14 km/h", "16 km/h"],
    answer: 1,
    explanation:
      "Downstream speed = 48/3 = 16 km/h. Upstream speed = 32/4 = 8 km/h. Boat speed = (16+8)/2 = 12 km/h."
  },
  {
    id: "bs10",
    level: "TCS NQT",
    topic: "Finding stream speed",
    time: 75,
    question:
      "A boat covers 60 km downstream in 3 hours and the same distance upstream in 5 hours. Find the stream speed.",
    options: ["2 km/h", "3 km/h", "4 km/h", "5 km/h"],
    answer: 2,
    explanation:
      "Downstream speed = 60/3 = 20 km/h. Upstream speed = 60/5 = 12 km/h. Stream speed = (20−12)/2 = 4 km/h."
  },
  {
    id: "bs11",
    level: "TCS NQT",
    topic: "Round trip",
    time: 80,
    question:
      "A boat travels 30 km downstream at 15 km/h and returns the same distance upstream at 10 km/h. Find the total journey time.",
    options: ["4 hours", "5 hours", "6 hours", "7 hours"],
    answer: 1,
    explanation:
      "Downstream time = 30/15 = 2 hours. Upstream time = 30/10 = 3 hours. Total = 5 hours."
  },
  {
    id: "bs12",
    level: "TCS NQT",
    topic: "Average speed",
    time: 85,
    question:
      "A boat travels 40 km downstream at 20 km/h and returns 40 km upstream at 10 km/h. Find its average speed for the complete journey.",
    options: ["12 km/h", "13.33 km/h", "15 km/h", "16 km/h"],
    answer: 1,
    explanation:
      "Total distance = 80 km. Total time = 40/20 + 40/10 = 2+4 = 6 hours. Average speed = 80/6 = 13.33 km/h."
  },
  {
    id: "bs13",
    level: "TCS NQT",
    topic: "Finding boat speed",
    time: 80,
    question:
      "A boat's downstream speed is 24 km/h. If the stream speed is 4 km/h, find its speed in still water.",
    options: ["16 km/h", "18 km/h", "20 km/h", "28 km/h"],
    answer: 2,
    explanation:
      "Downstream speed = Boat speed + Stream speed. Boat speed = 24−4 = 20 km/h."
  },
  {
    id: "bs14",
    level: "TCS NQT",
    topic: "Finding stream speed",
    time: 80,
    question:
      "A boat's speed in still water is 18 km/h. It covers 60 km downstream in 3 hours. Find the stream speed.",
    options: ["1 km/h", "2 km/h", "3 km/h", "4 km/h"],
    answer: 1,
    explanation:
      "Downstream speed = 60/3 = 20 km/h. Stream speed = 20−18 = 2 km/h."
  },
  {
    id: "bs15",
    level: "TCS NQT",
    topic: "Floating objects",
    time: 85,
    question:
      "A floating object travels 18 km in 6 hours in a river. What is the stream speed?",
    options: ["2 km/h", "3 km/h", "4 km/h", "6 km/h"],
    answer: 1,
    explanation:
      "A floating object moves with the stream. Stream speed = 18/6 = 3 km/h."
  },
  {
    id: "bs16",
    level: "TCS NQT",
    topic: "Upstream journey",
    time: 90,
    question:
      "A boat travels upstream at 8 km/h. If the stream speed is 3 km/h, find its speed in still water.",
    options: ["5 km/h", "8 km/h", "11 km/h", "14 km/h"],
    answer: 2,
    explanation:
      "Upstream speed = Boat speed − Stream speed. Boat speed = 8+3 = 11 km/h."
  },

  // ADVANCED
  {
    id: "bs17",
    level: "Advanced",
    topic: "Combined journey",
    time: 105,
    question:
      "A boat travels 36 km downstream in 2 hours and the same distance upstream in 3 hours. Find the total time for a 72 km round trip.",
    options: ["4 hours", "5 hours", "6 hours", "7 hours"],
    answer: 1,
    explanation:
      "Downstream time = 2 hours and upstream time = 3 hours. Total round-trip time = 5 hours."
  },
  {
    id: "bs18",
    level: "Advanced",
    topic: "Boat and stream speeds",
    time: 105,
    question:
      "A boat covers 72 km downstream in 4 hours and 48 km upstream in 4 hours. Find the stream speed.",
    options: ["2 km/h", "3 km/h", "4 km/h", "5 km/h"],
    answer: 2,
    explanation:
      "Downstream speed = 72/4 = 18 km/h. Upstream speed = 48/4 = 12 km/h. Stream speed = (18−12)/2 = 3 km/h."
  },
  {
    id: "bs19",
    level: "Advanced",
    topic: "Equal-distance round trip",
    time: 110,
    question:
      "A boat travels 60 km downstream and returns 60 km upstream. Its downstream speed is 20 km/h and upstream speed is 12 km/h. Find the total journey time.",
    options: ["7 hours", "8 hours", "9 hours", "10 hours"],
    answer: 1,
    explanation:
      "Downstream time = 60/20 = 3 hours. Upstream time = 60/12 = 5 hours. Total = 8 hours."
  },
  {
    id: "bs20",
    level: "Advanced",
    topic: "Finding distance",
    time: 110,
    question:
      "A boat's speed in still water is 14 km/h and the stream speed is 2 km/h. How far will it travel downstream in 2.5 hours?",
    options: ["35 km", "40 km", "42 km", "45 km"],
    answer: 1,
    explanation:
      "Downstream speed = 14+2 = 16 km/h. Distance = 16×2.5 = 40 km."
  },
  {
    id: "bs21",
    level: "Advanced",
    topic: "Time difference",
    time: 110,
    question:
      "A boat travels 48 km downstream at 16 km/h and the same distance upstream at 12 km/h. How much longer does the upstream journey take?",
    options: ["1 hour", "2 hours", "3 hours", "4 hours"],
    answer: 0,
    explanation:
      "Downstream time = 48/16 = 3 hours. Upstream time = 48/12 = 4 hours. Difference = 1 hour."
  },
  {
    id: "bs22",
    level: "Advanced",
    topic: "Finding speed from journey times",
    time: 115,
    question:
      "A boat covers 30 km downstream in 2 hours and 30 km upstream in 3 hours. Find its speed in still water.",
    options: ["10 km/h", "12.5 km/h", "15 km/h", "17.5 km/h"],
    answer: 1,
    explanation:
      "Downstream speed = 30/2 = 15 km/h. Upstream speed = 30/3 = 10 km/h. Boat speed = (15+10)/2 = 12.5 km/h."
  },
  {
    id: "bs23",
    level: "Advanced",
    topic: "Floating object and boat",
    time: 115,
    question:
      "A boat travels downstream at 18 km/h and upstream at 12 km/h. How far will a floating object travel in 4 hours?",
    options: ["8 km", "10 km", "12 km", "15 km"],
    answer: 2,
    explanation:
      "Stream speed = (18−12)/2 = 3 km/h. A floating object moves at stream speed. Distance = 3×4 = 12 km."
  },
  {
    id: "bs24",
    level: "Advanced",
    topic: "Multi-stage journey",
    time: 120,
    question:
      "A boat travels 24 km downstream and 24 km upstream. Its speed in still water is 10 km/h and the stream speed is 2 km/h. Find the total journey time.",
    options: ["4 hours", "4.5 hours", "5 hours", "5.5 hours"],
    answer: 2,
    explanation:
      "Downstream speed = 12 km/h, so downstream time = 24/12 = 2 hours. Upstream speed = 8 km/h, so upstream time = 24/8 = 3 hours. Total time = 5 hours."
  }
];

export const boatsStreamsModule = {
  title: "Boats & Streams",
  subject: "Quantitative Aptitude",
  description:
    "Master upstream and downstream speed, boat and stream calculations, floating objects and round-trip problems.",
  estimatedTime: "2–3 hours",
  lessons: boatsStreamsLessons,
  questions: boatsStreamsQuestions
};
