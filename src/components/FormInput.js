import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function FormInput({ label, error, touched, ...props }) {
  const hasError = touched && error;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[styles.input, hasError && styles.inputError]}
        placeholderTextColor="#9CA3AF"
        {...props}
      />

      {hasError && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 18,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D3748',
    marginBottom: 8,
  },
  input: {
    height: 58,
    borderWidth: 1.5,
    borderColor: '#D9D9D9',
    borderRadius: 14,
    paddingHorizontal: 18,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#2D3748',
  },
  inputError: {
    borderColor: '#E53E3E',
    backgroundColor: '#FFF5F5',
  },
  error: {
    marginTop: 7,
    color: '#E53E3E',
    fontSize: 14,
    fontWeight: '500',
  },
});