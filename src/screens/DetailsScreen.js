import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronLeft, PlayCircle } from 'lucide-react-native';
import { COLORS } from '../constants/theme';
import { Linking } from 'react-native';
import { useContext } from 'react';
import { Heart } from 'lucide-react-native';
import { FavoriteContext } from '../constants/FavouriteContext';

const DetailsScreen = ({ route, navigation }) => {
  const { game } = route.params;
  const { toggleFavorite, isFavorite } = useContext(FavoriteContext);
  const isFav = isFavorite(game.id); 

  return (
    <View style={styles.container}>
      <ImageBackground source={{ uri: game.thumbnail }} style={styles.image}>
        <LinearGradient colors={['rgba(0,0,0,0.7)', 'transparent', COLORS.bg]} style={styles.gradient}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 40 }}>
          
         
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft color="white" size={28} />
          </TouchableOpacity>

        <TouchableOpacity 
              style={[styles.backBtn, { backgroundColor: 'rgba(255,255,255,0.1)' }]} 
              onPress={() => toggleFavorite(game)}
            >
              <Heart color={isFav ? '#FF4B4B' : 'white'} fill={isFav ? '#FF4B4B' : 'transparent'} size={24} />
            </TouchableOpacity>

            </View>

       
          <View style={styles.headerInfo}>
            <Text style={styles.title}>{game.title}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{game.genre}</Text>
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>

      <ScrollView style={styles.detailsContent}>
        <Text style={styles.sectionTitle}>About Game</Text>
        <Text style={styles.description}>{game.short_description}</Text>
        
        <View style={styles.infoRow}>
            <View>
                <Text style={styles.infoLabel}>Platform</Text>
                <Text style={styles.infoValue}>{game.platform}</Text>
            </View>
            <View>
                <Text style={styles.infoLabel}>Publisher</Text>
                <Text style={styles.infoValue}>{game.publisher}</Text>
            </View>
        </View>

        <TouchableOpacity 
  style={styles.playBtn} 
  onPress={() => Linking.openURL(game.game_url)}
>
  <PlayCircle color="white" size={24} />
  <Text style={styles.playText}>Play Now</Text>
</TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  image: { width: '100%', height: 450 },
  gradient: { flex: 1, padding: 20, justifyContent: 'space-between' },
  backBtn: { marginTop: 40, backgroundColor: 'rgba(0,0,0,0.5)', alignSelf: 'flex-start', padding: 8, borderRadius: 12 },
  headerInfo: { marginBottom: 10 },
  title: { color: 'white', fontSize: 36, fontWeight: 'bold' },
  badge: { backgroundColor: COLORS.primary, alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, marginTop: 10 },
  badgeText: { color: 'white', fontWeight: 'bold', fontSize: 12 },
  detailsContent: { padding: 25 },
  sectionTitle: { color: 'white', fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  description: { color: COLORS.grey, lineHeight: 24, fontSize: 15 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30, backgroundColor: COLORS.card, padding: 20, borderRadius: 20 },
  infoLabel: { color: COLORS.grey, fontSize: 12, marginBottom: 5 },
  infoValue: { color: 'white', fontWeight: 'bold' },
  playBtn: { backgroundColor: COLORS.primary, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 18, borderRadius: 20, marginTop: 40, gap: 10 },
  playText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});

export default DetailsScreen;