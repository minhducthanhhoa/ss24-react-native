import React from 'react';
import { View, StyleSheet, ScrollView, Text, FlatList, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { Appbar, useTheme, Card, Avatar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface UtilityApp {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface LotteryResultProps {
  city: string;
  result: string;
}

const UTILITY_APPS: UtilityApp[] = [
  { id: '1', name: 'Shop', icon: 'shopping', color: '#6A5ACD' },
  { id: '2', name: 'Home & Car', icon: 'car', color: '#00BFFF' },
  { id: '3', name: 'Sticker', icon: 'emoticon', color: '#FF6347' },
  { id: '4', name: 'eGovernment', icon: 'city', color: '#3CB371' },
  { id: '5', name: 'Ví ZaloPay', icon: 'wallet', color: '#1E90FF' },
  { id: '6', name: 'Nạp tiền ĐT', icon: 'cellphone', color: '#FFD700' },
  { id: '7', name: 'Trả hóa đơn', icon: 'receipt', color: '#8A2BE2' },
  { id: '8', name: 'Fiza', icon: 'finance', color: '#00CED1' },
  { id: '9', name: 'Tích lũy', icon: 'currency-usd', color: '#FF4500' },
  { id: '10', name: 'Mini Apps', icon: 'puzzle', color: '#DA70D6' },
];

const LotteryResult: React.FC<LotteryResultProps> = ({ city, result }) => (
  <View style={styles.lotteryRow}>
    <Text style={styles.lotteryCity}>{city}</Text>
    <Text style={styles.lotteryResult}>{result}</Text>
  </View>
);

const renderUtilityItem = ({ item }: { item: UtilityApp }) => {
  return (
    <View style={styles.utilityItemContainer}>
      <TouchableOpacity style={styles.utilityIcon} onPress={() => {}}>
        <MaterialCommunityIcons name={item.icon as any} size={24} color="white" style={{ backgroundColor: item.color, padding: 8, borderRadius: 10 }} />
      </TouchableOpacity>
      <Text style={styles.utilityName}>{item.name}</Text>
    </View>
  );
};

const ExploreScreen = () => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Appbar.Header style={{ backgroundColor: theme.colors.surface }}>
        <Appbar.Content title="Khám phá" titleStyle={{ fontWeight: 'bold' as 'bold' }}/>
        <Appbar.Action icon="magnify" onPress={() => {}} />
        <Appbar.Action icon="qrcode-scan" onPress={() => {}} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <Text style={styles.sectionTitle}>Tiện ích cho bạn</Text>
        <FlatList
          data={UTILITY_APPS}
          renderItem={renderUtilityItem}
          keyExtractor={(item) => item.id}
          numColumns={4}
          scrollEnabled={false}
          columnWrapperStyle={styles.row as ViewStyle}
        />

        <Card style={styles.card}>
          <Text style={styles.cardHeader}>Đồ vé số - Miền Nam</Text>
          <Text style={styles.subtext}>
            Xem chi tiết kết quả hôm nay
          </Text>
          <LotteryResult city="Đà Lạt" result="440765" />
          <LotteryResult city="Tiền Giang" result="864379" />
          <LotteryResult city="Kiên Giang" result="556519" />
          <View style={styles.lotteryFooter}>
            <Text style={styles.lotteryFooterText}>Dò kết quả xổ số hàng ngày</Text>
            <Text style={styles.lotteryFooterLink}>Đi ngay </Text>
          </View>
        </Card>
    
        <Text style={styles.sectionTitle}>Món ngon trên Zalo Connect</Text>
        <Card style={[styles.card, styles.foodCard]}>
          <View style={styles.searchBar}>
            <MaterialCommunityIcons name="magnify" size={20} color={theme.colors.onSurfaceVariant} />
            <Text style={{ marginLeft: 8, color: theme.colors.onSurfaceVariant }}>Tìm món ngon...</Text>
          </View>
          <View style={styles.foodTags}>
            {['Gần bạn', 'Thực phẩm', 'Đồ ăn vặt', 'Bánh ngọt', 'Trái cây'].map(tag => (
              <View key={tag} style={styles.foodTag}>
                <Text style={styles.foodTagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', 
  },
  scrollContent: {
    paddingBottom: 20,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginHorizontal: 16,
    marginTop: 15,
    marginBottom: 10,
  },
  row: {
    justifyContent: 'space-around',
    marginVertical: 5,
  },
  utilityItemContainer: {
    alignItems: 'center',
    width: '25%',
    paddingVertical: 5,
  },
  utilityIcon: {
    marginBottom: 5,
  },
  utilityName: {
    fontSize: 12,
    textAlign: 'center',
    color: '#333',
  },
  card: {
    marginHorizontal: 16,
    padding: 15,
    marginTop: 10,
    borderRadius: 8,
    elevation: 1,
  },
  cardHeader: {
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 5,
  },
  subtext: {
    color: 'red',
    fontSize: 12,
    marginBottom: 10,
  },
  lotteryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  lotteryCity: {
    fontWeight: 'bold',
  },
  lotteryResult: {
    color: '#9932CC', 
    fontWeight: 'bold',
  },
  lotteryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginTop: 10,
    paddingTop: 10,
  },
  lotteryFooterText: {
    color: '#999',
  },
  lotteryFooterLink: {
    color: '#1E90FF', 
    fontWeight: 'bold',
  },
  foodCard: {
    backgroundColor: '#f5f5f5', 
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 20,
    marginBottom: 10,
    elevation: 1,
  },
  foodTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  foodTag: {
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  foodTagText: {
    fontSize: 12,
  }
});

export default ExploreScreen;