import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { api } from '../../constants/api';

export default function MyBookingsScreen() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const email = await AsyncStorage.getItem('email');
    if (!email) return;

    setLoading(true);
    try {
      const data = await api.getBookings(email);
      if (data.success) {
        setBookings(data.bookings);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
      Alert.alert('Error', 'Failed to load bookings');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleCancelBooking = async (booking: any) => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this booking?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          style: 'destructive',
          onPress: async () => {
            try {
              const data = await api.cancelBooking(
                booking.place_name,
                booking.slot,
                booking.vehicle_category
              );

              if (data.success) {
                Alert.alert('Success', 'Booking cancelled successfully');
                fetchBookings();
              } else {
                Alert.alert('Error', 'Failed to cancel booking');
              }
            } catch (error) {
              console.error('Error cancelling booking:', error);
              Alert.alert('Error', 'Failed to cancel booking');
            }
          }
        }
      ]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchBookings();
  };

  return (
    <SafeAreaView style={styles.container}>
      {loading && !refreshing ? (
        <ActivityIndicator size="large" color="#3B82F6" style={styles.loader} />
      ) : (
        <ScrollView 
          style={styles.scrollView}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <View style={styles.header}>
            <Text style={styles.title}>My Bookings</Text>
          </View>

          {bookings.length > 0 ? (
            bookings.map((booking, index) => (
              <View key={index} style={styles.bookingCard}>
                <View style={styles.bookingCardHeader}>
                  <Text style={styles.bookingCardTitle}>Booking #{index + 1}</Text>
                  <View style={styles.slotBadge}>
                    <Text style={styles.slotBadgeText}>Slot {booking.slot}</Text>
                  </View>
                </View>

                <View style={styles.bookingDetail}>
                  <Ionicons name="car-outline" size={18} color="#666" />
                  <Text style={styles.bookingDetailText}>{booking.vehicle_no}</Text>
                </View>

                <View style={styles.bookingDetail}>
                  <Ionicons name="location-outline" size={18} color="#666" />
                  <Text style={styles.bookingDetailText}>{booking.place_name}</Text>
                </View>

                <View style={styles.bookingDetail}>
                  <Ionicons name="calendar-outline" size={18} color="#666" />
                  <Text style={styles.bookingDetailText}>
                    {formatDate(booking.booking_date)}
                  </Text>
                </View>

                <View style={styles.bookingDetail}>
                  <Ionicons name="time-outline" size={18} color="#666" />
                  <Text style={styles.bookingDetailText}>
                    {booking.start_time} - {booking.end_time}
                  </Text>
                </View>

                <View style={styles.bookingDetail}>
                  <Ionicons name="pricetag-outline" size={18} color="#666" />
                  <Text style={styles.bookingDetailText}>{booking.vehicle_category}</Text>
                </View>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => handleCancelBooking(booking)}
                >
                  <Text style={styles.cancelButtonText}>Cancel Booking</Text>
                </TouchableOpacity>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={64} color="#ccc" />
              <Text style={styles.emptyStateText}>No bookings found</Text>
              <Text style={styles.emptyStateSubtext}>
                Book a parking slot to see it here
              </Text>
            </View>
          )}
        </ScrollView>
      )}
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
  bookingCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bookingCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  bookingCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
  },
  slotBadge: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  slotBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  bookingDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  bookingDetailText: {
    fontSize: 15,
    color: '#4b5563',
  },
  cancelButton: {
    backgroundColor: '#EF4444',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    marginTop: 60,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#6b7280',
    marginTop: 16,
    textAlign: 'center',
    fontWeight: '600',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 8,
    textAlign: 'center',
  },
  loader: {
    marginTop: 40,
  },
});