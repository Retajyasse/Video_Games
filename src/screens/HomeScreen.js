import  { useEffect, useState } from 'react';

import { 
  StyleSheet, Text, View, FlatList, Image, TouchableOpacity, 
  SafeAreaView, StatusBar, TextInput, ImageBackground, ActivityIndicator, ScrollView 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Search, Rocket, Gamepad2, Ghost, Filter, Heart } from 'lucide-react-native';import { COLORS } from '../constants/theme';
import { fetchAllGames } from '../api/gameService';

export default function HomeScreen({ navigation }) {
  const [games, setGames] = useState([]);
  const [filteredGames, setFilteredGames] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');


  const categories = ['All', 'MMORPG', 'Shooter', 'Strategy', 'MOBA', 'Racing', 'Sports', 'Social'];

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = async () => {
    setLoading(true);
    const data = await fetchAllGames();
    setGames(data);
    setFilteredGames(data);
    setLoading(false);
  };

  const applyFilters = (query, category) => {
    let tempGames = games;

    if (category !== 'All') {
      tempGames = tempGames.filter(g => g.genre === category);
    }

    if (query.trim() !== '') {
      tempGames = tempGames.filter(g => 
        g.title.toLowerCase().includes(query.toLowerCase())
      );
    }

    setFilteredGames(tempGames);
  };

  const handleSearch = (text) => {
    setSearchQuery(text);
    applyFilters(text, activeCategory);
  };

  const handleCategoryPress = (category) => {
    setActiveCategory(category);
    applyFilters(searchQuery, category);
  };

  const renderGameCard = ({ item }) => (
    <TouchableOpacity 
      activeOpacity={0.85} 
      style={styles.cardContainer}
      onPress={() => navigation.navigate('Details', { game: item })}
    >
      <ImageBackground source={{ uri: item.thumbnail }} style={styles.cardImage} imageStyle={{ borderRadius: 24 }}>
        <LinearGradient colors={['transparent', 'rgba(15, 23, 42, 0.4)', 'rgba(15, 23, 42, 1)']} style={styles.cardGradient}>
          <View>
            <Text style={styles.gameTitle} numberOfLines={1}>{item.title}</Text>
            <View style={styles.cardFooter}>
              <View style={styles.genreTag}><Text style={styles.genreText}>{item.genre}</Text></View>
              <Text style={styles.platformText}>{item.platform}</Text>
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
  
      <View style={styles.headerSection}>
    <View style={styles.headerTop}>
  <View>
    <Text style={styles.welcomeText}>Explore the multiverse</Text>
    <Text style={styles.brandText}>Game<Text style={{color: COLORS.primary}}>Vault</Text></Text>
  </View>
  
 
  <TouchableOpacity 
    style={styles.favHeaderBtn} 
    onPress={() => navigation.navigate('FavoritesTab')} 
  >
    <Heart color={COLORS.primary} size={22} fill="rgba(139, 92, 246, 0.2)" />
  </TouchableOpacity>
</View>

        <View style={styles.searchWrapper}>
          <Search color={COLORS.grey} size={18} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Search games..."
            placeholderTextColor={COLORS.grey}
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
      </View>

      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {categories.map((cat) => (
            <TouchableOpacity 
              key={cat} 
              onPress={() => handleCategoryPress(cat)}
              style={[styles.categoryChip, activeCategory === cat && styles.activeChip]}
            >
              <Text style={[styles.categoryText, activeCategory === cat && styles.activeCategoryText]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {loading ? (
        <View style={styles.loader}><ActivityIndicator size="large" color={COLORS.primary} /></View>
      ) : (
        <FlatList
          data={filteredGames}
          renderItem={renderGameCard}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <Ghost color={COLORS.grey} size={40} />
              <Text style={styles.emptyText}>No games found</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  headerSection: { paddingTop: 60, paddingHorizontal: 20, marginBottom: 15 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  welcomeText: { color: COLORS.grey, fontSize: 13, fontWeight: '500', textTransform: 'uppercase', letterSpacing: 1 },
  brandText: { color: 'white', fontSize: 34, fontWeight: '900' },
  profileBtn: { width: 45, height: 45, backgroundColor: COLORS.card, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  
  searchWrapper: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, 
    borderRadius: 16, paddingHorizontal: 15, height: 50,
  },
  searchInput: { flex: 1, color: 'white', marginLeft: 10, fontSize: 15 },

  filterContainer: { marginBottom: 10 },
  filterScroll: { paddingHorizontal: 20, gap: 10 },
  categoryChip: { 
    paddingHorizontal: 18, paddingVertical: 8, borderRadius: 12, 
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' 
  },
  activeChip: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  categoryText: { color: COLORS.grey, fontWeight: '600', fontSize: 14 },
  activeCategoryText: { color: 'white' },

  listContent: { paddingHorizontal: 20, paddingBottom: 30 },
  cardContainer: { height: 230, marginBottom: 20, borderRadius: 24, overflow: 'hidden' },
  cardImage: { flex: 1 },
  cardGradient: { flex: 1, justifyContent: 'flex-end', padding: 20 },
  gameTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  genreTag: { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  genreText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  platformText: { color: 'rgba(255,255,255,0.6)', fontSize: 11 },
  loader: { flex: 1, justifyContent: 'center' },
  emptyContainer: { alignItems: 'center', marginTop: 50 },
  emptyText: { color: COLORS.grey, marginTop: 10 }
});