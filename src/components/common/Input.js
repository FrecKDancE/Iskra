import { StyleSheet, TextInput } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

export default function Input(props) {
  const theme = useTheme();
  return (
    <TextInput
      placeholderTextColor={theme.colors.muted}
      style={[styles.input, { borderColor: theme.colors.border, borderRadius: theme.radius, color: theme.colors.text }]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, padding: 12, marginBottom: 12, fontSize: 16 },
});