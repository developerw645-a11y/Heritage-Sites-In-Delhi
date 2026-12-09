import Ionicons from "@expo/vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import { heritageChallengeParts } from "@/features/games/challenge-parts";
import { colors, radii, spacing, typography, typeScale } from "@/theme/tokens";

type GameProgress = {
  best_score: number;
  attempts: number;
  completed_at: string | null;
};

function progressStorageKey(challengeId: string) {
  return `heritage-game-progress:${challengeId}`;
}

function isGameProgress(value: unknown): value is GameProgress {
  if (typeof value !== "object" || value === null) return false;
  const progress = value as Record<string, unknown>;
  return (
    typeof progress.best_score === "number" &&
    Number.isFinite(progress.best_score) &&
    typeof progress.attempts === "number" &&
    Number.isInteger(progress.attempts) &&
    (typeof progress.completed_at === "string" || progress.completed_at === null)
  );
}

async function readLocalProgress(challengeId: string) {
  const stored = await AsyncStorage.getItem(progressStorageKey(challengeId));
  if (!stored) return null;
  const progress: unknown = JSON.parse(stored);
  if (!isGameProgress(progress)) {
    throw new Error("Saved quiz progress could not be read. Clear this app's local storage and try again.");
  }
  return progress;
}

export default function GamesScreen() {
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);
  const [progressByPart, setProgressByPart] = useState<Record<string, GameProgress>>({});
  const [progressError, setProgressError] = useState<string | null>(null);
  const [isProgressLoading, setIsProgressLoading] = useState(true);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [result, setResult] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const selectedPart = heritageChallengeParts.find((part) => part.id === selectedPartId) ?? null;
  const selectedPartIndex = heritageChallengeParts.findIndex(
    (part) => part.id === selectedPartId,
  );
  const progress = selectedPart ? progressByPart[selectedPart.id] ?? null : null;
  const question = selectedPart?.questions[questionIndex] ?? null;
  const score = (selectedPart?.questions ?? []).reduce(
    (total, answer, index) =>
      total + (answers[index] === answer.answerIndex ? 1 : 0),
    0,
  );

  useEffect(() => {
    let active = true;
    void Promise.all(
      heritageChallengeParts.map(async (part) => [
        part.id,
        await readLocalProgress(part.id),
      ] as const),
    )
      .then((entries) => {
        if (!active) return;
        const nextProgress: Record<string, GameProgress> = {};
        for (const [partId, partProgress] of entries) {
          if (partProgress) nextProgress[partId] = partProgress;
        }
        setProgressByPart(nextProgress);
      })
      .catch((error: unknown) => {
        if (active) {
          setProgressError(
            error instanceof Error ? error.message : "Could not load saved quiz progress.",
          );
        }
      })
      .finally(() => {
        if (active) setIsProgressLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function saveProgress(finalScore: number) {
    if (!selectedPart) return;
    setProgressError(null);
    setIsSaving(true);
    try {
      const previous = await readLocalProgress(selectedPart.id);
      const nextProgress: GameProgress = {
        best_score: Math.max(previous?.best_score ?? 0, finalScore),
        attempts: (previous?.attempts ?? 0) + 1,
        completed_at: new Date().toISOString(),
      };
      await AsyncStorage.setItem(
        progressStorageKey(selectedPart.id),
        JSON.stringify(nextProgress),
      );
      setProgressByPart((current) => ({ ...current, [selectedPart.id]: nextProgress }));
    } catch (error) {
      setProgressError(
        error instanceof Error ? error.message : "Could not save your quiz progress.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  function openPart(partId: string) {
    setSelectedPartId(partId);
    setQuestionIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setResult(null);
    setProgressError(null);
  }

  function returnToParts() {
    setSelectedPartId(null);
    setQuestionIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setResult(null);
    setProgressError(null);
  }

  async function submitAnswer() {
    if (!selectedPart || selectedAnswer === null) return;
    const nextAnswers = [...answers, selectedAnswer];
    setAnswers(nextAnswers);
    if (questionIndex < selectedPart.questions.length - 1) {
      setQuestionIndex((index) => index + 1);
      setSelectedAnswer(null);
      return;
    }

    const finalScore = nextAnswers.reduce(
      (total, answer, index) =>
        total + (answer === selectedPart.questions[index]?.answerIndex ? 1 : 0),
      0,
    );
    await saveProgress(
      Math.round((finalScore / selectedPart.questions.length) * 100),
    );
    setResult(finalScore);
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <SiteHeader />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.eyebrow}>PLAY AND LEARN</Text>
          <Text style={styles.title}>Heritage Club Quiz</Text>
          <Text style={styles.intro}>
            Five practice parts, with 20 source-backed questions each. These cover
            commonly tested heritage facts; they are practice, not predictions of a
            specific competition. No sign-in is needed.
          </Text>

          {progressError ? <Text style={styles.error}>{progressError}</Text> : null}
          {!selectedPart ? (
            <View style={styles.partList}>
              {heritageChallengeParts.map((part, index) => {
                const partProgress = progressByPart[part.id];
                return (
                  <Pressable
                    accessibilityRole="button"
                    key={part.id}
                    onPress={() => openPart(part.id)}
                    style={styles.partCard}
                  >
                    <View style={styles.partCardHeader}>
                      <Text style={styles.partNumber}>PART {index + 1}</Text>
                      <Text style={styles.partMeta}>
                        {partProgress ? `${partProgress.best_score}% BEST` : "NOT PLAYED"}
                      </Text>
                    </View>
                    <Text style={styles.partTitle}>{part.title}</Text>
                    <Text style={styles.partDescription}>{part.description}</Text>
                    <Text style={styles.partMeta}>
                      20 QUESTIONS{partProgress ? ` · ${partProgress.attempts} ATTEMPTS` : ""}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ) : (
            <>
              <View style={styles.partHeading}>
                <Pressable
                  accessibilityRole="button"
                  onPress={returnToParts}
                  style={styles.backButton}
                >
                  <Ionicons color={colors.forest} name="arrow-back" size={16} />
                  <Text style={styles.backButtonText}>All parts</Text>
                </Pressable>
                <Text style={styles.eyebrow}>
                  PART {selectedPartIndex + 1} OF {heritageChallengeParts.length}
                </Text>
                <Text style={styles.title}>{selectedPart.title}</Text>
                <Text style={styles.intro}>{selectedPart.description}</Text>
              </View>

              {isProgressLoading ? (
                <View style={styles.centeredCard}>
                  <ActivityIndicator color={colors.forest} />
                  <Text style={styles.helper}>Loading saved score…</Text>
                </View>
              ) : (
                <View style={styles.progressCard}>
                  <View>
                    <Text style={styles.progressLabel}>YOUR BEST SCORE</Text>
                    <Text style={styles.progressScore}>
                      {progress ? `${progress.best_score}%` : "—"}
                    </Text>
                  </View>
                  <View style={styles.progressDivider} />
                  <View>
                    <Text style={styles.progressLabel}>ATTEMPTS</Text>
                    <Text style={styles.progressScore}>{progress?.attempts ?? 0}</Text>
                  </View>
                </View>
              )}

              <View style={styles.challengeCard}>
                <View style={styles.challengeHeader}>
                  <View style={styles.challengeIcon}>
                    <Ionicons color={colors.gold} name="school-outline" size={24} />
                  </View>
                  <Text style={styles.challengeTag}>
                    {selectedPart.questions.length} QUESTIONS
                  </Text>
                </View>
                {question && result === null ? (
                  <>
                    <View style={styles.questionHeader}>
                      <Text style={styles.questionCount}>
                        QUESTION {questionIndex + 1} OF {selectedPart.questions.length}
                      </Text>
                      <Text style={styles.questionCount}>SCORE {score}</Text>
                    </View>
                    <View style={styles.progressTrack}>
                      <View
                        style={[
                          styles.progressFill,
                          {
                            width: `${((questionIndex + 1) / selectedPart.questions.length) * 100}%`,
                          },
                        ]}
                      />
                    </View>
                    <Text style={styles.question}>{question.question}</Text>
                    <View style={styles.options}>
                      {question.options.map((option, index) => {
                        const selected = selectedAnswer === index;
                        const correct =
                          selectedAnswer !== null && index === question.answerIndex;
                        const incorrect = selected && index !== question.answerIndex;
                        return (
                          <Pressable
                            accessibilityRole="radio"
                            accessibilityState={{
                              checked: selected,
                              disabled: selectedAnswer !== null,
                            }}
                            disabled={selectedAnswer !== null}
                            key={option}
                            onPress={() => setSelectedAnswer(index)}
                            style={[
                              styles.option,
                              selected && styles.optionSelected,
                              correct && styles.optionCorrect,
                              incorrect && styles.optionIncorrect,
                            ]}
                          >
                            <View style={styles.optionMarker}>
                              <Text style={styles.optionLetter}>
                                {String.fromCharCode(65 + index)}
                              </Text>
                            </View>
                            <Text style={styles.optionText}>{option}</Text>
                          </Pressable>
                        );
                      })}
                    </View>
                    {selectedAnswer !== null ? (
                      <View style={styles.explanation}>
                        <Text style={styles.explanationText}>
                          {selectedAnswer === question.answerIndex ? "Correct. " : "Not quite. "}
                          {question.explanation}
                        </Text>
                        <Text style={styles.sourceText}>
                          Sources: {question.sources.join(" · ")}
                        </Text>
                      </View>
                    ) : null}
                    {progressError ? <Text style={styles.error}>{progressError}</Text> : null}
                    <Pressable
                      accessibilityRole="button"
                      disabled={selectedAnswer === null || isSaving}
                      onPress={() => void submitAnswer()}
                      style={[
                        styles.primaryButton,
                        (selectedAnswer === null || isSaving) && styles.disabledButton,
                      ]}
                    >
                      {isSaving ? (
                        <ActivityIndicator color={colors.parchment} />
                      ) : (
                        <>
                          <Text style={styles.primaryButtonText}>
                            {questionIndex === selectedPart.questions.length - 1
                              ? "Finish part"
                              : "Continue"}
                          </Text>
                          <Ionicons color={colors.parchment} name="arrow-forward" size={16} />
                        </>
                      )}
                    </Pressable>
                  </>
                ) : result !== null ? (
                  <View style={styles.resultPanel}>
                    <Ionicons color={colors.forest} name="ribbon-outline" size={36} />
                    <Text style={styles.resultTitle}>Part complete</Text>
                    <Text style={styles.resultScore}>
                      {result} / {selectedPart.questions.length} correct
                    </Text>
                    <Text style={styles.cardCopy}>
                      {progressError
                        ? "Your result is shown, but the score could not be saved on this device."
                        : "Your best score and attempts are saved on this device."}
                    </Text>
                    {progressError ? <Text style={styles.error}>{progressError}</Text> : null}
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => openPart(selectedPart.id)}
                      style={styles.secondaryButton}
                    >
                      <Text style={styles.secondaryButtonText}>Try this part again</Text>
                    </Pressable>
                    <Pressable
                      accessibilityRole="button"
                      onPress={returnToParts}
                      style={styles.secondaryButton}
                    >
                      <Text style={styles.secondaryButtonText}>Choose another part</Text>
                    </Pressable>
                  </View>
                ) : (
                  <Text style={styles.error}>This quiz part has no questions available.</Text>
                )}
              </View>
            </>
          )}
        </View>
      </ScrollView>
      <MobileNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.parchment,
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  content: {
    alignSelf: "center",
    gap: spacing.md,
    maxWidth: 840,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xl,
    width: "100%",
  },
  partList: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  partCard: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.xl,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.lg,
  },
  partCardHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  partNumber: {
    color: colors.terracotta,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.3,
  },
  partTitle: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 23,
    fontWeight: "700",
  },
  partDescription: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
  partMeta: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  partHeading: {
    gap: spacing.sm,
  },
  backButton: {
    alignItems: "center",
    alignSelf: "flex-start",
    flexDirection: "row",
    gap: spacing.xs,
    marginBottom: spacing.xs,
    minHeight: 40,
  },
  backButtonText: {
    color: colors.forest,
    fontSize: 13,
    fontWeight: "700",
  },
  eyebrow: {
    color: colors.terracotta,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.6,
  },
  title: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: typeScale.title,
    fontWeight: "700",
  },
  intro: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
    marginTop: -7,
    maxWidth: 640,
  },
  centeredCard: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.xl,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.md,
    justifyContent: "center",
    marginTop: spacing.sm,
    minHeight: 120,
    padding: spacing.lg,
    width: "100%",
  },
  cardCopy: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  primaryButton: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: colors.forest,
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: 9,
    justifyContent: "center",
    marginTop: spacing.md,
    minHeight: 48,
    paddingHorizontal: 20,
  },
  disabledButton: {
    opacity: 0.55,
  },
  primaryButtonText: {
    color: colors.parchment,
    fontSize: 13,
    fontWeight: "700",
  },
  secondaryButton: {
    alignItems: "center",
    borderColor: colors.stone,
    borderRadius: radii.pill,
    borderWidth: 1,
    justifyContent: "center",
    marginTop: spacing.md,
    minHeight: 46,
    paddingHorizontal: 18,
  },
  secondaryButtonText: {
    color: colors.forest,
    fontSize: 13,
    fontWeight: "700",
  },
  error: {
    color: colors.terracotta,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 9,
  },
  helper: {
    color: colors.muted,
    fontSize: 13,
  },
  progressCard: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.lg,
    flexDirection: "row",
    justifyContent: "space-evenly",
    padding: spacing.md,
  },
  progressLabel: {
    color: colors.parchment,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1,
    textAlign: "center",
  },
  progressScore: {
    color: colors.gold,
    fontFamily: typography.display,
    fontSize: 25,
    fontWeight: "700",
    marginTop: 4,
    textAlign: "center",
  },
  progressDivider: {
    backgroundColor: "#FFFFFF55",
    height: 42,
    width: 1,
  },
  challengeCard: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.xl,
    borderWidth: 1,
    marginTop: spacing.xs,
    padding: spacing.lg,
  },
  challengeHeader: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  challengeIcon: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.md,
    height: 46,
    justifyContent: "center",
    width: 46,
  },
  challengeTag: {
    color: colors.terracotta,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.1,
  },
  challengeTitle: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 25,
    fontWeight: "700",
    marginTop: spacing.md,
  },
  questionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.lg,
  },
  questionCount: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.7,
  },
  progressTrack: {
    backgroundColor: colors.stone,
    borderRadius: radii.pill,
    height: 6,
    marginTop: 9,
    overflow: "hidden",
  },
  progressFill: {
    backgroundColor: colors.gold,
    borderRadius: radii.pill,
    height: "100%",
  },
  question: {
    color: colors.ink,
    fontFamily: typography.displaySemibold,
    fontSize: 22,
    lineHeight: 30,
    marginTop: spacing.lg,
  },
  options: {
    gap: 9,
    marginTop: spacing.md,
  },
  option: {
    alignItems: "center",
    backgroundColor: colors.parchment,
    borderColor: colors.stone,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    minHeight: 52,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  optionSelected: {
    borderColor: colors.forest,
  },
  optionCorrect: {
    backgroundColor: colors.forestTint,
    borderColor: colors.forest,
  },
  optionIncorrect: {
    backgroundColor: "#F5E9E3",
    borderColor: colors.terracotta,
  },
  optionMarker: {
    alignItems: "center",
    borderColor: colors.stone,
    borderRadius: radii.pill,
    borderWidth: 1,
    height: 28,
    justifyContent: "center",
    width: 28,
  },
  optionLetter: {
    color: colors.forest,
    fontSize: 11,
    fontWeight: "700",
  },
  optionText: {
    color: colors.ink,
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  explanation: {
    backgroundColor: colors.forestTint,
    borderRadius: radii.md,
    marginTop: spacing.md,
    padding: spacing.md,
  },
  explanationText: {
    color: colors.forest,
    fontSize: 13,
    lineHeight: 20,
  },
  sourceText: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 8,
  },
  resultPanel: {
    alignItems: "center",
    paddingVertical: spacing.xl,
  },
  resultTitle: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 25,
    fontWeight: "700",
    marginTop: spacing.sm,
  },
  resultScore: {
    color: colors.terracotta,
    fontSize: 18,
    fontWeight: "700",
    marginTop: 8,
  },
});
