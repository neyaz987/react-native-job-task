import React from 'react';
import { View, FlatList, ActivityIndicator, RefreshControl, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { API } from '../services/api';
import useFetch from '../hooks/useFetch';
import UserCard from '../components/UserCard';

export default function UsersScreen({ navigation }) {
  const { data, loading, error, refetch } = useFetch(API.users);

  if (loading && !data) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.muted}>Loading users…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Failed to load users: {String(error.message || error)}</Text>
        <TouchableOpacity onPress={refetch} style={styles.button}>
          <Text style={styles.buttonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <FlatList
        ListHeaderComponent={(
          <View style={{ paddingHorizontal: 12, paddingTop: 8, paddingBottom: 4 }}>
            <TouchableOpacity onPress={() => navigation.navigate('Products')} style={styles.linkButton}>
              <Text style={styles.linkButtonText}>Go to Products</Text>
            </TouchableOpacity>
          </View>
        )}
        data={data || []}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <UserCard user={item} onPress={() => navigation.navigate('UserDetails', { user: item })} />
        )}
        refreshControl={<RefreshControl refreshing={Boolean(loading)} onRefresh={refetch} />}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FAFB' },
  muted: { marginTop: 8, color: '#6B7280' },
  text: { color: '#111827', marginBottom: 12 },
  button: { backgroundColor: '#111827', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12 },
  buttonText: { color: 'white', fontWeight: '700' },
  linkButton: { alignSelf: 'flex-start', backgroundColor: '#111827', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12 },
  linkButtonText: { color: 'white', fontWeight: '700' }
});
