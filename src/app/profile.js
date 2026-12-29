import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenBackground from '../components/common/ScreenBackground';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { user, logout, deleteAccount } = useAuth();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  if (!user) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]} edges={['left', 'right']}>
        <ScreenBackground>
          <View style={styles.guest}>
            <Ionicons name="person-circle-outline" size={64} color={colors.textSecondary} />
            <Text style={[styles.guestTitle, { color: colors.text }]}>Вы не авторизованы</Text>
            <Text style={[styles.guestSub, { color: colors.textSecondary }]}>
              Войдите, чтобы оформить заказ и управлять аккаунтом.
            </Text>
            <Pressable
              onPress={() => router.replace('/(auth)/login')}
              style={({ pressed }) => [
                styles.loginBtn,
                { backgroundColor: colors.brand, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Text style={styles.loginBtnText}>Войти</Text>
            </Pressable>
          </View>
        </ScreenBackground>
      </SafeAreaView>
    );
  }

  const handleLogout = () => {
    Alert.alert('Выйти из аккаунта?', 'Потребуется войти снова.', [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Выйти',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/(tabs)');
        },
      },
    ]);
  };

  const handleDelete = () => {
    Alert.alert('Удалить аккаунт?', 'Все данные будут удалены без возможности восстановления.', [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Удалить',
        style: 'destructive',
        onPress: async () => {
          setBusy(true);
          try {
            await deleteAccount();
            router.replace('/(tabs)');
          } catch (e) {
            Alert.alert('Ошибка', e?.message || 'Не удалось удалить аккаунт');
          } finally {
            setBusy(false);
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]} edges={['left', 'right']}>
      <ScreenBackground>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderStrong }]}>
            <View style={[styles.accentLine, { backgroundColor: colors.brand }]} />
            <View style={styles.cardBody}>
              <View style={styles.avatarRow}>
                <View style={[styles.avatar, { backgroundColor: colors.brandSoft }]}>
                  <Ionicons name="person" size={30} color={colors.brand} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.login, { color: colors.text }]}>{user.login}</Text>
                  <Text style={[styles.sub, { color: colors.textSecondary }]}>Аккаунт Iskra</Text>
                </View>
              </View>

              {user.createdAt ? (
                <>
                  <View style={[styles.divider, { backgroundColor: colors.tabBarBorder }]} />
                  <View style={styles.infoRow}>
                    <Ionicons name="calendar-outline" size={16} color={colors.textSecondary} />
                    <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                      Дата регистрации: {new Date(user.createdAt).toLocaleDateString('ru-RU')}
                    </Text>
                  </View>
                </>
              ) : null}
            </View>
          </View>

          <Pressable
            onPress={handleLogout}
            disabled={busy}
            style={({ pressed }) => [
              styles.actionCard,
              { backgroundColor: colors.card, borderColor: colors.borderStrong, opacity: pressed || busy ? 0.85 : 1 },
            ]}
          >
            <View style={[styles.accentLineAbs, { backgroundColor: colors.brand }]} />
            <View style={[styles.actionIconWrap, { backgroundColor: colors.tabActive + '22' }]}>
              <Ionicons name="log-out-outline" size={20} color={colors.tabActive} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.actionTitle, { color: colors.text }]}>Выйти</Text>
              <Text style={[styles.actionSub, { color: colors.textSecondary }]}>Завершить сеанс на этом устройстве</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </Pressable>

          <Pressable
            onPress={handleDelete}
            disabled={busy}
            style={({ pressed }) => [
              styles.actionCard,
              { backgroundColor: colors.card, borderColor: colors.brandBorder, opacity: pressed || busy ? 0.85 : 1 },
            ]}
          >
            <View style={[styles.accentLineAbs, { backgroundColor: colors.brand }]} />
            {busy ? (
              <ActivityIndicator color={colors.brand} />
            ) : (
              <>
                <View style={[styles.actionIconWrap, { backgroundColor: colors.brandSoft }]}>
                  <Ionicons name="trash-outline" size={20} color={colors.brand} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.actionTitle, { color: colors.brand }]}>Удалить аккаунт</Text>
                  <Text style={[styles.actionSub, { color: colors.textSecondary }]}>Все данные будут удалены с сервера</Text>
                </View>
              </>
            )}
          </Pressable>

          <Text style={[styles.hint, { color: colors.textSecondary }]}>Удаление аккаунта необратимо.</Text>
        </ScrollView>
      </ScreenBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 12 },
  guest: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  guestTitle: { fontSize: 20, fontWeight: '700', marginTop: 12 },
  guestSub: { fontSize: 13, textAlign: 'center', marginTop: 6, lineHeight: 19 },
  loginBtn: { marginTop: 20, height: 48, paddingHorizontal: 32, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  loginBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  card: {
    flexDirection: 'row', borderRadius: 16, borderWidth: 1, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 6, elevation: 2, marginBottom: 4,
  },
  accentLine: { width: 4 },
  accentLineAbs: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4 },
  cardBody: { flex: 1, padding: 16 },
  avatarRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  login: { fontSize: 18, fontWeight: '700' },
  sub: { fontSize: 12, marginTop: 2 },
  divider: { height: StyleSheet.hairlineWidth, marginVertical: 14 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  infoText: { fontSize: 13 },
  actionCard: {
    flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, overflow: 'hidden',
    paddingVertical: 12, paddingHorizontal: 16, gap: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 5, elevation: 2,
  },
  actionIconWrap: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  actionTitle: { fontSize: 15, fontWeight: '700' },
  actionSub: { fontSize: 12, marginTop: 2 },
  hint: { fontSize: 12, textAlign: 'center', marginTop: 4, lineHeight: 17 },
});