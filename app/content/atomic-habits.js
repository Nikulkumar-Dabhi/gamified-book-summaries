/**
 * Atomic Habits - Gamified lesson & exercise content
 * Based on "Atomic Habits" by James Clear
 */

const ATOMIC_HABITS = {
  id: 'atomic-habits',
  title: 'Atomic Habits',
  author: 'James Clear',
  subtitle: 'Tiny Changes, Remarkable Results',
  totalXP: 0, // computed from lessons
  lessons: [
    {
      id: 'intro',
      title: 'The Power of Tiny Gains',
      xp: 20,
      tips: [
        {
          type: 'quote',
          text: 'Habits are the compound interest of self-improvement.',
        },
        {
          type: 'fact',
          text: 'Getting 1% better every day for a year makes you 37 times better. Getting 1% worse every day leaves you at nearly zero.',
        },
        {
          type: 'tip',
          text: 'Forget goals. Focus on systems. Goals are the results you want; systems are the processes that lead to those results.',
        },
      ],
      exercises: [
        {
          type: 'multiple',
          question: 'What happens if you get 1% better every day for a year?',
          options: ['You double your skills', 'You become 37 times better', 'You improve by 100%', 'You stay the same'],
          correct: 1,
        },
        {
          type: 'multiple',
          question: 'What should you focus on more than goals?',
          options: ['Big wins', 'Systems and processes', 'Other people\'s success', 'Mistakes'],
          correct: 1,
        },
      ],
    },
    {
      id: 'four-laws',
      title: 'The Four Laws of Behavior Change',
      xp: 25,
      tips: [
        {
          type: 'fact',
          text: 'Every habit has four steps: Cue (trigger) → Craving (motivation) → Response (action) → Reward (satisfaction).',
        },
        {
          type: 'tip',
          text: 'To build a good habit: Make it Obvious, Attractive, Easy, Satisfying. To break a bad habit: Make it Invisible, Unattractive, Hard, Unsatisfying.',
        },
      ],
      exercises: [
        {
          type: 'multiple',
          question: 'What is the first step in the habit loop?',
          options: ['Reward', 'Craving', 'Cue', 'Response'],
          correct: 2,
        },
        {
          type: 'multiple',
          question: 'To build a good habit, you should make it:',
          options: ['Invisible and hard', 'Obvious and easy', 'Unattractive', 'Unsatisfying'],
          correct: 1,
        },
      ],
    },
    {
      id: 'habit-stacking',
      title: 'Habit Stacking & Cues',
      xp: 25,
      tips: [
        {
          type: 'tip',
          text: 'Habit stacking: "After [CURRENT HABIT], I will [NEW HABIT]." Example: After I pour my coffee, I will read one page.',
        },
        {
          type: 'fact',
          text: 'Environment design beats motivation. Make the cue for good habits obvious and the cue for bad habits invisible.',
        },
      ],
      exercises: [
        {
          type: 'multiple',
          question: 'Which is the best use of habit stacking?',
          options: ['After I wake up, I will run a marathon', 'After I brush my teeth, I will floss one tooth', 'After I sit down for dinner, I will name one thing I\'m grateful for', 'After I sleep, I will meditate for 2 hours'],
          correct: 2,
        },
        {
          type: 'multiple',
          question: 'What matters more than motivation for building habits?',
          options: ['Willpower', 'Environment design', 'Goals', 'Rewards'],
          correct: 1,
        },
      ],
    },
    {
      id: 'two-minute',
      title: 'The Two-Minute Rule',
      xp: 25,
      tips: [
        {
          type: 'tip',
          text: 'Scale every habit down to a 2-minute version. "Read before bed" → "Read one page." "Run a marathon" → "Put on your running shoes."',
        },
        {
          type: 'quote',
          text: 'A habit must be established before it can be improved.',
        },
      ],
      exercises: [
        {
          type: 'multiple',
          question: 'The Two-Minute Rule says you should:',
          options: ['Only do habits for 2 minutes', 'Scale habits down to a 2-minute version to get started', 'Set a 2-minute timer for every habit', 'Do 2 habits per day'],
          correct: 1,
        },
        {
          type: 'multiple',
          question: 'What should you do before improving a habit?',
          options: ['Set a big goal', 'Establish the habit first', 'Tell everyone about it', 'Buy new gear'],
          correct: 1,
        },
      ],
    },
    {
      id: 'identity',
      title: 'Identity-Based Habits',
      xp: 30,
      tips: [
        {
          type: 'tip',
          text: 'Focus on who you wish to become, not what you want to achieve. "I am a reader" beats "I want to read 20 books."',
        },
        {
          type: 'fact',
          text: 'Every action is a vote for the type of person you want to become. Small wins build identity.',
        },
      ],
      exercises: [
        {
          type: 'multiple',
          question: 'Identity-based habits focus on:',
          options: ['How many goals you hit', 'Who you wish to become', 'What others think', 'Your past failures'],
          correct: 1,
        },
        {
          type: 'multiple',
          question: 'Each small habit is like a:',
          options: ['Task to finish', 'Vote for the person you want to become', 'Step backward', 'Random action'],
          correct: 1,
        },
      ],
    },
    {
      id: 'tracking',
      title: 'Track & Never Break the Chain',
      xp: 30,
      tips: [
        {
          type: 'tip',
          text: 'Track your habits. What gets measured gets managed. Don\'t break the chain—one miss is okay, two in a row is the start of a new habit (of quitting).',
        },
        {
          type: 'fact',
          text: 'Make habits satisfying: immediate rewards (e.g. ticking a box) help. Make bad habits unsatisfying: add a cost or accountability.',
        },
      ],
      exercises: [
        {
          type: 'multiple',
          question: 'Why is habit tracking useful?',
          options: ['It looks good', 'What gets measured gets managed', 'It replaces the habit', 'It takes less time'],
          correct: 1,
        },
        {
          type: 'multiple',
          question: 'After missing a habit once, you should:',
          options: ['Give up', 'Try to never miss two in a row', 'Start over from day 1', 'Double the habit next time'],
          correct: 1,
        },
      ],
    },
  ],
};

// Compute total XP
ATOMIC_HABITS.totalXP = ATOMIC_HABITS.lessons.reduce((sum, l) => sum + l.xp, 0);

if (typeof module !== 'undefined' && module.exports) module.exports = { ATOMIC_HABITS };
if (typeof window !== 'undefined') window.ATOMIC_HABITS = ATOMIC_HABITS;
