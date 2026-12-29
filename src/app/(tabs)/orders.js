import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenBackground from '../../components/common/ScreenBackground';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function OrdersScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const router = useRouter();

  const handleOrder = () => {
    if (!user) {
      router.push('/(auth)/login');
      return;
    }
    Alert.alert('Заказ', 'Форма заказа появится позже.');
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: 'transparent' }]}
      edges={['left', 'right']}
    >
      <ScreenBackground>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.borderStrong },
            ]}
          >
            <View style={[styles.accent, { backgroundColor: colors.brand }]} />
            <View style={styles.cardBody}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>
                {user ? `Здравствуйте, ${user.login}` : 'Гостевой режим'}
              </Text>
              <Text style={[styles.cardSub, { color: colors.textSecondary }]}>
                {user
                  ? 'Оформление заказа доступно.'
                  : 'Чтобы оформить заказ, войдите в аккаунт.'}
              </Text>
            </View>
          </View>

          <Pressable
            onPress={handleOrder}
            style={({ pressed }) => [
              styles.orderBtn,
              { backgroundColor: colors.brand, opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Ionicons name="cart-outline" size={20} color="#ffffff" />
            <Text style={styles.orderBtnText}>Оформить заказ</Text>
          </Pressable>
        </ScrollView>
      </ScreenBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 120 },
  card: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 16,
  },
  accent: { width: 4 },
  cardBody: { flex: 1, padding: 16 },
  cardTitle: { fontSize: 16, fontWeight: '700' },
  cardSub: { fontSize: 12, marginTop: 4 },
  orderBtn: {
    height: 52,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  orderBtnText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
});