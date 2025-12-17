import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateScore(
  val: number, 
  weight: number
): number {
  // Likert 1-5. Neutral is 3.
  // Value - 3 gives range [-2, 2].
  // Multiplied by weight.
  return (val - 3) * weight;
}

export function calculateKinkScore(answers: Record<string, number>): number {
  let score = 0;
  
  // Heuristic based on "Taboo Test" logic provided:
  // "Very vanilla things are slight negative impacts"
  // "Squared numbers because non-linear increase"
  // Map 1-5 scale to points:
  // 5 (Strongly Agree): +20 points (High kink)
  // 4 (Agree): +10 points
  // 3 (Neutral): 0 points
  // 2 (Disagree): -2 points
  // 1 (Strongly Disagree): -5 points (Vanilla)
  
  const pointMap: Record<number, number> = {
    5: 20,
    4: 10,
    3: 0,
    2: -2,
    1: -5
  };

  Object.values(answers).forEach(val => {
    score += pointMap[val] || 0;
  });

  return score;
}
