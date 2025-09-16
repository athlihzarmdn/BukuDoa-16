import React from 'react';
import { StatusBar } from 'expo-status-bar';
import PrayerList from '../components/PrayerList';
import { Prayer } from '../services/baserowApi';
import { router } from 'expo-router';

export default function HomeScreen() {
  const handleSelectPrayer = (prayer: Prayer) => {
    router.push(`/prayer/${prayer.id}`);
  };

  return (
    <>
      <StatusBar style="light" backgroundColor="#0ABAB5" />
      <PrayerList onSelectPrayer={handleSelectPrayer} />
    </>
  );
}