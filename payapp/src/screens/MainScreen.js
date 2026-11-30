import { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';
import { calculatePay, parseNumber, money } from '../utils/calculatePay';
import { colors } from '../theme';

export default function MainScreen() {
  const [hoursText, setHoursText] = useState('');
  const [rateText, setRateText] = useState('');
  const [taxText, setTaxText] = useState('');
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState(null);



  const onlyNumbers = (setter) => (text) => {
    if (/^\d*\.?\d*$/.test(text)) setter(text);
  };



  const handleCalculate = () => {
    const hours = parseNumber(hoursText);
    const rate = parseNumber(rateText);
    const taxPercent = parseNumber(taxText);

    if (hours === null || rate === null || taxPercent === null) {
      setMessage('Enter valid numbers in all fields.');
      setResult(null);
      return;
    }
    if (taxPercent > 100) {
      setMessage('Tax rate must be between 0 and 100.');
      setResult(null);
      return;
    }

    setMessage(null);
    setResult(calculatePay(hours, rate, taxPercent / 100));
  };



  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>Number of hours worked</Text>
      <TextInput style={styles.input} value={hoursText}
        onChangeText={onlyNumbers(setHoursText)} keyboardType="decimal-pad"
        placeholder="e.g. 45" placeholderTextColor={colors.border} />

      <Text style={styles.label}>Hourly rate ($)</Text>
      <TextInput style={styles.input} value={rateText}
        onChangeText={onlyNumbers(setRateText)} keyboardType="decimal-pad"
        placeholder="e.g. 20" placeholderTextColor={colors.border} />

      <Text style={styles.label}>Tax rate (%)</Text>
      <TextInput style={styles.input} value={taxText}
        onChangeText={onlyNumbers(setTaxText)} keyboardType="decimal-pad"
        placeholder="e.g. 13" placeholderTextColor={colors.border} />

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={handleCalculate}
      >
        <Text style={styles.buttonText}>Calculate</Text>
      </Pressable>

      {message && <Text style={styles.error}>{message}</Text>}

      {result && (
        <View style={styles.results}>
          <ResultRow label="Pay" value={result.pay} />
          <ResultRow label="Overtime Pay" value={result.overtimePay} />
          <ResultRow label="Total Pay" value={result.totalPay} />
          <ResultRow label="Tax" value={result.tax} />
        </View>
      )}
    </ScrollView>
  );
}



function ResultRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{money(value)}</Text>
    </View>
  );
}



const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16 },
  label: { color: colors.text, fontSize: 16, marginTop: 12, marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: colors.border, borderRadius: 6,
    color: colors.text, fontSize: 18, paddingHorizontal: 12, paddingVertical: 10,
  },
  button: {
    backgroundColor: colors.surface, borderRadius: 24,
    paddingVertical: 14, alignItems: 'center', marginTop: 20,
  },
  buttonPressed: { opacity: 0.7 },
  buttonText: { color: colors.text, fontSize: 16, fontWeight: '600' },
  error: { color: colors.error, marginTop: 12, fontSize: 15 },
  results: { marginTop: 20, backgroundColor: colors.surface, borderRadius: 8, padding: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  rowLabel: { color: colors.text, fontSize: 18 },
  rowValue: { color: colors.text, fontSize: 18, fontWeight: '600' },
});