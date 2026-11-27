/* FitPulse demo data — edit freely. Everything the app shows comes from here
   (plus whatever the user logs, which is saved in localStorage). */
window.FP_DATA = {
  user: { name: "Kavinda Kalum", first: "Kavinda", initials: "KK" },

  workouts: [
    {
      id: "full-body-strength", title: "Full Body Strength", cat: "Strength", level: "Intermediate",
      mins: 45, kcal: 320, img: "assets/img/strength.jpg",
      desc: "A balanced session hitting legs, back, chest and core. Builds strength while keeping your heart rate up.",
      exercises: [
        { name: "Goblet Squat", detail: "4 sets × 12 reps", img: "assets/img/strength.jpg" },
        { name: "Push Ups", detail: "4 sets × 15 reps", img: "assets/img/pushups.jpg" },
        { name: "Bent Over Row", detail: "4 sets × 10 reps", img: "assets/img/strength.jpg" },
        { name: "Walking Lunges", detail: "3 sets × 20 steps", img: "assets/img/run.jpg" },
        { name: "Plank Hold", detail: "3 sets × 45 sec", img: "assets/img/core.jpg" },
        { name: "Burpees", detail: "3 sets × 10 reps", img: "assets/img/hiit.jpg" }
      ]
    },
    {
      id: "hiit-burn", title: "HIIT Burn", cat: "HIIT", level: "Advanced",
      mins: 25, kcal: 300, img: "assets/img/hiit.jpg",
      desc: "Short, explosive intervals that spike your heart rate and keep burning calories after you finish.",
      exercises: [
        { name: "Jump Squats", detail: "40 sec on · 20 sec off × 4", img: "assets/img/hiit.jpg" },
        { name: "Mountain Climbers", detail: "40 sec on · 20 sec off × 4", img: "assets/img/core.jpg" },
        { name: "Burpees", detail: "40 sec on · 20 sec off × 4", img: "assets/img/hiit.jpg" },
        { name: "High Knees", detail: "40 sec on · 20 sec off × 4", img: "assets/img/run.jpg" }
      ]
    },
    {
      id: "core-crusher", title: "Core Crusher", cat: "Core", level: "Beginner",
      mins: 20, kcal: 180, img: "assets/img/core.jpg",
      desc: "A focused core circuit for a stronger midsection, better posture and fewer back aches.",
      exercises: [
        { name: "Plank Hold", detail: "3 sets × 45 sec", img: "assets/img/core.jpg" },
        { name: "Dead Bug", detail: "3 sets × 12 reps", img: "assets/img/core.jpg" },
        { name: "Russian Twists", detail: "3 sets × 20 reps", img: "assets/img/pushups.jpg" },
        { name: "Side Plank", detail: "3 sets × 30 sec / side", img: "assets/img/core.jpg" }
      ]
    },
    {
      id: "morning-yoga-flow", title: "Morning Yoga Flow", cat: "Yoga", level: "All levels",
      mins: 30, kcal: 140, img: "assets/img/yoga.jpg",
      desc: "Wake up your body with a gentle flow that builds mobility, balance and calm focus.",
      exercises: [
        { name: "Sun Salutation A", detail: "5 rounds", img: "assets/img/yoga.jpg" },
        { name: "Warrior II", detail: "Hold 45 sec / side", img: "assets/img/yoga.jpg" },
        { name: "Downward Dog", detail: "Hold 60 sec", img: "assets/img/yoga.jpg" },
        { name: "Child's Pose", detail: "Hold 90 sec", img: "assets/img/yoga.jpg" }
      ]
    },
    {
      id: "tempo-run-5k", title: "Tempo Run 5K", cat: "Cardio", level: "Intermediate",
      mins: 32, kcal: 410, img: "assets/img/run.jpg",
      desc: "Warm up, hold a comfortably hard pace for 3 km, then cool down. Great for building speed.",
      exercises: [
        { name: "Easy warm-up jog", detail: "1 km · conversational pace", img: "assets/img/run.jpg" },
        { name: "Tempo pace", detail: "3 km · comfortably hard", img: "assets/img/run.jpg" },
        { name: "Cool-down jog", detail: "1 km · easy", img: "assets/img/run.jpg" }
      ]
    },
    {
      id: "upper-body-power", title: "Upper Body Power", cat: "Strength", level: "Intermediate",
      mins: 40, kcal: 290, img: "assets/img/pushups.jpg",
      desc: "Push and pull supersets for a stronger chest, back, shoulders and arms.",
      exercises: [
        { name: "Push Ups", detail: "4 sets × 15 reps", img: "assets/img/pushups.jpg" },
        { name: "Dumbbell Row", detail: "4 sets × 10 reps", img: "assets/img/strength.jpg" },
        { name: "Shoulder Press", detail: "3 sets × 10 reps", img: "assets/img/strength.jpg" },
        { name: "Diamond Push Ups", detail: "3 sets × 12 reps", img: "assets/img/pushups.jpg" }
      ]
    }
  ],

  history: [
    { date: "Thu, 26 Nov", workout: "full-body-strength", hr: 128, status: "Personal best" },
    { date: "Wed, 25 Nov", workout: "hiit-burn", hr: 152, status: "Completed" },
    { date: "Tue, 24 Nov", workout: "tempo-run-5k", hr: 146, status: "Completed" },
    { date: "Mon, 23 Nov", workout: "morning-yoga-flow", hr: 98, status: "Completed" },
    { date: "Sat, 21 Nov", workout: "core-crusher", hr: 121, status: "Completed" }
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
    byType: [["Strength", 980], ["HIIT", 720], ["Cardio", 510], ["Yoga", 240]],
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
