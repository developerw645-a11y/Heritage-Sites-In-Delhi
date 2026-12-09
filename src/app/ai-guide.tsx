import Ionicons from "@expo/vector-icons/Ionicons";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { AppText as Text } from "@/components/app-text";
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import { breakpoints, colors, radii, spacing, typography, typeScale } from "@/theme/tokens";

type GuideCitation = {
  siteSlug: string;
  siteName: string;
  sourceName: string;
};

type GuideMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: GuideCitation[];
};

const suggestedQuestions = [
  "Who commissioned Humayun's Tomb?",
  "What makes Qutb Minar distinctive?",
  "How did the Red Fort change over time?",
];

const endpoint = process.env.EXPO_PUBLIC_AI_GUIDE_ENDPOINT?.trim();

export default function AiGuideScreen() {
  const { width } = useWindowDimensions();
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<GuideMessage[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const isWide = width >= breakpoints.navigation;

  async function sendQuestion(text = question) {
    const trimmed = text.trim();
    if (!endpoint || !trimmed || isSending || trimmed.length > 500) return;

    const userMessage: GuideMessage = {
      id: `${Date.now()}-user`,
      role: "user",
      content: trimmed,
    };
    setMessages((current) => [...current, userMessage]);
    setQuestion("");
    setError("");
    setIsSending(true);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const result = (await response.json()) as {
        answer?: string;
        citations?: GuideCitation[];
        error?: string;
      };

      if (!response.ok || !result.answer) {
        throw new Error(result.error || "The guide could not answer right now. Please try again.");
      }

      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-assistant`,
          role: "assistant",
          content: result.answer!,
          citations: result.citations ?? [],
        },
      ]);
    } catch (sendError) {
      setError(
        sendError instanceof Error
          ? sendError.message
          : "The guide could not connect. Please try again.",
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <SiteHeader />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={[styles.content, isWide && styles.contentWide]}>
            <View style={styles.hero}>
              <View style={styles.iconWrap}>
                <Ionicons color={colors.gold} name="chatbubbles-outline" size={25} />
              </View>
              <Text style={styles.eyebrow}>DELHI, WITH CONTEXT</Text>
              <Text style={styles.title}>AI Heritage Guide</Text>
              <Text style={styles.description}>
                Ask about Delhi&apos;s heritage. Answers use the site histories in this guide and
                show the source names available for each place.
              </Text>
            </View>

            {!endpoint && (
              <View style={styles.setupNotice} accessibilityRole="summary">
                <Ionicons color={colors.forest} name="information-circle-outline" size={21} />
                <View style={styles.noticeCopy}>
                  <Text style={styles.noticeTitle}>The AI service is not connected yet</Text>
                  <Text style={styles.noticeText}>
                    Configure a Supabase Edge Function and its server-only AI key, then set
                    EXPO_PUBLIC_AI_GUIDE_ENDPOINT. See AI_SETUP.md. No key belongs in this app.
                  </Text>
                </View>
              </View>
            )}

            {messages.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.sectionTitle}>Start with a question</Text>
                <Text style={styles.emptyDescription}>
                  Answers can only draw on the heritage profiles available to the guide. Check
                  the listed sources for historical details.
                </Text>
                <View style={styles.suggestions}>
                  {suggestedQuestions.map((suggestion) => (
                    <Pressable
                      accessibilityRole="button"
                      disabled={!endpoint || isSending}
                      key={suggestion}
                      onPress={() => {
                        setQuestion(suggestion);
                        void sendQuestion(suggestion);
                      }}
                      style={[styles.suggestion, !endpoint && styles.disabled]}
                    >
                      <Text style={styles.suggestionText}>{suggestion}</Text>
                      <Ionicons color={colors.forest} name="arrow-up-outline" size={15} />
                    </Pressable>
                  ))}
                </View>
              </View>
            ) : (
              <View style={styles.messageList}>
                {messages.map((message) => (
                  <View
                    key={message.id}
                    style={[
                      styles.message,
                      message.role === "user" ? styles.userMessage : styles.assistantMessage,
                    ]}
                  >
                    <Text style={styles.messageLabel}>
                      {message.role === "user" ? "YOU" : "HERITAGE GUIDE"}
                    </Text>
                    <Text
                      style={[
                        styles.messageText,
                        message.role === "user" && styles.userMessageText,
                      ]}
                    >
                      {message.content}
                    </Text>
                    {!!message.citations?.length && (
                      <View style={styles.citations}>
                        <Text style={styles.citationHeading}>SOURCES TO CHECK</Text>
                        {message.citations.map((citation) => (
                          <Text
                            key={`${citation.siteSlug}-${citation.sourceName}`}
                            style={styles.citationText}
                          >
                            {citation.siteName} · {citation.sourceName}
                          </Text>
                        ))}
                      </View>
                    )}
                  </View>
                ))}
                {isSending && (
                  <View style={styles.loading}>
                    <ActivityIndicator color={colors.forest} size="small" />
                    <Text style={styles.loadingText}>Checking the heritage records…</Text>
                  </View>
                )}
              </View>
            )}

            {!!error && (
              <View style={styles.errorNotice} accessibilityRole="alert">
                <Ionicons color={colors.terracotta} name="alert-circle-outline" size={19} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            <View style={styles.composer}>
              <TextInput
                accessibilityLabel="Ask the AI Heritage Guide"
                editable={!!endpoint && !isSending}
                maxLength={500}
                multiline
                onChangeText={setQuestion}
                onSubmitEditing={() => void sendQuestion()}
                placeholder="Ask a question about Delhi's heritage…"
                placeholderTextColor={colors.muted}
                returnKeyType="send"
                style={styles.input}
                value={question}
              />
              <Pressable
                accessibilityLabel="Send question"
                accessibilityRole="button"
                disabled={!endpoint || !question.trim() || isSending}
                onPress={() => void sendQuestion()}
                style={[
                  styles.sendButton,
                  (!endpoint || !question.trim() || isSending) && styles.sendButtonDisabled,
                ]}
              >
                {isSending ? (
                  <ActivityIndicator color={colors.parchment} size="small" />
                ) : (
                  <Ionicons color={colors.parchment} name="arrow-up" size={20} />
                )}
              </Pressable>
            </View>
            <Text style={styles.disclaimer}>
              AI answers may be incomplete. Sources are listed by name, not linked to specific
              pages. Verify important facts with the source.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <MobileNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.parchment,
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
  },
  content: {
    alignSelf: "center",
    maxWidth: 760,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    width: "100%",
  },
  contentWide: {
    paddingTop: spacing.xl,
  },
  hero: {
    alignItems: "center",
    paddingBottom: spacing.lg,
  },
  iconWrap: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.lg,
    height: 54,
    justifyContent: "center",
    marginBottom: 15,
    width: 54,
  },
  eyebrow: {
    color: colors.terracotta,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  title: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: typeScale.title,
    fontWeight: "700",
    marginTop: 6,
    textAlign: "center",
  },
  description: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 8,
    maxWidth: 580,
    textAlign: "center",
  },
  setupNotice: {
    alignItems: "flex-start",
    backgroundColor: colors.forestTint,
    borderRadius: radii.md,
    flexDirection: "row",
    gap: 10,
    marginBottom: spacing.md,
    padding: 14,
  },
  noticeCopy: {
    flex: 1,
  },
  noticeTitle: {
    color: colors.forest,
    fontSize: 13,
    fontWeight: "700",
  },
  noticeText: {
    color: colors.ink,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },
  emptyState: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.md,
  },
  sectionTitle: {
    color: colors.forest,
    fontFamily: typography.displaySemibold,
    fontSize: 20,
  },
  emptyDescription: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 5,
  },
  suggestions: {
    gap: 8,
    marginTop: spacing.md,
  },
  suggestion: {
    alignItems: "center",
    borderColor: colors.stone,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 44,
    paddingHorizontal: 12,
  },
  suggestionText: {
    color: colors.forest,
    flex: 1,
    fontSize: 12,
    fontWeight: "600",
    marginRight: 8,
  },
  disabled: {
    opacity: 0.58,
  },
  messageList: {
    gap: 12,
    paddingVertical: spacing.sm,
  },
  message: {
    borderRadius: radii.lg,
    padding: spacing.md,
  },
  userMessage: {
    alignSelf: "flex-end",
    backgroundColor: colors.forest,
    maxWidth: "90%",
  },
  assistantMessage: {
    alignSelf: "stretch",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderWidth: 1,
  },
  messageLabel: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  messageText: {
    color: colors.ink,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 7,
  },
  userMessageText: {
    color: colors.parchment,
  },
  citations: {
    borderTopColor: colors.stone,
    borderTopWidth: 1,
    gap: 5,
    marginTop: 14,
    paddingTop: 10,
  },
  citationHeading: {
    color: colors.terracotta,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  citationText: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 17,
  },
  loading: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    paddingVertical: 8,
  },
  loadingText: {
    color: colors.muted,
    fontSize: 12,
  },
  errorNotice: {
    alignItems: "center",
    backgroundColor: "#F5E9E3",
    borderRadius: radii.md,
    flexDirection: "row",
    gap: 8,
    marginVertical: spacing.sm,
    padding: 12,
  },
  errorText: {
    color: colors.ink,
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
  },
  composer: {
    alignItems: "flex-end",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: "row",
    gap: 8,
    marginTop: spacing.md,
    padding: 8,
  },
  input: {
    color: colors.ink,
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    maxHeight: 120,
    minHeight: 44,
    paddingHorizontal: 8,
    paddingTop: 11,
  },
  sendButton: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.md,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  sendButtonDisabled: {
    opacity: 0.48,
  },
  disclaimer: {
    color: colors.muted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 8,
    textAlign: "center",
  },
});
