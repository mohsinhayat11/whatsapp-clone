import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { callsData } from '../data/dummyData';

export default function CallsScreen() {
  return (
    <View style={styles.container}>
      {/* Create Call Link Section */}
      <View style={styles.linkContainer}>
        <View style={styles.linkIconBg}>
          <Ionicons name="link-outline" size={24} color="white" />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Create call link</Text>
          <Text style={styles.subtitle}>Share a link for your WhatsApp call</Text>
        </View>
      </View>

      <Text style={styles.heading}>Recent</Text>

      {/* Calls List */}
      <FlatList
        data={callsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.callItem}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={styles.callDetails}>
              <Text style={[styles.title, item.status === 'missed' && { color: 'red' }]}>{item.name}</Text>
              <View style={styles.callTimeRow}>
                <MaterialCommunityIcons 
                  name={item.status === 'missed' ? 'arrow-bottom-left' : item.status === 'incoming' ? 'arrow-bottom-left' : 'arrow-top-right'} 
                  size={16} 
                  color={item.status === 'missed' ? 'red' : '#008069'} 
                />
                <Text style={styles.subtitle}>{item.time}</Text>
              </View>
            </View>
            <Ionicons name={item.type === 'video' ? 'videocam' : 'call'} size={24} color="#008069" />
          </View>
        )}
      />

      <TouchableOpacity style={styles.fab}>
        <MaterialCommunityIcons name="phone-plus" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  linkContainer: { flexDirection: 'row', alignItems: 'center', padding: 15 },
  linkIconBg: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#008069', justifyContent: 'center', alignItems: 'center' },
  textContainer: { marginLeft: 15 },
  title: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 3 },
  heading: { fontSize: 14, fontWeight: 'bold', color: '#666', paddingHorizontal: 15, paddingVertical: 5 },
  callItem: { flexDirection: 'row', alignItems: 'center', padding: 15 },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  callDetails: { flex: 1, marginLeft: 15 },
  callTimeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 3 },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#008069', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 },
});