/* FitPulse demo data — edit freely. Everything the app shows comes from here
   (plus whatever the user logs, which is saved in localStorage). */
window.FP_DATA = {
  user: { name: "Kavinda Kalum", first: "Kavinda", initials: "KK" },

  weeklyGoal: 5, // gym sessions per week

  // Weekly gym split. Index 0 = Monday. null = rest day.
  split: ["push-day", "pull-day", "leg-day", null, "upper-power", "hiit-conditioning", null],

  // Personal records (kg)
  prs: [
    { lift: "Bench Press", kg: 70, reps: 5, img: "assets/img/bench-press.jpg", date: "23 Nov" },
    { lift: "Back Squat", kg: 100, reps: 5, img: "assets/img/back-squat.jpg", date: "25 Nov" },
    { lift: "Deadlift", kg: 120, reps: 3, img: "assets/img/deadlift.jpg", date: "24 Nov" },
    { lift: "Overhead Press", kg: 45, reps: 5, img: "assets/img/shoulder-press.jpg", date: "20 Nov" }
  ],

  // Each exercise: sets, reps, kg (null = bodyweight), rest in seconds
  workouts: [
    {
      id: "push-day", title: "Push Day", cat: "Push", focus: "Chest · Shoulders · Triceps", level: "Intermediate",
      mins: 55, kcal: 380, img: "assets/img/bench-press.jpg",
      desc: "Heavy pressing first, then hypertrophy work for chest, shoulders and triceps.",
      exercises: [
        { name: "Barbell Bench Press", sets: 4, reps: "8", kg: 60, rest: 120, img: "assets/img/bench-press.jpg" },
        { name: "Incline Dumbbell Press", sets: 3, reps: "10", kg: 22, rest: 90, img: "assets/img/bench-press.jpg" },
        { name: "Seated Dumbbell Shoulder Press", sets: 3, reps: "10", kg: 16, rest: 90, img: "assets/img/shoulder-press.jpg" },
        { name: "Cable Chest Fly", sets: 3, reps: "12", kg: 15, rest: 60, img: "assets/img/pushups.jpg" },
        { name: "Dumbbell Lateral Raise", sets: 3, reps: "15", kg: 8, rest: 60, img: "assets/img/shoulder-press.jpg" },
        { name: "Tricep Rope Pushdown", sets: 3, reps: "12", kg: 25, rest: 60, img: "assets/img/pushups.jpg" }
      ]
    },
    {
      id: "pull-day", title: "Pull Day", cat: "Pull", focus: "Back · Biceps · Rear delts", level: "Intermediate",
      mins: 50, kcal: 360, img: "assets/img/lat-pulldown.jpg",
      desc: "Deadlifts for raw strength, then rows and pulldowns to build a wider, thicker back.",
      exercises: [
        { name: "Conventional Deadlift", sets: 4, reps: "5", kg: 100, rest: 180, img: "assets/img/deadlift.jpg" },
        { name: "Lat Pulldown", sets: 4, reps: "10", kg: 55, rest: 90, img: "assets/img/lat-pulldown.jpg" },
        { name: "Barbell Bent-over Row", sets: 3, reps: "8", kg: 60, rest: 120, img: "assets/img/deadlift.jpg" },
        { name: "Seated Cable Row", sets: 3, reps: "12", kg: 50, rest: 90, img: "assets/img/lat-pulldown.jpg" },
        { name: "Face Pull", sets: 3, reps: "15", kg: 20, rest: 60, img: "assets/img/lat-pulldown.jpg" },
        { name: "Barbell Curl", sets: 3, reps: "10", kg: 25, rest: 60, img: "assets/img/strength.jpg" }
      ]
    },
    {
      id: "leg-day", title: "Leg Day", cat: "Legs", focus: "Quads · Hamstrings · Glutes", level: "Advanced",
      mins: 60, kcal: 450, img: "assets/img/back-squat.jpg",
      desc: "Squat heavy, then hinge and finish with machine work. Bring water — and maybe a bucket.",
      exercises: [
        { name: "Barbell Back Squat", sets: 5, reps: "5", kg: 80, rest: 180, img: "assets/img/back-squat.jpg" },
        { name: "Romanian Deadlift", sets: 3, reps: "10", kg: 70, rest: 120, img: "assets/img/deadlift.jpg" },
        { name: "Leg Press", sets: 3, reps: "12", kg: 140, rest: 90, img: "assets/img/back-squat.jpg" },
        { name: "Dumbbell Walking Lunges", sets: 3, reps: "20 steps", kg: 14, rest: 90, img: "assets/img/strength.jpg" },
        { name: "Lying Leg Curl", sets: 3, reps: "12", kg: 35, rest: 60, img: "assets/img/back-squat.jpg" },
        { name: "Standing Calf Raise", sets: 4, reps: "15", kg: 60, rest: 45, img: "assets/img/back-squat.jpg" }
      ]
    },
    {
      id: "upper-power", title: "Upper Body Power", cat: "Upper", focus: "Press · Pull · Arms", level: "Intermediate",
      mins: 45, kcal: 330, img: "assets/img/shoulder-press.jpg",
      desc: "Low-rep strength work for presses and pull-ups, finished with a push-up burnout.",
      exercises: [
        { name: "Standing Overhead Press", sets: 4, reps: "6", kg: 40, rest: 150, img: "assets/img/shoulder-press.jpg" },
        { name: "Weighted Pull Ups", sets: 4, reps: "6", kg: 10, rest: 150, img: "assets/img/lat-pulldown.jpg" },
        { name: "Dumbbell Bench Press", sets: 3, reps: "10", kg: 24, rest: 90, img: "assets/img/bench-press.jpg" },
        { name: "One-arm Dumbbell Row", sets: 3, reps: "10", kg: 26, rest: 90, img: "assets/img/strength.jpg" },
        { name: "Push Up Burnout", sets: 2, reps: "max", kg: null, rest: 60, img: "assets/img/pushups.jpg" }
      ]
    },
    {
      id: "full-body", title: "Full Body Strength", cat: "Full Body", focus: "Total-body compound lifts", level: "Beginner",
      mins: 50, kcal: 400, img: "assets/img/strength.jpg",
      desc: "A great all-rounder if you only have 2–3 gym days a week. Hits every major muscle group.",
      exercises: [
        { name: "Goblet Squat", sets: 4, reps: "12", kg: 24, rest: 90, img: "assets/img/strength.jpg" },
        { name: "Dumbbell Bench Press", sets: 3, reps: "10", kg: 22, rest: 90, img: "assets/img/bench-press.jpg" },
        { name: "Barbell Row", sets: 3, reps: "10", kg: 50, rest: 90, img: "assets/img/deadlift.jpg" },
        { name: "Kettlebell Swing", sets: 3, reps: "15", kg: 20, rest: 60, img: "assets/img/hiit.jpg" },
        { name: "Plank Hold", sets: 3, reps: "45 sec", kg: null, rest: 45, img: "assets/img/core.jpg" }
      ]
    },
    {
      id: "hiit-conditioning", title: "HIIT Conditioning", cat: "Conditioning", focus: "Engine · Fat loss", level: "Advanced",
      mins: 25, kcal: 320, img: "assets/img/hiit.jpg",
      desc: "Gym-floor intervals on the rower, boxes and ropes. Short, brutal and very effective.",
      exercises: [
        { name: "Rower Sprint", sets: 6, reps: "250 m", kg: null, rest: 60, img: "assets/img/run.jpg" },
        { name: "Box Jumps", sets: 4, reps: "10", kg: null, rest: 45, img: "assets/img/hiit.jpg" },
        { name: "Battle Ropes", sets: 6, reps: "30 sec", kg: null, rest: 30, img: "assets/img/hiit.jpg" },
        { name: "Dumbbell Thrusters", sets: 4, reps: "12", kg: 12, rest: 60, img: "assets/img/shoulder-press.jpg" },
        { name: "Burpees", sets: 4, reps: "10", kg: null, rest: 45, img: "assets/img/hiit.jpg" }
      ]
    },
    {
      id: "core-abs", title: "Core & Abs", cat: "Core", focus: "Abs · Obliques · Stability", level: "All levels",
      mins: 20, kcal: 160, img: "assets/img/core.jpg",
      desc: "Cable and hanging work for a strong, stable core that carries over to your big lifts.",
      exercises: [
        { name: "Cable Crunch", sets: 3, reps: "15", kg: 30, rest: 45, img: "assets/img/core.jpg" },
        { name: "Hanging Leg Raise", sets: 3, reps: "12", kg: null, rest: 45, img: "assets/img/lat-pulldown.jpg" },
        { name: "Plank Hold", sets: 3, reps: "60 sec", kg: null, rest: 45, img: "assets/img/core.jpg" },
        { name: "Weighted Russian Twist", sets: 3, reps: "20", kg: 8, rest: 45, img: "assets/img/core.jpg" }
      ]
    }
  ],

  history: [
    { date: "Wed, 25 Nov", workout: "leg-day", hr: 138, status: "Personal best" },
    { date: "Tue, 24 Nov", workout: "pull-day", hr: 131, status: "Personal best" },
    { date: "Mon, 23 Nov", workout: "push-day", hr: 129, status: "Completed" },
    { date: "Sat, 21 Nov", workout: "hiit-conditioning", hr: 156, status: "Completed" },
    { date: "Fri, 20 Nov", workout: "upper-power", hr: 127, status: "Completed" }
  ],

  activity: {
    week: {
      range: "23–29 Nov", labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      kcal: [260, 310, 290, 380, 330, 520, 360], prev: [250, 300, 330, 300, 350, 380, 330],
      steps: [6200, 7400, 9800, 8100, 8752, 11200, 5400]
    },
    month: {
      range: "November 2026", labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
      kcal: [2100, 2280, 2190, 2450], prev: [1900, 2000, 2100, 2150],
      steps: [52000, 58400, 55100, 56852]
    },
    rings: { move: [520, 600], exercise: [45, 60], stand: [10, 12] },
    byType: [["Legs", 450], ["Push", 380], ["Pull", 360], ["Conditioning", 320]],
    today: { workoutMin: 45, kcal: 520, steps: 8752, active: "1h 15m", goalPct: 75, heart: 72 }
  },

  body: {
    goal: 70.0, start: 75.5,
    weights: [
      { d: "Jul", w: 75.5 }, { d: "Aug", w: 74.6 }, { d: "Sep", w: 74.0 },
      { d: "Oct", w: 73.1 }, { d: "Nov", w: 72.4 }
    ],
    bmi: 23.1, fat: 18.2, fatChange: -1.4, muscle: 34.6, muscleChange: 0.8,
    updated: "23 Nov",
    measures: [
      { key: "chest", label: "Chest", value: 98.0, prev: 97.4 },
      { key: "waist", label: "Waist", value: 78.4, prev: 80.5 },
      { key: "hips", label: "Hips", value: 94.2, prev: 95.5 },
      { key: "arms", label: "Arms", value: 34.5, prev: 33.6 },
      { key: "thighs", label: "Thighs", value: 56.0, prev: 56.8 },
      { key: "neck", label: "Neck", value: 37.8, prev: 38.0 }
    ]
  },

  nutrition: {
    goal: 2000, burned: 520, water: 6, waterGoal: 8,
    macros: [
      { key: "carbs", label: "Carbs", g: 180, goal: 250 },
      { key: "protein", label: "Protein", g: 120, goal: 140 },
      { key: "fats", label: "Fats", g: 60, goal: 70 }
    ],
    meals: [
      { meal: "Breakfast", dish: "Kiribath with lunu miris", kcal: 480, img: "assets/img/kiribath.jpg", logged: true },
      { meal: "Lunch", dish: "Red rice & chicken curry", kcal: 720, img: "assets/img/rice-curry.jpg", logged: true },
      { meal: "Evening tea", dish: "Thambili & ulundu vadai", kcal: 250, img: "assets/img/thambili-vadai.jpg", logged: true },
      { meal: "Dinner", dish: "Egg hoppers & seeni sambol", kcal: 450, img: "assets/img/egg-hoppers.jpg", logged: false }
    ],
    // Quick-add list in the "Log food" dialog
    quickAdd: [
      { dish: "String hoppers & kiri hodi", kcal: 380 },
      { dish: "Pol roti with lunu miris", kcal: 260 },
      { dish: "Parippu (dhal) curry", kcal: 180 },
      { dish: "Chicken kottu roti", kcal: 650 },
      { dish: "Fish ambul thiyal & rice", kcal: 520 },
      { dish: "Gotukola sambol", kcal: 60 },
      { dish: "Watalappan", kcal: 300 },
      { dish: "Kola kanda", kcal: 140 }
    ]
  }
};
