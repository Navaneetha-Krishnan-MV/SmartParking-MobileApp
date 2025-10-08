import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../../constants/api';
import { PARKING_RATES } from '../../constants/constants';
import { validateBookingForm } from '../../constants/validation';

export default function BookingScreen({ route, navigation }: any) {
  const { place } = route.params;
  const [vehicleNo, setVehicleNo] = useState('');
  const [vehicleCategory, setVehicleCategory] = useState('Two Wheeler');
  const [bookingDate, setBookingDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [slots, setSlots] = useState<any[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [showSlots, setShowSlots] = useState(false);
  const [loading, setLoading] = useState(false);

  const amount = PARKING_RATES[vehicleCategory];

  const fetchSlots = async () => {
    setLoading(true);
    try {
      const data = await api.getSlots(place.name, vehicleCategory);
      if (data.success && data.slots) {
        setSlots(data.slots.sort((a: any, b: any) => a.slotno - b.slotno));
      } else {
        setSlots([]);
      }
    } catch (error) {
      console.error('Error fetching slots:', error);
      Alert.alert('Error', 'Failed to load slots');
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    const validation = validateBookingForm({ vehicleNo, bookingDate, startTime, endTime });
    
    if (!validation.isValid) {
      const firstError = Object.values(validation.errors)[0];
      Alert.alert('Error', firstError as string);
      return;
    }
    
    setShowSlots(true);
    fetchSlots();
  };

  const handleConfirmBooking = async () => {
    if (!selectedSlot) {
      Alert.alert('Error', 'Please select a slot');
      return;
    }

    const email = await AsyncStorage.getItem('email');
    const bookingData = {
      placeName: place.name,
      vehicleNo,
      vehicleCategory,
      startTime,
      endTime,
      bookingDate,
      selectedSlot,
      email,
    };

    setLoading(true);
    try {
      const data = await api.createBooking(bookingData);

      if (data.success) {
        Alert.alert('Success', 'Booking confirmed!', [
          { text: 'OK', onPress: () => navigation.navigate('Bookings') }
        ]);
      } else {
        Alert.alert('Error', data.message || 'Booking failed');
      }
    } catch (error) {
      console.error('Booking error:', error);
      Alert.alert('Error', 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Book Your Slot</Text>
          <Text style={styles.subtitle}>{place.name}</Text>
        </View>

        {!showSlots ? (
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Vehicle Number *</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter vehicle number"
                value={vehicleNo}
                onChangeText={setVehicleNo}
                autoCapitalize="characters"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Vehicle Category</Text>
              <View style={styles.radioGroup}>
                <TouchableOpacity
                  style={styles.radioButton}
                  onPress={() => setVehicleCategory('Two Wheeler')}
                >
                  <View style={[
                    styles.radioCircle,
                    vehicleCategory === 'Two Wheeler' && styles.radioCircleSelected
                  ]} />
                  <Text style={styles.radioText}>Two Wheeler (₹50)</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.radioButton}
                  onPress={() => setVehicleCategory('Four Wheeler')}
                >
                  <View style={[
                    styles.radioCircle,
                    vehicleCategory === 'Four Wheeler' && styles.radioCircleSelected
                  ]} />
                  <Text style={styles.radioText}>Four Wheeler (₹200)</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Booking Date *</Text>
              <TextInput
                style={styles.textInput}
                placeholder="YYYY-MM-DD"
                value={bookingDate}
                onChangeText={setBookingDate}
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Start Time *</Text>
              <TextInput
                style={styles.textInput}
                placeholder="HH:MM (e.g., 09:00)"
                value={startTime}
                onChangeText={setStartTime}
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>End Time *</Text>
              <TextInput
                style={styles.textInput}
                placeholder="HH:MM (e.g., 18:00)"
                value={endTime}
                onChangeText={setEndTime}
                placeholderTextColor="#999"
              />
            </View>

            <TouchableOpacity style={styles.button} onPress={handleContinue}>
              <Text style={styles.buttonText}>Continue to Slot Selection</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.slotContainer}>
            <Text style={styles.slotTitle}>Select Your Slot</Text>
            {loading ? (
              <ActivityIndicator size="large" color="#3B82F6" />
            ) : (
              <View style={styles.slotsGrid}>
                {slots.length > 0 ? (
                  slots.map((slot) => (
                    <TouchableOpacity
                      key={slot.slotno}
                      style={[
                        styles.slotButton,
                        selectedSlot === slot.slotno && styles.slotButtonSelected,
                        slot.status !== 'Available' && styles.slotButtonUnavailable
                      ]}
                      onPress={() => slot.status === 'Available' && setSelectedSlot(slot.slotno)}
                      disabled={slot.status !== 'Available'}
                    >
                      <Text style={[
                        styles.slotButtonText,
                        selectedSlot === slot.slotno && styles.slotButtonTextSelected,
                        slot.status !== 'Available' && styles.slotButtonTextUnavailable
                      ]}>
                        {slot.slotno}
                      </Text>
                    </TouchableOpacity>
                  ))
                ) : (
                  <Text style={styles.noSlotsText}>No slots available</Text>
                )}
              </View>
            )}

            <View style={styles.bookingSummary}>
              <Text style={styles.summaryText}>Amount: ₹{amount}</Text>
              <TouchableOpacity
                style={[styles.button, !selectedSlot && styles.buttonDisabled]}
                onPress={handleConfirmBooking}
                disabled={!selectedSlot || loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Confirm Booking</Text>
                )}
              </TouchableOpacity>
            </View>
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
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#e0e7ff',
    marginTop: 4,
  },
  form: {
    paddingHorizontal: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    color: '#1f2937',
  },
  radioGroup: {
    gap: 12,
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#d1d5db',
    marginRight: 12,
  },
  radioCircleSelected: {
    borderColor: '#3B82F6',
    backgroundColor: '#3B82F6',
  },
  radioText: {
    fontSize: 16,
    color: '#374151',
  },
  button: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  slotContainer: {
    padding: 16,
  },
  slotTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  slotButton: {
    width: '22%',
    aspectRatio: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  slotButtonSelected: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  slotButtonUnavailable: {
    backgroundColor: '#f3f4f6',
    borderColor: '#d1d5db',
  },
  slotButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  slotButtonTextSelected: {
    color: '#fff',
  },
  slotButtonTextUnavailable: {
    color: '#9ca3af',
  },
  noSlotsText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    padding: 20,
    width: '100%',
  },
  bookingSummary: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
  },
  summaryText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 16,
    textAlign: 'center',
  },
});