import React from 'react';
import { View, StyleSheet, ScrollView, Text, SectionList, TouchableOpacity } from 'react-native';
import { Appbar, List, Avatar, Divider, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface ContactItem {
  id: string;
  name: string;
  avatar: string; 
}

interface ContactSection {
  title: string;
  data: ContactItem[];
}

const CONTACTS_DATA: ContactSection[] = [
  { title: 'BẠN BÈ', data: [
    { id: '1', name: 'Ai Vân', avatar: 'A' },
    { id: '2', name: 'Ba Nam', avatar: 'B' },
    { id: '3', name: 'Bảo Ngọc', avatar: 'B' },
    { id: '4', name: 'Bee', avatar: 'B' },
    { id: '5', name: 'Boss', avatar: 'B' },
  ]},
  { title: 'C', data: [
    { id: '6', name: 'Cường', avatar: 'C' },
    { id: '7', name: 'Chuột Mickey', avatar: 'C' },
  ]},
  { title: 'D', data: [
    { id: '8', name: 'Đồng nghiệp', avatar: 'Đ' },
  ]},
];

const renderContactItem = ({ item }: { item: ContactItem }) => {
    const theme = useTheme();

    return (
        <List.Item
            title={item.name}
            left={() => <Avatar.Text size={40} label={item.avatar} style={{ backgroundColor: theme.colors.primary }} />}
            right={() => <MaterialCommunityIcons name="phone" size={20} color={theme.colors.onSurface} style={styles.phoneIcon} />}
            style={styles.contactItem}
        />
    );
};

const ContactsScreen = () => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Appbar.Header style={{ backgroundColor: theme.colors.surface }}>
        <Appbar.Content title="Danh bạ" titleStyle={{ fontWeight: 'bold' as 'bold' }}/>
        <Appbar.Action icon="plus" onPress={() => {}} />
      </Appbar.Header>

      <List.Item
        title="Tìm bạn bè, nhóm..."
        left={() => <MaterialCommunityIcons name="magnify" size={24} color={theme.colors.onSurfaceVariant} style={styles.searchIcon} />}
        style={styles.searchBar}
        titleStyle={styles.searchTitle}
      />
      <Divider />

      {/* Lời mời kết bạn */}
      <List.Item
        title="Lời mời kết bạn"
        description="Danh bạ bạn bè"
        left={() => <MaterialCommunityIcons name="account-plus" size={24} color={theme.colors.primary} style={styles.iconBackground} />}
        right={() => <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.onSurfaceVariant} style={styles.chevronIcon} />}
      />
      <Divider />

      {/* Contacts List */}
      <SectionList
        sections={CONTACTS_DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderContactItem}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={[styles.sectionHeader, { backgroundColor: theme.colors.background, color: theme.colors.primary }]}>
            {title}
          </Text>
        )}
        style={{ flex: 1 }}
      />
    </View>
  );
};

// --- V. STYLES ---

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchBar: {
    backgroundColor: '#fff',
    paddingLeft: 16,
    paddingVertical: 0,
    height: 48,
  },
  searchTitle: { 
    color: '#888', 
    fontSize: 15,
    paddingLeft: 8,
  },
  searchIcon: { 
    alignSelf: 'center', 
    marginRight: 0 
  },
  sectionHeader: {
    paddingVertical: 4,
    paddingHorizontal: 16,
    fontWeight: 'bold',
    fontSize: 12,
  },
  contactItem: {
    paddingLeft: 16,
  },
  phoneIcon: { 
    marginVertical: 10 
  },
  iconBackground: {
    backgroundColor: '#e6e6fa', // Màu nền tím nhạt cho icon
    padding: 8,
    borderRadius: 8,
    alignSelf: 'center',
  },
  chevronIcon: {
    alignSelf: 'center',
  }
});

export default ContactsScreen;