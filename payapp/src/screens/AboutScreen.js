import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme';



export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Full Name: Jared-Ian Duldulao</Text>
      <Text style={styles.text}>Student ID: 101553623</Text>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.buttonText}>Back to Pay Calculator</Text>
      </Pressable>
    </View>
  );
}



const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24 },
  text: { color: colors.text, fontSize: 22, marginBottom: 12 },
  button: {
    backgroundColor: colors.surface, borderRadius: 24,
    paddingVertical: 14, alignItems: 'center', marginTop: 24,
  },
  buttonPressed: { opacity: 0.7 },
  buttonText: { color: colors.text, fontSize: 16, fontWeight: '600' },
});