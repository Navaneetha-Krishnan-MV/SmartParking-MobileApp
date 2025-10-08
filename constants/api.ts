import { API_BASE_URL } from './constants';

export const api = {
  login: async (email: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return response.json();
  },

  signup: async (email: string, password: string, phoneNumber: string) => {
    const response = await fetch(`${API_BASE_URL}/api/authentication`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, phoneNumber: `+91${phoneNumber}` }),
    });
    return response.json();
  },

  getParkingPlaces: async () => {
    const response = await fetch(`${API_BASE_URL}/api/parking-places`);
    return response.json();
  },

  getSlots: async (placeName: string, vehicleCategory: string) => {
    const url = `${API_BASE_URL}/api/slots?placeName=${encodeURIComponent(placeName)}&vehicleCategory=${encodeURIComponent(vehicleCategory)}`;
    const response = await fetch(url);
    return response.json();
  },

  createBooking: async (bookingData: any) => {
    const response = await fetch(`${API_BASE_URL}/api/userprofiledetails`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData),
    });
    return response.json();
  },

  getBookings: async (email: string) => {
    const response = await fetch(`${API_BASE_URL}/api/bookings-by-email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    return response.json();
  },

  cancelBooking: async (placeName: string, slotNo: number, vehicleCategory: string) => {
    const response = await fetch(`${API_BASE_URL}/api/deleteslot`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placeName, slotNo, vehicleCategory }),
    });
    return response.json();
  },

  saveProfile: async (profileData: any) => {
    const response = await fetch(`${API_BASE_URL}/api/profiledetails`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profileData),
    });
    return response.json();
  },
};