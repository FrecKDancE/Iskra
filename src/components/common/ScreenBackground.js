import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { getGradient } from '../../theme/gradients';

export default function ScreenBackground({ children, style }) {
  const { colorScheme, colors } = useTheme();
  const gradient = getGradient(colorScheme);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }, style]}>
      <LinearGradient
        colors={gradient}
        style={styles.bg}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  bg: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  content: { flex: 1 },
});