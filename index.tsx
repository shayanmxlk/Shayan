import { FontAwesome, Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  // State to count likes and followers
  const [likes, setLikes] = useState(24);
  const [followers, setFollowers] = useState(150); // Started with 150 followers

  // Function to handle Likes
  const handleLikePress = () => {
    setLikes(likes + 1);
  };

  // Function to handle Follows
  const handleFollowPress = () => {
    setFollowers(followers + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        
        {/* Profile Picture */}
        <View style={styles.ring}>
          <FontAwesome name="user-circle" size={80} color="#1c1c1c" />
        </View>

        {/* Name and Subtitle */}
        <Text style={styles.name}>Shayan Malik</Text>
        <Text style={styles.sub}>Software Company</Text>

        {/* Buttons Row */}
        <View style={styles.row}>
          
          {/* LIKE BUTTON - Updates Likes */}
          <TouchableOpacity style={styles.likeBtn} onPress={handleLikePress}>
            <Ionicons name="heart" size={18} color="black" />
            <Text style={styles.likeText}>{likes}</Text>
          </TouchableOpacity>

          {/* FOLLOW BUTTON - Updates Followers */}
          <TouchableOpacity style={styles.followBtn} onPress={handleFollowPress}>
            <FontAwesome name="user-plus" size={16} color="white" />
            <Text style={styles.followText}> {followers}</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>SECP Registered Private Limited Company</Text>

      </View>
    </SafeAreaView>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  card: { width: '90%', backgroundColor: '#2a2a2a', borderRadius: 30, padding: 30, alignItems: 'center' },
  ring: { width: 110, height: 110, borderRadius: 55, borderWidth: 4, borderColor: '#ff7b00', justifyContent: 'center', alignItems: 'center', backgroundColor: '#1e1e1e', marginBottom: 15 },
  name: { fontSize: 26, fontWeight: 'bold', color: 'white' },
  sub: { fontSize: 15, color: '#b0b0b0', marginBottom: 25 },
  row: { flexDirection: 'row', gap: 15, marginBottom: 25 },
  
  // Styles for Like Button
  likeBtn: { backgroundColor: '#ff7b00', flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 12 },
  likeText: { color: 'black', fontWeight: 'bold', fontSize: 16, marginLeft: 6 },
  
  // Styles for Follow Button
  followBtn: { backgroundColor: '#333', flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 12 },
  followText: { color: 'white', fontWeight: 'bold', fontSize: 15, marginLeft: 6 },
  
  footer: { color: '#888', fontSize: 12, fontStyle: 'italic', textAlign: 'center' }
});