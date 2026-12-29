import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenBackground from '../../components/common/ScreenBackground';
import { useTheme } from '../../context/ThemeContext';

export default function HomeScreen() {
  const { colors } = useTheme();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: 'transparent' }]}
      edges={['left', 'right']}
    >
      <ScreenBackground>
        <View style={styles.content}>
          <Text style={[styles.title, { color: colors.text }]}>Iskra</Text>
          <Text style={[styles.sub, { color: colors.textSecondary }]}>
            Магазин цветов
          </Text>
        </View>
      </ScreenBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 32, fontWeight: '800' },
  sub: { fontSize: 14, marginTop: 8 },
});