import { img } from "./images";

// Social profiles: leave a url empty to hide that icon.
export const socials = {
  facebook: "https://www.facebook.com/evolutionfitness19/",
  instagram: "",
};

// Member reviews shown on the home page. Add real Google reviews here (name, text, role);
// the section shows only the Google rating until this list has entries.
export const reviews: { name: string; role: string; text: string }[] = [];
export const googleRating = { score: 4.8, count: "770+", url: "https://www.google.com/maps/search/?api=1&query=Evolution+Fitness+Kumaraswamy+Layout+Bengaluru" };

// Content for About, Membership, Offers, Blog and Gallery.
// Plan prices and offers are PLACEHOLDERS: set `price` to show a price, or leave it null to show "Enquire".

export type Plan = { name: string; months: number; price: number | null; perks: string[]; featured?: boolean };

export const plans: Plan[] = [
  { name: "Monthly", months: 1, price: null, perks: ["Full gym floor access", "Locker room", "Fitness assessment"] },
  { name: "Quarterly", months: 3, price: null, perks: ["Everything in Monthly", "1 group program", "Diet consultation"] },
  { name: "Half-yearly", months: 6, price: null, perks: ["Everything in Quarterly", "All group programs", "Body-comp scan every month"], featured: true },
  { name: "Annual", months: 12, price: null, perks: ["Everything in Half-yearly", "2 PT sessions / month", "Membership freeze (30 days)"] },
];

export const extraServices = [
  { t: "Personal training", d: "One-to-one coaching with a written plan, technique work and weekly progress reviews." },
  { t: "Diet & nutrition", d: "Habit-based meal plans built around Indian food, with fortnightly check-ins." },
  { t: "Body composition", d: "Scans for fat %, muscle mass and visceral fat so progress isn't just the scale." },
  { t: "Fitness assessment", d: "Movement screen, strength and cardio tests on day one, re-tested every 12 weeks." },
  { t: "Lockers & showers", d: "Secure lockers and changing rooms at both branches." },
  { t: "Open gym", d: "Train on your own any time during opening hours with coaches on the floor." },
];

export const offers = [
  { tag: "New members", title: "Free trial session", body: "Your first session is on us — tour the floor, train with a coach and get an assessment.", cta: "Book trial" },
  { tag: "Bring a friend", title: "Refer & earn", body: "Refer a friend who joins and both of you get extra days added to your membership.", cta: "Ask about referrals" },
  { tag: "Couples", title: "Train together", body: "Special pricing when two people join together on the same plan.", cta: "Enquire" },
  { tag: "Students", title: "Student plan", body: "Discounted plans for college students with a valid ID.", cta: "Enquire" },
];

export const values = [
  { t: "Coaching over equipment", d: "Machines don't change bodies — good coaching does. Every member gets a plan and a coach who checks it." },
  { t: "Every level, one floor", d: "First-timers, forty-plus returners, fighters and lifters train side by side, each on their own scale." },
  { t: "Measured progress", d: "Assessments, body-comp scans and logged lifts so you can see what's working." },
  { t: "Respect the floor", d: "Re-rack your weights, encourage the person next to you, leave ego at the door." },
];

export type Post = { slug: string; title: string; date: string; read: string; tag: string; image: string; excerpt: string; body: { h?: string; p: string }[] };

export const posts: Post[] = [
  {
    slug: "bmi-cut-offs-for-indians",
    title: "Why BMI cut-offs are lower for Indians",
    date: "2026-10-12",
    read: "4 min",
    tag: "Fat loss",
    image: img.groupClass,
    excerpt: "A BMI of 24 is 'normal' by global standards — but not for most of us. Here's why, and what to measure instead.",
    body: [
      { p: "The WHO's global BMI ranges call 18.5–24.9 healthy. But research on Asian populations found that South Asians carry more body fat and develop diabetes and heart disease at lower BMIs than Europeans." },
      { h: "The Asian-Indian thresholds", p: "Indian consensus guidelines treat 23–24.9 as overweight and 25 or above as obese. So a BMI of 24 that looks fine on a global chart is already in the overweight band for most Indians." },
      { h: "Measure your waist too", p: "Abdominal fat is the bigger risk marker. For Asian Indians, a waist of 90 cm or more for men and 80 cm or more for women signals higher metabolic risk — even at a 'normal' BMI." },
      { h: "What we do with it", p: "Every new member gets BMI, waist and a body-composition scan on day one. Try the calculator on our Fat Loss page to see where you stand on both scales." },
    ],
  },
  {
    slug: "strength-training-after-40",
    title: "Strength training after 40: what changes",
    date: "2026-09-28",
    read: "5 min",
    tag: "Fit at 40",
    image: img.restWall,
    excerpt: "Muscle and bone start to decline after 40. Lifting is the best way to slow it — if you train a little differently.",
    body: [
      { p: "From your 40s, muscle mass, bone density and recovery speed all start to drop. The good news: resistance training is the single most effective way to slow all three." },
      { h: "Pick joint-friendly lifts", p: "Trap-bar deadlifts, box squats, landmine presses and chest-supported rows give the same training effect as their classic versions with far less stress on knees, backs and shoulders." },
      { h: "Recover on purpose", p: "Leave a day between sessions that train the same pattern, deload every fourth week, and treat sleep and protein as part of the program." },
      { h: "Don't skip balance", p: "Single-leg work and quick, light movements keep you steady on your feet — the skill that matters most later in life." },
    ],
  },
  {
    slug: "your-first-crossfit-class",
    title: "What happens in your first CrossFit class",
    date: "2026-09-10",
    read: "3 min",
    tag: "CrossFit",
    image: img.battleRopes,
    excerpt: "Nervous about the whiteboard and the clock? Here's exactly how a class runs and how we scale it for you.",
    body: [
      { p: "Every class runs to the same structure, so after your first session nothing is a surprise." },
      { h: "Warm-up (10–15 min)", p: "Mobility and light versions of the day's movements, so your body and your technique are ready." },
      { h: "Skill or strength (15 min)", p: "A lift or gymnastics skill, coached in small groups. This is where technique is built." },
      { h: "The WOD (10–20 min)", p: "The workout of the day. Your coach picks the weight, reps or movement version that fits you — nobody does the 'Rx' version on day one." },
      { h: "Cool-down", p: "Stretching, a quick log of your score, and a high-five. That's it — see you tomorrow." },
    ],
  },
  {
    slug: "muay-thai-grading-explained",
    title: "Muay Thai grading, explained",
    date: "2026-08-22",
    read: "4 min",
    tag: "Muay Thai",
    image: img.fighter,
    excerpt: "Six Khan grades from first stance to fight-ready. What each one tests and how long it usually takes.",
    body: [
      { p: "Our Muay Thai pathway runs through six Khan grades. Each grading is a practical test on pads and in drills, assessed by a senior coach." },
      { h: "Khan 1–2: foundations", p: "Stance, guard, footwork, the basic punches, teep and roundhouse, then combinations. Expect three to four months per grade with two classes a week." },
      { h: "Khan 3: defence & sparring", p: "Parries, catches and counters. Passing Khan 3 clears you for controlled technical sparring." },
      { h: "Khan 4–6: clinch to fighter", p: "Clinch work, elbows, ring craft and finally coach approval for amateur competition." },
    ],
  },
];

export const getPost = (slug?: string) => posts.find((p) => p.slug === slug);

export type Photo = { src: string; cat: "KS Layout" | "Kanakapura" | "Training" | "Muay Thai"; caption: string };

export const gallery: Photo[] = [
  { src: img.gymDark, cat: "KS Layout", caption: "KS Layout — main floor" },
  { src: img.dumbbellRack, cat: "KS Layout", caption: "Dumbbell rack" },
  { src: img.gymMachines, cat: "Kanakapura", caption: "Kanakapura Road — machine zone" },
  { src: img.kettlebell, cat: "Training", caption: "Kettlebell work" },
  { src: img.padWork, cat: "Muay Thai", caption: "Pad rounds" },
  { src: img.squatBw, cat: "Training", caption: "Squat day" },
  { src: img.battleRopes, cat: "Kanakapura", caption: "Conditioning" },
  { src: img.fighter, cat: "Muay Thai", caption: "Fight prep" },
  { src: img.chalkBar, cat: "KS Layout", caption: "Platform" },
  { src: img.pullUp, cat: "Training", caption: "Pull-ups" },
  { src: img.punch, cat: "Muay Thai", caption: "Bag work" },
  { src: img.gymRacks, cat: "Kanakapura", caption: "Racks" },
  { src: img.overheadPress, cat: "Training", caption: "Overhead press" },
  { src: img.glovesRed, cat: "Muay Thai", caption: "Gloves up" },
  { src: img.backMuscles, cat: "Training", caption: "Back day" },
  { src: img.gymBright, cat: "Kanakapura", caption: "Cardio deck" },
];
