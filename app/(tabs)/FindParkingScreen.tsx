import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { api } from '../../constants/api';
import { CITIES, REGIONS } from '../../constants/constants';

export default function FindParkingScreen({ navigation }: any) {
  const [city, setCity] = useState('');
  const [region, setRegion] = useState('');
  const [parkingPlaces, setParkingPlaces] = useState<any[]>([]);
  const [filteredPlaces, setFilteredPlaces] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchParkingPlaces();
  }, []);

  useEffect(() => {
    if (city && region) {
      const filtered = parkingPlaces.filter(
        place => place.city === city && place.region === region
      );
      setFilteredPlaces(filtered);
    } else {
      setFilteredPlaces([]);
    }
  }, [city, region, parkingPlaces]);

  const fetchParkingPlaces = async () => {
    setLoading(true);
    try {
      const data = await api.getParkingPlaces();
      setParkingPlaces(data);
    } catch (error) {
      console.error('Error fetching parking places:', error);
      Alert.alert('Error', 'Failed to load parking places');
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = (place: any) => {
    navigation.navigate('Booking', { 
      place,
      // Add any other parameters you need to pass to the booking screen
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Find Your Parking Spot</Text>
        </View>

        <View style={styles.selectionContainer}>
          <Text style={styles.label}>Select City</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipContainer}>
            {CITIES.map((c) => (
              <TouchableOpacity
                key={c}
                style={[styles.chip, city === c && styles.chipSelected]}
                onPress={() => {
                  setCity(c);
                  setRegion('');
                }}
              >
                <Text style={[styles.chipText, city === c && styles.chipTextSelected]}>
                  {c}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {city && (
            <>
              <Text style={styles.label}>Select Region</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipContainer}>
                {REGIONS[city].map((r) => (
                  <TouchableOpacity
                    key={r}
                    style={[styles.chip, region === r && styles.chipSelected]}
                    onPress={() => setRegion(r)}
                  >
                    <Text style={[styles.chipText, region === r && styles.chipTextSelected]}>
                      {r}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </>
          )}
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#3B82F6" style={styles.loader} />
        ) : (
          <View style={styles.parkingList}>
            {filteredPlaces.length > 0 ? (
              filteredPlaces.map((place, index) => (
                <View key={index} style={styles.parkingCard}>
                  <View style={styles.parkingCardHeader}>
                    <Ionicons name="location" size={24} color="#3B82F6" />
                    <Text style={styles.parkingName}>{place.name}</Text>
                  </View>
                  <Text style={styles.parkingAddress}>{place.address}</Text>
                  <View style={styles.capacityContainer}>
                    <View style={styles.capacityItem}>
                      <Ionicons name="bicycle" size={20} color="#666" />
                      <Text style={styles.capacityText}>
                        2W: {place.atcapacity || 0}/{place.tcapacity}
                      </Text>
                    </View>
                    <View style={styles.capacityItem}>
                      <Ionicons name="car" size={20} color="#666" />
                      <Text style={styles.capacityText}>
                        4W: {place.afcapacity || 0}/{place.fcapacity}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.features}>{place.features}</Text>
                  <TouchableOpacity
                    style={styles.bookButton}
                    onPress={() => handleBooking(place)}
                  >
                    <Text style={styles.bookButtonText}>Book Now</Text>
                  </TouchableOpacity>
                </View>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="car-outline" size={64} color="#ccc" />
                <Text style={styles.emptyStateText}>
                  {city && region 
                    ? 'No parking spaces available' 
                    : 'Select a city and region to see available parking'}
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    backgroundColor: '#3B82F6',
    borderRadius: 16,
    margin: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  selectionContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
    marginTop: 8,
  },
  chipContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  chipSelected: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  chipText: {
    fontSize: 14,
    color: '#6b7280',
  },
  chipTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  parkingList: {
    paddingHorizontal: 16,
  },
  parkingCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  parkingCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  parkingName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
    marginLeft: 8,
    flex: 1,
  },
  parkingAddress: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  capacityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
    paddingVertical: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
  },
  capacityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  capacityText: {
    fontSize: 14,
    color: '#4b5563',
    fontWeight: '500',
  },
  features: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 12,
    fontStyle: 'italic',
  },
  bookButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 16,
    textAlign: 'center',
  },
  loader: {
    marginTop: 40,
  },
});