import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { statusData } from '../data/dummyData';

export default function StatusScreen() {
  return (
    <View style={styles.container}>
      {/* My Status Section */}
      <View style={styles.myStatusContainer}>
        <View>
          <Image source={{ uri: 'https://randomuser.me/api/portraits/men/99.jpg' }} style={styles.avatar} />
          <View style={styles.addIcon}>
            <MaterialCommunityIcons name="plus" size={16} color="white" />
          </View>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>My status</Text>
          <Text style={styles.subtitle}>Tap to add status update</Text>
        </View>
      </View>

      <Text style={styles.heading}>Recent updates</Text>

      {/* Recent Status List */}
      <FlatList
        data={statusData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.statusItem}>
            {/* Green border around avatar to show new status */}
            <View style={styles.statusBorder}>
              <Image source={{ uri: item.avatar }} style={styles.avatarSmall} />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.subtitle}>{item.time}</Text>
            </View>
          </View>
        )}
      />

      <TouchableOpacity style={styles.fab}>
        <MaterialCommunityIcons name="camera" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  myStatusContainer: { flexDirection: 'row', alignItems: 'center', padding: 15 },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  addIcon: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#008069', borderRadius: 10, width: 20, height: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#fff' },
  textContainer: { marginLeft: 15 },
  title: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 3 },
  heading: { fontSize: 14, fontWeight: 'bold', color: '#666', paddingHorizontal: 15, paddingVertical: 5, backgroundColor: '#f2f2f2' },
  statusItem: { flexDirection: 'row', alignItems: 'center', padding: 15 },
  statusBorder: { borderWidth: 2, borderColor: '#008069', borderRadius: 30, padding: 2 },
  avatarSmall: { width: 46, height: 46, borderRadius: 23 },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#008069', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 },
});