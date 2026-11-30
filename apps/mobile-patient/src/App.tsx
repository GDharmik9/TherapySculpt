import { useState } from 'react';
import { Linking, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import Constants from 'expo-constants';

const patientAppUrl = typeof Constants.expoConfig?.extra?.patientAppUrl === 'string'
  ? Constants.expoConfig.extra.patientAppUrl
  : 'http://localhost:3000';

const features = [
  { title: 'Wellbeing check', description: 'PHQ-9 and GAD-7 screening with a preventive healthspan index.', route: 'screeners' },
  { title: 'Calm-mind studio', description: 'Guided box breathing, grounding, and CBT micro-chapters.', route: 'calm-mind' },
  { title: 'My safety plan', description: 'Warning signs, coping steps, trusted contacts, and means safety.', route: 'safety-plan' },
  { title: 'Privacy and consent', description: 'Review what you want to share for clinician or primary-care support.', route: 'consent' },
];

export default function App() {
  const [showCrisisHelp, setShowCrisisHelp] = useState(false);
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.eyebrow}>THERAPYSCULPT · PATIENT DEMO</Text>
        <Text style={styles.title}>Your wellbeing, one small step at a time.</Text>
        <Text style={styles.subtitle}>Screening, resilience guidance, calming tools, and a safety plan. This is a demo companion—not a diagnosis or emergency service.</Text>
        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>PREVENTIVE HEALTHSPAN PREVIEW</Text>
          <View style={styles.scoreRow}><Text style={styles.score}>23</Text><Text style={styles.scoreOutOf}>/ 100</Text></View>
          <Text style={styles.scoreNote}>Synthetic demo result · Optimal resilience · 100% demo signal confidence</Text>
          <Text style={styles.scoreExplanation}>Combines psychometric, autonomic, and optional metabolic context to support a preventive wellbeing conversation.</Text>
        </View>
        <Text style={styles.sectionTitle}>What would you like to do?</Text>
        {features.map((feature) => (
          <Pressable key={feature.route} style={({ pressed }) => [styles.featureCard, pressed && styles.pressed]} onPress={() => Linking.openURL(`${patientAppUrl}/en/${feature.route}?demo=PATIENT`)} accessibilityRole="button">
            <Text style={styles.featureTitle}>{feature.title}</Text>
            <Text style={styles.featureDescription}>{feature.description}</Text>
            <Text style={styles.featureAction}>Open in the patient web demo →</Text>
          </Pressable>
        ))}
        <Pressable style={styles.crisisButton} onPress={() => setShowCrisisHelp((value) => !value)} accessibilityRole="button"><Text style={styles.crisisButtonText}>{showCrisisHelp ? 'Hide emergency support' : 'I need urgent support'}</Text></Pressable>
        {showCrisisHelp && <View style={styles.crisisCard}>
          <Text style={styles.crisisTitle}>Immediate support options</Text>
          <Text style={styles.crisisText}>If you may hurt yourself or are in immediate danger, contact local emergency services now. India: 112 · Tele-MANAS: 14416. US: 911 · 988.</Text>
          <Pressable onPress={() => Linking.openURL('tel:14416')}><Text style={styles.phoneLink}>Call Tele-MANAS 14416</Text></Pressable>
          <Pressable onPress={() => Linking.openURL('tel:112')}><Text style={styles.phoneLink}>Call National Emergency 112</Text></Pressable>
          <Text style={styles.crisisText}>Move away from anything you could use to hurt yourself and stay with a trusted person while help connects.</Text>
        </View>}
        <Text style={styles.footer}>Synthetic demo data only. The full jury journey is available in the responsive patient web app.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f4f7fb' },
  container: { padding: 20, paddingBottom: 40 },
  eyebrow: { color: '#047857', fontSize: 12, fontWeight: '800', letterSpacing: 1.2, marginTop: 12 },
  title: { color: '#0f172a', fontSize: 34, fontWeight: '800', lineHeight: 42, marginTop: 14 },
  subtitle: { color: '#526078', fontSize: 16, lineHeight: 25, marginTop: 12 },
  scoreCard: { backgroundColor: '#1e3a8a', borderRadius: 18, padding: 22, marginTop: 24 },
  scoreLabel: { color: '#bfdbfe', fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  scoreRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 10 },
  score: { color: '#ffffff', fontSize: 58, fontWeight: '800' },
  scoreOutOf: { color: '#bfdbfe', fontSize: 20, marginLeft: 8 },
  scoreNote: { color: '#6ee7b7', fontWeight: '700', marginTop: 8, lineHeight: 22 },
  scoreExplanation: { color: '#dbeafe', fontSize: 14, lineHeight: 22, marginTop: 12 },
  sectionTitle: { color: '#172554', fontSize: 22, fontWeight: '800', marginTop: 28, marginBottom: 12 },
  featureCard: { backgroundColor: '#ffffff', borderRadius: 14, padding: 18, marginBottom: 12, borderWidth: 1, borderColor: '#dbe4ef' },
  pressed: { opacity: 0.75 },
  featureTitle: { color: '#172554', fontSize: 19, fontWeight: '800' },
  featureDescription: { color: '#526078', fontSize: 14, lineHeight: 22, marginTop: 6 },
  featureAction: { color: '#1d4ed8', fontWeight: '700', marginTop: 10 },
  crisisButton: { backgroundColor: '#b91c1c', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 14 },
  crisisButtonText: { color: '#ffffff', fontSize: 17, fontWeight: '800' },
  crisisCard: { backgroundColor: '#fff7ed', borderColor: '#c2410c', borderWidth: 2, borderRadius: 14, padding: 18, marginTop: 12 },
  crisisTitle: { color: '#9a3412', fontSize: 20, fontWeight: '800' },
  crisisText: { color: '#7c2d12', fontSize: 15, lineHeight: 23, marginTop: 10 },
  phoneLink: { color: '#b91c1c', fontSize: 18, fontWeight: '800', marginTop: 16, textDecorationLine: 'underline' },
  footer: { color: '#64748b', fontSize: 12, lineHeight: 20, marginTop: 24, textAlign: 'center' },
});
