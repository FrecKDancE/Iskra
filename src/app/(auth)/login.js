import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator, Alert,
    KeyboardAvoidingView, Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenBackground from '../../components/common/ScreenBackground';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function LoginScreen() {
  const { colors } = useTheme();
  const { login, register } = useAuth();
  const router = useRouter();

  const [mode, setMode] = useState('login');
  const [loginValue, setLoginValue] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const isLogin = mode === 'login';

  const submit = async () => {
    if (!loginValue.trim() || !password) {
      Alert.alert('Заполните поля', 'Укажите логин и пароль.');
      return;
    }

    setLoading(true);
    try {
      if (isLogin) await login(loginValue.trim(), password);
      else await register(loginValue.trim(), password);

      if (router.canGoBack()) router.back();
      else router.replace('/(tabs)');
    } catch (e) {
      Alert.alert(isLogin ? 'Ошибка входа' : 'Ошибка регистрации', e?.message || 'Попробуйте ещё раз');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]} edges={['top', 'bottom']}>
      <ScreenBackground>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
              <Text style={[styles.title, { color: colors.text }]}>Iskra</Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                {isLogin ? 'Войдите в аккаунт' : 'Создайте аккаунт'}
              </Text>
            </View>

            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderStrong }]}>
              <View style={styles.field}>
                <Text style={[styles.label, { color: colors.textSecondary }]}>Логин</Text>
                <TextInput
                  value={loginValue}
                  onChangeText={setLoginValue}
                  placeholder="Например, florist"
                  placeholderTextColor={colors.textSecondary}
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={[styles.input, { backgroundColor: colors.cardElevated, borderColor: colors.borderStrong, color: colors.text }]}
                />
              </View>

              <View style={styles.field}>
                <Text style={[styles.label, { color: colors.textSecondary }]}>Пароль</Text>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="••••••"
                  placeholderTextColor={colors.textSecondary}
                  secureTextEntry
                  style={[styles.input, { backgroundColor: colors.cardElevated, borderColor: colors.borderStrong, color: colors.text }]}
                />
              </View>

              <Pressable
                onPress={submit}
                disabled={loading}
                style={({ pressed }) => [
                  styles.submitBtn,
                  { backgroundColor: colors.brand, opacity: loading ? 0.6 : pressed ? 0.85 : 1 },
                ]}
              >
                {loading ? (
                  <ActivityIndicator color="#ffffff" />
                ) : (
                  <Text style={styles.submitText}>{isLogin ? 'Войти' : 'Зарегистрироваться'}</Text>
                )}
              </Pressable>
            </View>

            <Pressable onPress={() => setMode(isLogin ? 'register' : 'login')} style={styles.switchBtn}>
              <Text style={[styles.switchText, { color: colors.textSecondary }]}>
                {isLogin ? 'Нет аккаунта? ' : 'Уже есть аккаунт? '}
                <Text style={{ color: colors.brand, fontWeight: '700' }}>
                  {isLogin ? 'Регистрация' : 'Войти'}
                </Text>
              </Text>
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </ScreenBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  header: { alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 26, fontWeight: '800' },
  subtitle: { fontSize: 14, marginTop: 6 },
  card: {
    borderRadius: 18, borderWidth: 1, padding: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12, shadowRadius: 8, elevation: 3,
  },
  field: { marginBottom: 14 },
  label: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 6 },
  input: { height: 46, borderRadius: 12, borderWidth: 1, paddingHorizontal: 12, fontSize: 15 },
  submitBtn: { height: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  submitText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  switchBtn: { alignItems: 'center', marginTop: 18 },
  switchText: { fontSize: 13 },
});