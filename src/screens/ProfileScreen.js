import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, Image, TouchableOpacity, 
  ScrollView, Switch, Alert 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { 
  User, Moon, Bell, Shield, LogOut, 
  ChevronRight, Camera, Settings, Lock 
} from 'lucide-react-native';
import { COLORS } from '../constants/theme';

export default function ProfileScreen({ route, navigation }) {
  const userData = route.params?.user;
  
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [image, setImage] = useState(userData?.image || null);
  const [notifications, setNotifications] = useState(true);

  const userInitial = userData?.firstName ? userData.firstName.charAt(0).toUpperCase() : 'G';

  const theme = {
    bg: isDarkMode ? ['#0f172a', '#020617'] : ['#f1f5f9', '#ffffff'],
    card: isDarkMode ? '#1e293b' : '#ffffff',
    text: isDarkMode ? '#ffffff' : '#0f172a',
    subText: isDarkMode ? '#94a3b8' : '#64748b',
    border: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
    safeArea: isDarkMode ? '#0f172a' : '#f1f5f9'
  };

  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Gallery access is required.');
        return;
      }

      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong while picking the image');
    }
  };

  const SettingItem = ({ icon: Icon, title, value, type, onValueChange, color, onPress }) => (
    <TouchableOpacity 
      style={[styles.item, { backgroundColor: theme.card, borderColor: theme.border }]} 
      activeOpacity={0.7}
      onPress={type !== 'switch' ? onPress : null}
    >
      <View style={styles.itemLeft}>
        <View style={styles.iconContainer}>
          <Icon color={color || COLORS.primary} size={20} />
        </View>
        <Text style={[styles.itemTitle, { color: color || theme.text }]}>{title}</Text>
      </View>
      
      {type === 'switch' ? (
        <Switch 
          value={value} 
          onValueChange={onValueChange}
          trackColor={{ false: '#cbd5e1', true: COLORS.primary }}
          thumbColor="white"
        />
      ) : (
        <ChevronRight color="#475569" size={18} />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.safeArea }]} edges={['top']}>
      <LinearGradient colors={theme.bg} style={styles.gradient}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom: 40}}>
          
          <View style={styles.header}>
            <View style={styles.titleRow}>
               <Text style={[styles.mainTitle, { color: theme.text }]}>My Profile</Text>
            </View>
            
            <View style={styles.imageSection}>
              <View style={styles.imageWrapper}>
                {image ? (
                  <Image source={{ uri: image }} style={[styles.profileImg, { borderColor: COLORS.primary }]} />
                ) : (
                  <View style={[styles.profileImg, styles.avatarPlaceholder, { borderColor: COLORS.primary }]}>
                    <Text style={styles.avatarText}>{userInitial}</Text>
                  </View>
                )}
                <TouchableOpacity style={styles.cameraBtn} onPress={pickImage}>
                  <Camera color="white" size={16} />
                </TouchableOpacity>
              </View>
              
              <Text style={[styles.userName, { color: theme.text }]}>{userData?.firstName} {userData?.lastName}</Text>
              <Text style={[styles.userEmail, { color: theme.subText }]}>{userData?.email}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Settings color={theme.subText} size={16} />
              <Text style={[styles.sectionTitle, { color: theme.subText }]}>Account Settings</Text>
            </View>
            <SettingItem icon={User} title="Personal Information" />
            <SettingItem icon={Lock} title="Password & Security" />
            <SettingItem icon={Bell} title="Notifications" type="switch" value={notifications} onValueChange={setNotifications} />
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Moon color={theme.subText} size={16} />
              <Text style={[styles.sectionTitle, { color: theme.subText }]}>Preferences</Text>
            </View>
            <SettingItem icon={Moon} title="Dark Mode" type="switch" value={isDarkMode} onValueChange={setIsDarkMode} />
            <SettingItem icon={Shield} title="Privacy Policy" />
          </View>

          <View style={{marginTop: 10}}>
            <SettingItem 
              icon={LogOut} 
              title="Sign Out" 
              color="#ef4444" 
              onPress={() => navigation.replace('SignIn')}
            />
          </View>

        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1, paddingHorizontal: 20 },
  titleRow: { width: '100%', alignItems: 'flex-start' },
  mainTitle: { fontSize: 28, fontWeight: 'bold', marginTop: 10, marginBottom: 25 },
  header: { alignItems: 'center', marginBottom: 30, marginTop: 20 },
  imageSection: { alignItems: 'center' },
  imageWrapper: { position: 'relative', marginBottom: 15 },
  profileImg: { 
    width: 120, height: 120, borderRadius: 60, borderWidth: 4,
    justifyContent: 'center', alignItems: 'center', backgroundColor: '#1e293b'
  },
  avatarPlaceholder: { backgroundColor: '#7c3aed' },
  avatarText: { color: 'white', fontSize: 50, fontWeight: 'bold' },
  cameraBtn: { 
    position: 'absolute', bottom: 0, right: 0, backgroundColor: '#7c3aed', 
    padding: 10, borderRadius: 20, borderWidth: 3, borderColor: '#0f172a' 
  },
  userName: { fontSize: 22, fontWeight: 'bold' },
  userEmail: { fontSize: 14, marginTop: 4 },
  section: { marginBottom: 25 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, marginLeft: 5 },
  sectionTitle: { fontSize: 13, fontWeight: 'bold', marginLeft: 8, textTransform: 'uppercase', letterSpacing: 1 },
  item: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, borderRadius: 16, marginBottom: 10, borderWidth: 1
  },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  iconContainer: { backgroundColor: 'rgba(124, 58, 237, 0.1)', padding: 10, borderRadius: 12, marginRight: 15 },
  itemTitle: { fontSize: 16, fontWeight: '500' },
});