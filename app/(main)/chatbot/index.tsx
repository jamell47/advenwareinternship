import React, { useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ACLButton } from "../../src/components/ACLButton";

const botResponses: Record<string, string> = {
  "how do i apply": "To apply for an internship, browse available opportunities, select one, and complete the application form with your personal and academic information.",
  "what documents do i need": "Typically you need: 1) Student ID, 2) Introduction letter, 3) CV/Resume, 4) Academic certificates. The exact requirements will be shown after you apply.",
  "how much does internship placement cost": "The internship application fee is KSh 3,000. Payment is made via M-Pesa after your application is submitted.",
  "how do i pay": "After submitting your application, go to the Payment screen, enter your M-Pesa number, and initiate payment. Follow the prompts on your phone.",
  "how do i upload documents": "Go to the Documents section, tap 'Upload Document', select a file from your device, and submit. The backend will confirm once uploaded.",
  "how do i check my application": "Go to the Applications tab from the bottom navigation. You'll see all your internship applications with their current status.",
  "what does under review mean": "Under Review means your application is being evaluated by our team. This typically takes 3-5 business days. You'll be notified when the status changes.",
  "how do i check my progress": "Go to the Progress tab in the bottom navigation. It shows your progress through each stage of the internship process.",
  "how do i contact support": "Go to the Support page for WhatsApp, email, and chat options. You can also chat with our support bot here.",
};

export default function ChatbotScreen() {
  const router = useRouter();
  const { isAuthenticated } = useInternshipAuth();
  const [messages, setMessages] = useState<Array<{ text: string; isBot: boolean }>>([
    { text: "Hello! I'm your internship support assistant. How can I help you?", isBot: true },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollToEnd({ animated: true });
    }
  }, [messages, thinking]);

  if (!isAuthenticated) return null;

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { text: userMsg, isBot: false }]);
    setThinking(true);

    try {
      // Save message to backend if needed
      // await internshipApiClient.post("/messaging/chatbot", { message: userMsg });
    } catch { /* ignore */ }

    setTimeout(() => {
      const key = userMsg.toLowerCase();
      let response = "I'm sorry, I didn't understand that. Could you rephrase your question?";
      for (const [trigger, reply] of Object.entries(botResponses)) {
        if (key.includes(trigger)) {
          response = reply;
          break;
        }
      }
      setThinking(false);
      setMessages((prev) => [...prev, { text: response, isBot: true }]);
    }, 800);
  };

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Support Assistant</Text>
          <View style={styles.statusDot} />
        </View>
        <ScrollView ref={scrollRef} style={styles.messages} contentContainerStyle={styles.messagesContent}>
          {messages.map((msg, i) => (
            <View key={i} style={[styles.message, msg.isBot ? styles.botMessage : styles.userMessage]}>
              <Text style={[styles.messageText, msg.isBot ? styles.botText : styles.userText]}>{msg.text}</Text>
            </View>
          ))}
          {thinking ? (
            <View style={[styles.message, styles.botMessage]}>
              <Text style={styles.botText}>Typing...</Text>
            </View>
          ) : null}
        </ScrollView>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <View style={styles.inputContainer}>
            <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
              <Ionicons name="send" size={20} color={colors.neutrals.white} />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: "row", alignItems: "center", padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.divider, justifyContent: "space-between" },
  headerTitle: { fontSize: fontSizes.md, fontWeight: fontWeights.bold, color: colors.text },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success },
  messages: { flex: 1 },
  messagesContent: { padding: spacing.lg },
  message: { maxWidth: "80%", padding: spacing.md, borderRadius: 12, marginBottom: spacing.sm },
  botMessage: { alignSelf: "flex-start", backgroundColor: colors.surface },
  userMessage: { alignSelf: "flex-end", backgroundColor: colors.primary },
  messageText: { fontSize: fontSizes.md },
  botText: { color: colors.text },
  userText: { color: colors.neutrals.white },
  inputContainer: { flexDirection: "row", padding: spacing.md, borderTopWidth: 1, borderTopColor: colors.divider, justifyContent: "flex-end" },
  sendButton: { backgroundColor: colors.primary, borderRadius: 20, width: 40, height: 40, alignItems: "center", justifyContent: "center" },
});
