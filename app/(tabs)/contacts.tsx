import React from 'react';
import { View, StyleSheet, ScrollView, Text, SectionList } from 'react-native';
import { Appbar, List, Avatar, Divider, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const CONTACTS_DATA = [
  { title: 'BẠN BÈ', data: [
    { id: '1', name: 'Ai Vân', avatar: 'A' },
    { id: '2', name: 'Ba Nam', avatar: 'B' },
    { id: '3', name: 'Bảo Ngọc', avatar: 'B' },
    { id: '4', name: 'Bee', avatar: 'B' },
    { id: '5', name: 'Boss', avatar: 'B' },
  ]},
  { title: 'C', data: [
    { id: '6', name: 'Cường', avatar: 'C' },
  ]},
];

const AlphabetIndex = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0-9'];

const ContactsScreen = () => {
  const theme = useTheme();

  const renderContactItem = ({ item }: { item: typeof CONTACTS_DATA[0]['data'][0] }) => (
    <List.Item
      title={item.name}
      left={() => <Avatar.Text size={40} label={item.avatar} style={{ backgroundColor: theme.colors.primary }} />}
      right={() => <MaterialCommunityIcons name="phone" size={20} color={theme.colors.onSurface} style={{ marginVertical: 10 }} />}
      style={styles.contactItem}
    />
  );

  return (
    <View style={styles.container}>
      <Appbar.Header style={{ backgroundColor: theme.colors.surface }}>
        <Appbar.Content title="Danh bạ" />
        <Appbar.Action icon="plus" onPress={() => {}} />
      </Appbar.Header>

      <List.Item
        title="Tìm bạn bè, nhóm..."
        left={() => <MaterialCommunityIcons name="magnify" size={24} color={theme.colors.onSurfaceVariant} style={{ alignSelf: 'center' }} />}
        style={{ backgroundColor: theme.colors.background, paddingLeft: 0 }}
        titleStyle={{ color: theme.colors.onSurfaceVariant, fontSize: 14 }}
      />
      <Divider />

      <List.Item
        title="Lời mời kết bạn"
        description="Danh bạ bạn bè"
        left={() => <MaterialCommunityIcons name="account-plus" size={24} color={theme.colors.primary} style={styles.iconBackground} />}
        right={() => <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.onSurfaceVariant} />}
      />
      <Divider />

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  iconBackground: {
    backgroundColor: '#e6e6fa', 
    padding: 8,
    borderRadius: 8,
    alignSelf: 'center',
  }
});

export default ContactsScreen;