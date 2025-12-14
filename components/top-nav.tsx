import React from 'react'
import { View, Image, StyleSheet } from 'react-native'
import { ThemedText } from './themed-text'
import { useColorScheme } from '@/hooks/use-color-scheme'
import { Colors } from '@/constants/theme'

export const HEADER_HEIGHT = 56

export default function TopNav() {
  const colorScheme = useColorScheme() ?? 'light'
  const bg = Colors[colorScheme].background

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={styles.inner}>
        <Image source={require('@/assets/images/icon.png')} style={styles.logo} />
        <ThemedText type="title" style={styles.title}>
          Resume Maker
        </ThemedText>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { height: HEADER_HEIGHT, width: '100%', justifyContent: 'center', borderBottomWidth: 0.5, borderBottomColor: '#e5e7eb' },
  inner: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 12 },
  logo: { width: 36, height: 36, borderRadius: 8 },
  title: { fontSize: 18, fontWeight: '700' },
})
