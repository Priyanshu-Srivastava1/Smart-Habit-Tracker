// src/utils/dateUtils.js

// Get today's local date string in YYYY-MM-DD format
export const getTodayString = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Given a date string and number of days to subtract, returns the formatted string
export const getPreviousDateString = (dateStr, days = 1) => {
  const date = new Date(dateStr);
  date.setDate(date.getDate() - days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Calculates current streak by checking backwards from today or yesterday
export const calculateStreak = (datesCompleted) => {
  if (!datesCompleted || datesCompleted.length === 0) return 0;
  
  const today = getTodayString();
  const yesterday = getPreviousDateString(today, 1);
  
  let streak = 0;
  let currentDateToCheck = datesCompleted.includes(today) ? today : (datesCompleted.includes(yesterday) ? yesterday : null);
  
  if (!currentDateToCheck) return 0; // Streak broken
  
  while (datesCompleted.includes(currentDateToCheck)) {
    streak++;
    currentDateToCheck = getPreviousDateString(currentDateToCheck, 1);
  }
  
  return streak;
};

// Generate an array of dates for the last 7 days including today
export const getLast7Days = () => {
  const days = [];
  const today = getTodayString();
  for (let i = 6; i >= 0; i--) {
    days.push(getPreviousDateString(today, i));
  }
  return days;
};

// Format a date string like 'YYYY-MM-DD' to a short day name e.g., 'Mon'
export const getShortDayName = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};
