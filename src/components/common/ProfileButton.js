import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function ProfileButton() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push('/profile')}
      hitSlop={8}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: colors.card, borderColor: colors.borderStrong, opacity: pressed ? 0.8 : 1 },
      ]}
    >
      <Ionicons name="person-circle-outline" size={20} color={colors.text} />
      <Text style={[styles.text, { color: colors.text }]} numberOfLines={1}>
        {user?.login ?? 'Войти'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 9, paddingVertical: 5, borderRadius: 999, borderWidth: 1,
    marginRight: 8, maxWidth: 160,
  },
  text: { fontSize: 12, fontWeight: '600' },
});