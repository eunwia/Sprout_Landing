export const INTY_MODES = [
  {
    id: 'walk',
    label: 'Walking',
    asset: '/assets/inty_stand_still.webp',
    animClass: 'anim-walk',
    roams: true,
    speedMs: 1400,
    speech:
      'Tap anywhere on the grass and I will trot right over! One step closer to 300 OJT hours!',
    pokeLines: [
      'Boing! Ready to clock in today?',
      'Hehe! Keep that OJT streak alive!',
      'Small daily steps grow big careers!',
    ],
  },
  {
    id: 'paperwork',
    label: 'Paperwork Hustle',
    asset: '/assets/inty_paperworks.webp',
    animClass: 'anim-paperwork',
    roams: true,
    speedMs: 1100,
    speech:
      'Whoa—carrying your MOA, DTR, and endorsement letters! Good thing Sprout tracks them all!',
    pokeLines: [
      'Careful! Don’t let the signed DTR fly away!',
      '4 approved documents = Paperwork Pro badge!',
      'Submitted → Approved = +50 XP!',
    ],
  },
  {
    id: 'working',
    label: 'In the Zone',
    asset: '/assets/inty_working.webp',
    animClass: 'anim-work',
    roams: false,
    speech:
      'Shift timer is ticking! Even if you swipe up to go Home, Sprout auto-saves every second.',
    pokeLines: [
      '+25 XP per hour logged! You got this!',
      'Remember to hydrate while coding!',
      'Focus mode ON!',
    ],
  },
  {
    id: 'coffee',
    label: 'Coffee Break',
    asset: '/assets/inty_coffee_break.webp',
    animClass: 'anim-coffee',
    roams: false,
    speech:
      'Timer paused for a breather! Stretch your shoulders and enjoy a warm cup of coffee.',
    pokeLines: [
      'Rest days count for your wellbeing too!',
      'Sip, breathe, then crush the afternoon shift!',
      'Zero guilt—just resume when you’re ready!',
    ],
  },
  {
    id: 'notes',
    label: 'Taking Notes',
    asset: '/assets/inty_taking_notes.webp',
    animClass: 'anim-notes',
    roams: false,
    speech:
      'Jotting down 2 bullet points before clocking out makes your weekly report write itself!',
    pokeLines: [
      '+30 bonus XP for every daily journal entry!',
      'Tap the cute calendar icon to browse past logs!',
      'Swipe left on any entry to delete with a safety check!',
    ],
  },
  {
    id: 'celebrate',
    label: 'Milestone Party',
    asset: '/assets/inty_milestone_achieved.webp',
    animClass: 'anim-celebrate',
    roams: false,
    speech:
      'Woohoo!! Another 40-hour week unlocked! Let’s spend those Leaf Coins in the Sprout Shop!',
    pokeLines: [
      'Confetti time!! You’re unstoppable!',
      'Seedling → Sprout → Sapling → Tree!',
      'Every hour brings you closer to graduation!',
    ],
  },
];

export const RANKS = [
  {
    name: 'Seedling',
    xp: '0 – 300 XP',
    tagline: 'Just planted and ready to grow!',
    color: '#58CC02',
    soft: 'var(--primary-soft)',
  },
  {
    name: 'Sprout',
    xp: '300 – 900 XP',
    tagline: 'Building strong daily OJT habits.',
    color: '#1CB0F6',
    soft: 'var(--sky-soft)',
  },
  {
    name: 'Sapling',
    xp: '900 – 1,800 XP',
    tagline: 'Growing tall with real-world skills!',
    color: '#CE82FF',
    soft: 'var(--purple-soft)',
  },
  {
    name: 'Tree',
    xp: '1,800+ XP',
    tagline: 'Full-grown OJT pro. Unstoppable!',
    color: '#FFC800',
    soft: 'var(--amber-soft)',
  },
];

export const BADGES = [
  { title: 'First Day', color: '#58CC02' },
  { title: '1 Week Streak', color: '#FF9600' },
  { title: '50 Hours', color: '#1CB0F6' },
  { title: 'Halfway There', color: '#CE82FF' },
  { title: 'Paperwork Pro', color: '#FFC800' },
  { title: 'Completed OJT', color: '#FF4B4B' },
];

export const FAQ_ITEMS = [
  {
    q: 'How is Sprout different from a spreadsheet or notes app?',
    a: 'Spreadsheets feel like extra homework. Sprout turns your internship into a playful path with Inty cheering you on—combining a live Clock In/Out timer, Daily Journal with a cute expandable calendar, Requirements checklist, and XP rewards in one place.',
  },
  {
    q: 'Does it really work 100% offline?',
    a: 'Yes! All your logs, hours, checklists, and student profile are stored locally on your device using Hive. No Wi-Fi at your internship office? No problem at all.',
  },
  {
    q: 'How much phone storage does Sprout take?',
    a: 'Sprout is super lightweight—around ~17 MB for the Android APK, and even a full semester of daily OJT logs takes less than 1 MB of storage.',
  },
  {
    q: 'What if I accidentally close the app while my timer is running?',
    a: 'Sprout automatically saves your active shift timer to local storage. When you reopen the app, Inty greets you with a Welcome Back popup so you can resume, save, or discard without losing a single minute.',
  },
  {
    q: 'Will Sprout be available on Android and iOS?',
    a: 'Android APK is launching first as soon as final polish is complete! The Flutter codebase already supports iOS, with TestFlight / App Store distribution planned next.',
  },
];
