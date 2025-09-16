import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { Search } from 'lucide-react-native';
import { baserowApi, Prayer } from '../services/baserowApi';

interface PrayerListProps {
  onSelectPrayer: (prayer: Prayer) => void;
}

export default function PrayerList({ onSelectPrayer }: PrayerListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [prayers, setPrayers] = useState<Prayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const loadPrayers = async (page: number = 1) => {
    try {
      setLoading(true);
      setError(null);
      const response = await baserowApi.getPrayers(page, 6);
      const transformedPrayers = baserowApi.transformPrayers(response.results);
      setPrayers(transformedPrayers);
      setTotalPages(Math.ceil(response.count / 6));
      setCurrentPage(page);
    } catch (err) {
      setError('Gagal memuat doa. Silakan coba lagi.');
      console.error('Error loading prayers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPrayers(1);
  }, []);

  const filteredPrayers = prayers.filter(prayer =>
    prayer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderPrayerItem = ({ item }: { item: Prayer }) => (
    <TouchableOpacity
      className="bg-white mx-4 mb-3 p-4 rounded-xl shadow-sm border border-accent/20"
      onPress={() => onSelectPrayer(item)}
      activeOpacity={0.7}
    >
      <Text className="text-lg font-semibold text-gray-800 mb-1">
        {item.name}
      </Text>
      <Text className="text-sm text-gray-500" numberOfLines={1}>
        {item.translation}
      </Text>
    </TouchableOpacity>
  );

  const renderPagination = () => (
    <View className="flex-row justify-center items-center py-4 px-4">
      {Array.from({ length: Math.min(totalPages, 3) }, (_, index) => {
        const pageNumber = index + 1;
        const isActive = pageNumber === currentPage;
        
        return (
          <TouchableOpacity
            key={pageNumber}
            className={`mx-2 w-10 h-10 rounded-full items-center justify-center ${
              isActive ? 'bg-primary' : 'bg-white border border-primary'
            }`}
            onPress={() => loadPrayers(pageNumber)}
            activeOpacity={0.7}
          >
            <Text className={`font-semibold ${isActive ? 'text-white' : 'text-primary'}`}>
              {pageNumber}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-pink">
        <View className="bg-primary pt-4 pb-6">
          <Text className="text-2xl font-bold text-white text-center mb-4">
            BukuDoa 16
          </Text>
        </View>
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#0ABAB5" />
          <Text className="text-gray-600 mt-4">Memuat doa...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-pink">
        <View className="bg-primary pt-4 pb-6">
          <Text className="text-2xl font-bold text-white text-center mb-4">
            BukuDoa 16
          </Text>
        </View>
        <View className="flex-1 justify-center items-center px-4">
          <Text className="text-red-500 text-center mb-4">{error}</Text>
          <TouchableOpacity
            className="bg-primary px-6 py-3 rounded-xl"
            onPress={() => loadPrayers(currentPage)}
          >
            <Text className="text-white font-semibold">Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-pink">
      <View className="bg-primary pt-4 pb-6">
        <Text className="text-2xl font-bold text-white text-center mb-4">
          BukuDoa 16
        </Text>
        
        <View className="mx-4 bg-white rounded-xl flex-row items-center px-4 py-3 shadow-sm">
          <Search size={20} color="#0ABAB5" />
          <TextInput
            className="flex-1 ml-3 text-gray-700 text-base"
            placeholder="Cari Doa..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <FlatList
        data={filteredPrayers}
        renderItem={renderPrayerItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center py-8">
            <Text className="text-gray-500 text-center">
              {searchQuery ? 'Tidak ada doa yang ditemukan' : 'Tidak ada doa tersedia'}
            </Text>
          </View>
        }
      />

      {!searchQuery && renderPagination()}
    </SafeAreaView>
  );
}