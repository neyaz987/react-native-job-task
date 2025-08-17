import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function UserDetailsScreen({ route }) {
  const { user } = route.params || {};

  if (!user) {
    return (
      <View style={styles.center}>
        <Text>No user data.</Text>
      </View>
    );
  }

  const Row = ({ label, value }) => (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || '-'}</Text>
    </View>
  );

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F9FAFB' }} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>{user.name}</Text>
      <Text style={styles.subtitle}>{user.email}</Text>
      <View style={styles.card}>
        <Row label="Phone" value={user.phone} />
        <Row label="Website" value={user.website} />
        <Row label="Company" value={user.company?.name} />
        <Row label="Street" value={user.address?.street} />
        <Row label="Suite" value={user.address?.suite} />
        <Row label="City" value={user.address?.city} />
        <Row label="Zipcode" value={user.address?.zipcode} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '800', color: '#111827' },
  subtitle: { color: '#6B7280', marginBottom: 12 },
  card: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 12
  },
  row: { paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#E5E7EB' },
  label: { fontSize: 12, color: '#6B7280' },
  value: { fontSize: 14, fontWeight: '600', marginTop: 2, color: '#111827' }
});
