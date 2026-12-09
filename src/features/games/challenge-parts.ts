import { additionalHeritageChallenges } from "./additional-challenges";
import { heritageChallenge } from "./challenges";

export const heritageChallengeParts = [
  heritageChallenge,
  ...additionalHeritageChallenges,
] as const;
