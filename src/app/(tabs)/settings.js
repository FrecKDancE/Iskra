import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenBackground from '../../components/common/ScreenBackground';
import ChangelogModal from '../../components/settings/ChangelogModal';
import { useTheme } from '../../context/ThemeContext';

export default function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const [changelogVisible, setChangelogVisible] = useState(false);
  const appVersion = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]} edges={['left', 'right']}>
      <ScreenBackground>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Визуал</Text>

          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderStrong }]}>
            <View style={[styles.accentLineAbs, { backgroundColor: colors.brand }]} />
            <View style={styles.row}>
              <View style={[styles.iconWrap, { backgroundColor: colors.tabActive + '22' }]}>
                <Ionicons name="moon-outline" size={18} color={colors.tabActive} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.rowTitle, { color: colors.text }]}>Тёмная тема</Text>
                <Text style={[styles.rowSub, { color: colors.textSecondary }]}>Переключить светлую/тёмную</Text>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: '#b0b0b8', true: colors.tabActive }}
                thumbColor="#ffffff"
                ios_backgroundColor="#b0b0b8"
              />
            </View>
          </View>

          <Text style={[styles.sectionTitle, { color: colors.textSecondary, marginTop: 24 }]}>О приложении</Text>

          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderStrong }]}>
            <View style={[styles.accentLineAbs, { backgroundColor: colors.brand }]} />
            <View style={styles.row}>
              <View style={[styles.iconWrap, { backgroundColor: colors.tabActive + '22' }]}>
                <Ionicons name="information-circle-outline" size={18} color={colors.tabActive} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.rowTitle, { color: colors.text }]}>Версия приложения</Text>
                <Text style={[styles.rowSub, { color: colors.textSecondary }]}>Iskra</Text>
              </View>
              <Text style={[styles.versionText, { color: colors.textSecondary }]}>{appVersion}</Text>
            </View>
          </View>

          <Pressable
            onPress={() => setChangelogVisible(true)}
            style={({ pressed }) => [
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.borderStrong, marginTop: 10, opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <View style={[styles.accentLineAbs, { backgroundColor: colors.brand }]} />
            <View style={styles.row}>
              <View style={[styles.iconWrap, { backgroundColor: colors.tabActive + '22' }]}>
                <Ionicons name="time-outline" size={18} color={colors.tabActive} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.rowTitle, { color: colors.text }]}>История обновлений</Text>
                <Text style={[styles.rowSub, { color: colors.textSecondary }]}>Что нового в приложении</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </View>
          </Pressable>
        </ScrollView>

        <ChangelogModal visible={changelogVisible} onClose={() => setChangelogVisible(false)} />
      </ScreenBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  sectionTitle: {
    fontSize: 12, fontWeight: '700', textTransform: 'uppercase',
    letterSpacing: 0.6, marginBottom: 8, marginLeft: 4,
  },
  card: {
    borderRadius: 16, borderWidth: 1, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 5, elevation: 2,
  },
  accentLineAbs: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4 },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  iconWrap: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { fontSize: 15, fontWeight: '700' },
  rowSub: { fontSize: 12, marginTop: 2 },
  versionText: { fontSize: 14, fontWeight: '600' },
});