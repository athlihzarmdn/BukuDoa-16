import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, ActivityIndicator } from 'react-native';
import { ArrowLeft, ChevronRight } from 'lucide-react-native';
import { baserowApi, Prayer } from '../services/baserowApi';

interface PrayerDetailProps {
  prayerId: number;
  onBack: () => void;
  onNextPrayer: () => void;
}

export default function PrayerDetail({ prayerId, onBack, onNextPrayer }: PrayerDetailProps) {
  const [prayer, setPrayer] = useState<Prayer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPrayer = async () => {
    try {
      setLoading(true);
      setError(null);
      const baserowPrayer = await baserowApi.getPrayerById(prayerId);
      const transformedPrayer = baserowApi.transformPrayer(baserowPrayer);
      setPrayer(transformedPrayer);
    } catch (err) {
      setError('Gagal memuat doa. Silakan coba lagi.');
      console.error('Error loading prayer:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPrayer();
  }, [prayerId]);

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-pink">
        <View className="bg-primary pt-4 pb-4">
          <View className="flex-row items-center px-4">
            <TouchableOpacity
              onPress={onBack}
              className="mr-4 p-2"
              activeOpacity={0.7}
            >
              <ArrowLeft size={24} color="white" />
            </TouchableOpacity>
            <Text className="text-xl font-bold text-white flex-1 text-center mr-12">
              Memuat...
            </Text>
          </View>
        </View>
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#0ABAB5" />
          <Text className="text-gray-600 mt-4">Memuat doa...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !prayer) {
    return (
      <SafeAreaView className="flex-1 bg-pink">
        <View className="bg-primary pt-4 pb-4">
          <View className="flex-row items-center px-4">
            <TouchableOpacity
              onPress={onBack}
              className="mr-4 p-2"
              activeOpacity={0.7}
            >
              <ArrowLeft size={24} color="white" />
            </TouchableOpacity>
            <Text className="text-xl font-bold text-white flex-1 text-center mr-12">
              Error
            </Text>
          </View>
        </View>
        <View className="flex-1 justify-center items-center px-4">
          <Text className="text-red-500 text-center mb-4">
            {error || 'Doa tidak ditemukan'}
          </Text>
          <TouchableOpacity
            className="bg-primary px-6 py-3 rounded-xl"
            onPress={loadPrayer}
          >
            <Text className="text-white font-semibold">Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-pink">
      <View className="bg-primary pt-4 pb-4">
        <View className="flex-row items-center px-4">
          <TouchableOpacity
            onPress={onBack}
            className="mr-4 p-2"
            activeOpacity={0.7}
          >
            <ArrowLeft size={24} color="white" />
          </TouchableOpacity>
          <Text className="text-xl font-bold text-white flex-1 text-center mr-12">
            {prayer.name}
          </Text>
        </View>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        <View className="bg-white rounded-xl p-6 shadow-sm border border-accent/20 mb-6">
          <Text className="text-2xl font-bold text-gray-800 text-center mb-6">
            {prayer.name}
          </Text>
          
          <View className="bg-accent/20 rounded-lg p-4 mb-6">
            <Text className="text-2xl text-right text-gray-800 leading-10" style={{ fontFamily: 'serif' }}>
              {prayer.arabic}
            </Text>
          </View>
          
          <View className="bg-secondary/20 rounded-lg p-4">
            <Text className="text-base text-gray-700 leading-6">
              <Text className="font-semibold">Artinya: </Text>
              {prayer.translation}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View className="p-4 bg-white border-t border-accent/20">
        <TouchableOpacity
          className="bg-primary rounded-xl py-4 px-6 flex-row items-center justify-center"
          onPress={onNextPrayer}
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold text-lg mr-2">
            Doa Selanjutnya
          </Text>
          <ChevronRight size={20} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}