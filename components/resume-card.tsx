import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { ThemedText } from './themed-text'

export type Resume = {
  id: string
  name: string
  title: string
  summary: string
  initials?: string
}

const ResumeCard: React.FC<{ item: Resume; onPress?: () => void }> = ({ item, onPress }) => {
  const initials = item.initials || item.name.split(' ').map(n => n[0]).slice(0,2).join('')

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.avatar}>{/* simple initials avatar */}
        <Text style={styles.avatarText}>{initials}</Text>
      </View>
      <View style={styles.body}>
        <ThemedText style={styles.name}>{item.name}</ThemedText>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.summary} numberOfLines={3}>{item.summary}</Text>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: '#fff', borderRadius: 8, marginBottom: 12, elevation: 2 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#4F46E5', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  avatarText: { color: '#fff', fontWeight: '700' },
  body: { flex: 1 },
  name: { fontSize: 16, fontWeight: '700' },
  title: { color: '#6b7280', marginTop: 2 },
  summary: { color: '#374151', marginTop: 6 },
})

export default ResumeCard
