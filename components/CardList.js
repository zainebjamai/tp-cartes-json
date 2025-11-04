import React from 'react';
import { View, FlatList, StyleSheet, Linking } from 'react-native';
import CardItem from './CardItem';
import cards from '../data/cards.json';

export default function CardList() {
  const renderItem = ({ item }) => (
    <CardItem
      title={item.title}
      description={item.description}
      image={item.image}
      onPress={() => Linking.openURL(item.url)} // Assure-toi que chaque objet JSON a une clé url
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }
});