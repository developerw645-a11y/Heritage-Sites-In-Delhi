export type ComparisonSliderPosition = number;

export function clampSliderPosition(value: number) {
  return Math.max(0, Math.min(100, value));
}

export function keyboardSliderPosition(current: number, key: string) {
  if (key === "ArrowLeft" || key === "A") return clampSliderPosition(current - 2);
  if (key === "ArrowRight" || key === "D") return clampSliderPosition(current + 2);
  if (key === "Home") return 0;
  if (key === "End") return 100;
  return current;
}
