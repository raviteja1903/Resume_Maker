import React, { useState } from 'react'
import { View, TextInput, Button, StyleSheet, ScrollView } from 'react-native'

type Props = { onSubmit?: (data: any) => void }

export default function ResumeForm({ onSubmit }: Props) {
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')

  const handleSubmit = () => {
    const data = { id: Date.now().toString(), name, title, summary }
    if (onSubmit) onSubmit(data)
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <TextInput placeholder="Full name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Title (e.g. Product Designer)" value={title} onChangeText={setTitle} style={styles.input} />
      <TextInput placeholder="Summary" value={summary} onChangeText={setSummary} style={[styles.input, styles.multiline]} multiline numberOfLines={4} />
      <View style={styles.button}>
        <Button title="Save Resume (demo)" onPress={handleSubmit} />
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  input: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, padding: 12, marginBottom: 12, backgroundColor: '#fff' },
  multiline: { minHeight: 100, textAlignVertical: 'top' },
  button: { marginTop: 8 },
})
