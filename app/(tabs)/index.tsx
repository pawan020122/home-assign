import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, TextInput, ScrollView, Image, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
const brands = [
  { id: '1', name: 'Apple', image: 'https://images.seeklogo.com/logo-png/15/1/apple-logo-png_seeklogo-158010.png' },
  { id: '2', name: 'Huawei', image: 'https://download.logo.wine/logo/Huawei/Huawei-Logo.wine.png' },
  { id: '3', name: 'Samsung', image: 'https://images.samsung.com/is/image/samsung/assets/global/about-us/brand/logo/256_144_1.png?$512_N_PNG$' },
  { id: '4', name: 'Nokia', image: 'https://static.vecteezy.com/system/resources/previews/020/927/394/non_2x/nokia-logo-brand-phone-symbol-white-design-finland-mobile-illustration-with-blue-background-free-vector.jpg' },
  { id: '5', name: 'Dev', image: 'https://cdn-icons-png.flaticon.com/512/992/992700.png' },
];
const products = [
  { id: '1', image: 'https://m.media-amazon.com/images/I/71v2jVh6nIL.jpg' },
  { id: '2', image: 'https://images.samsung.com/is/image/samsung/assets/us/smartphones/07172025/A-Series-Hub_FT12_A36_mo.jpg?$720_N_JPG$' },
  { id: '3', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-20NjtVob6_60Xzm3ONd6MSS1d-NGqhNVPA&s' },
  { id: '4', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_QW4Txvi6QKtjV6yLZ98tZy0ewVmH7efSZw&s' },
  { id: '5', image: 'https://m.media-amazon.com/images/I/71v2jVh6nIL.jpg' },
  { id: '6', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_QW4Txvi6QKtjV6yLZ98tZy0ewVmH7efSZw&s' },
];
export default function PhonesScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.searchContainer}>
        <Ionicons name="arrow-back-outline" size={22} color="#fff" />
        <TextInput
    placeholder="Search"
          placeholderTextColor="#aaa"
          style={styles.searchInput}
        />
        <Ionicons name="search-outline" size={22} color="#fff" />
      </View>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Phones</Text>
      </View>
    <ScrollView>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Brands</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {brands.map((brand) => (
          <View key={brand.id} style={styles.brandContainer}>
           <Image source={{ uri: brand.image }} style={styles.brandImage} />
                <Text style={styles.brandText}>{brand.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
    <FlatList
          data={products}
          numColumns={2}
          contentContainerStyle={styles.gridContainer}
          renderItem={({ item }) => (
            <View style={styles.productCard}>
         <Image source={{ uri: item.image }} style={styles.productImage} />
            </View>
        )}
          keyExtractor={(item) => item.id}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Other buy</Text>
          <FlatList
            data={products}
            horizontal
            showsHorizontalScrollIndicator={false}
           renderItem={({ item }) => (
              <View style={styles.smallCard}>
                <Image source={{ uri: item.image }} style={styles.smallImage} />
              </View>
            )}
            keyExtractor={(item) => item.id}
          />
        </View>
      </ScrollView>
      <View style={styles.bottomNav}>
      <Ionicons name="home-outline" size={24} color="#fff" />
          <Ionicons name="cart-outline" size={24} color="#fff" />
          <Ionicons name="person-outline" size={24} color="#fff" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0d1117',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161b22',
    margin: 10,
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 40,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    marginHorizontal: 8,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  section: {
    marginVertical: 10,
    paddingHorizontal: 12,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 8,
  },
  brandContainer: {
    alignItems: 'center',
    marginRight: 15,
  },
  brandImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1e2329',
    marginBottom: 6,
  },
  brandText: {
    color: '#ccc',
    fontSize: 12,
  },
  gridContainer: {
    paddingHorizontal: 10,
  },
  productCard: {
    flex: 1,
    backgroundColor: '#1e2329',
    margin: 6,
    height: 180,
    borderRadius: 10,
  },
  productImage: {
    flex: 1,
    borderRadius: 10,
  },
  smallCard: {
    width: 100,
    height: 120,
    backgroundColor: '#1e2329',
    borderRadius: 10,
    marginRight: 10,
  },
  smallImage: {
    flex: 1,
    borderRadius: 10,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#161b22',
    paddingVertical: 10,
  },
});
