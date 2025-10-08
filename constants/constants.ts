export const API_BASE_URL = 'https://parking-0wap.onrender.com';

export const CITIES = ['Chennai', 'Madurai', 'Coimbatore'];

export const REGIONS: { [key: string]: string[] } = {
  Chennai: ['Chennai North', 'Chennai East', 'Chennai South', 'Chennai West'],
  Madurai: ['Madurai North', 'Madurai East', 'Madurai South', 'Madurai West'],
  Coimbatore: ['Coimbatore North', 'Coimbatore South', 'Coimbatore East', 'Coimbatore West']
};

export const PARKING_RATES: { [key: string]: number } = {
  'Two Wheeler': 50,
  'Four Wheeler': 200,
};

export const VEHICLE_CATEGORIES = {
  TWO_WHEELER: 'Two Wheeler',
  FOUR_WHEELER: 'Four Wheeler',
};