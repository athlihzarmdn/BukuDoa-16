import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import PrayerDetail from '../../components/PrayerDetail';
import { router } from 'expo-router';

export default function PrayerPage() {
  const { id } = useLocalSearchParams();
  const prayerId = parseInt(id as string);

  const handleBack = () => {
    router.back();
  };

  const handleNextPrayer = () => {
    router.push(`/prayer/${prayerId + 1}`);
  };

  return (
    <PrayerDetail
      prayerId={prayerId}
      onBack={handleBack}
      onNextPrayer={handleNextPrayer}
    />
  );
}