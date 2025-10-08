export const validateEmail = (email: string): boolean => {
  const regex = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/;
  return regex.test(email);
};

export const validatePassword = (password: string): boolean => {
  const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
  return regex.test(password);
};

export const validatePhone = (phone: string): boolean => {
  return /^\d{10}$/.test(phone);
};

export const validateVehicleNumber = (vehicleNo: string): boolean => {
  return !!(vehicleNo && vehicleNo.trim().length > 0);
};

export const validateBookingForm = (data: any) => {
  const errors: any = {};
  
  if (!validateVehicleNumber(data.vehicleNo)) {
    errors.vehicleNo = 'Vehicle number is required';
  }
  
  if (!data.bookingDate) {
    errors.bookingDate = 'Booking date is required';
  }
  
  if (!data.startTime) {
    errors.startTime = 'Start time is required';
  }
  
  if (!data.endTime) {
    errors.endTime = 'End time is required';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};