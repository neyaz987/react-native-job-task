import React, { useMemo, useState } from 'react';
import { View, FlatList, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { API } from '../services/api';
import useFetch from '../hooks/useFetch';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';

export default function ProductsScreen({ navigation }) {
  const { data: products, loading, error } = useFetch(API.products);
  const { data: categories } = useFetch(API.categories);
  const [cat, setCat] = useState('all');

  const filtered = useMemo(() => {
    if (!products) return [];
    return cat === 'all' ? products : products.filter(p => p.category === cat);
  }, [products, cat]);

  if (loading && !products) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.muted}>Loading products…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Failed to load products: {String(error.message || error)}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <CategoryFilter categories={categories || []} value={cat} onChange={setCat} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard item={item} onPress={() => navigation.navigate('ProductDetails', { product: item })} />
        )}
        contentContainerStyle={{ padding: 8, paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FAFB' },
  muted: { marginTop: 8, color: '#6B7280' },
  text: { color: '#111827', marginBottom: 12 }
});
