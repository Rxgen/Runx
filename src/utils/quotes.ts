const QUOTES = [
  'Every mile begins with a single step.',
  'Your only limit is you.',
  'Progress, not perfection.',
  'Strong today, stronger tomorrow.',
  'The body achieves what the mind believes.',
  'Small steps lead to big changes.',
  'You are stronger than you think.',
  'Consistency beats intensity.',
];

export function getRandomQuote(): string {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}
