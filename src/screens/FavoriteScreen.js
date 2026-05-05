import React, { useContext } from 'react';
import { 
  StyleSheet, Text, View, FlatList, ImageBackground, 
  TouchableOpacity, SafeAreaView, StatusBar 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, Ghost, ChevronLeft } from 'lucide-react-native';
import { COLORS } from '../constants/theme';
import { FavoriteContext } from '../constants/FavouriteContext';

export default function FavoriteScreen({ navigation }) {
  const { favorites, toggleFavorite } = useContext(FavoriteContext);

  const renderFavCard = ({ item }) => (
    <TouchableOpacity 
      activeOpacity={0.85} 
      style={styles.cardContainer}
      onPress={() => navigation.navigate('Details', { game: item })}
    >
      <ImageBackground source={{ uri: item.thumbnail }} style={styles.cardImage} imageStyle={{ borderRadius: 20 }}>
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.cardGradient}>
          <View style={styles.cardHeader}>
             <TouchableOpacity 
                style={styles.removeBtn} 
                onPress={() => toggleFavorite(item)}
             >
                <Heart color="#FF4B4B" fill="#FF4B4B" size={18} />
             </TouchableOpacity>
          </View>
          <View>
            <Text style={styles.gameTitle}>{item.title}</Text>
            <Text style={styles.genreText}>{item.genre}</Text>
          </View>
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft color="white" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My <Text style={{color: COLORS.primary}}>Vault</Text></Text>
      </View>

      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ghost color={COLORS.grey} size={80} strokeWidth={1.5} />
          <Text style={styles.emptyTitle}>Your vault is empty</Text>
          <Text style={styles.emptySubtitle}>Go back and add some epic games!</Text>
          <TouchableOpacity 
            style={styles.exploreBtn}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.exploreText}>Explore Games</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={favorites}
          renderItem={renderFavCard}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          numColumns={1} 
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingTop: 60, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  backBtn: { width: 40, height: 40, backgroundColor: COLORS.card, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  headerTitle: { color: 'white', fontSize: 28, fontWeight: '900' },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },
  
  cardContainer: { height: 180, marginBottom: 20, borderRadius: 20, overflow: 'hidden' },
  cardImage: { flex: 1 },
  cardGradient: { flex: 1, justifyContent: 'space-between', padding: 15 },
  cardHeader: { alignItems: 'flex-end' },
  removeBtn: { backgroundColor: 'rgba(0,0,0,0.5)', padding: 8, borderRadius: 12 },
  gameTitle: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  genreText: { color: COLORS.primary, fontSize: 12, fontWeight: 'bold', marginTop: 4 },

  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  emptyTitle: { color: 'white', fontSize: 22, fontWeight: 'bold', marginTop: 20 },
  emptySubtitle: { color: COLORS.grey, textAlign: 'center', marginTop: 10, lineHeight: 22 },
  exploreBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 30, paddingVertical: 15, borderRadius: 15, marginTop: 30 },
  exploreText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});