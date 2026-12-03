import type { ReactNode } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenLayoutProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
};

export default function ScreenLayout({
  eyebrow,
  title,
  subtitle,
  children,
}: ScreenLayoutProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>{eyebrow}</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>

        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#101612',
  },
  content: {
    padding: 24,
    paddingBottom: 40,
    gap: 28,
  },
  header: {
    gap: 10,
  },
  eyebrow: {
    color: '#C6F36B',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
  },
  title: {
    color: '#F2F5F0',
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    color: '#9AA69A',
    fontSize: 15,
    lineHeight: 23,
  },
});