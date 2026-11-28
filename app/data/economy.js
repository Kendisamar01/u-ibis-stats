export const economyByYear = {
  2023: { gdpGrowth: 5.05, inflation: 2.61, exports: 258.8, imports: 221.9, unemployment: 5.32 },
  2024: { gdpGrowth: 5.03, inflation: 1.57, exports: 264.7, imports: 233.6, unemployment: 4.91 },
  2025: { gdpGrowth: 5.11, inflation: 2.65, exports: 276.3, imports: 244.1, unemployment: 4.76 },
};

export const gdpTrend = {
  labels: ['2023', '2024', '2025'],
  growth: [5.05, 5.03, 5.11],
  inflation: [2.61, 1.57, 2.65],
};

export const tradeTrend = {
  labels: ['2023', '2024', '2025'],
  exports: [258.8, 264.7, 276.3],
  imports: [221.9, 233.6, 244.1],
};

export const sectors2025 = [
  { label: 'Industri', value: 18.7, color: '#0f6a4a' },
  { label: 'Perdagangan', value: 13.1, color: '#1f9d73' },
  { label: 'Pertanian', value: 12.6, color: '#d97706' },
  { label: 'Konstruksi', value: 10.2, color: '#4f7ea8' },
  { label: 'Pertambangan', value: 9.2, color: '#7a8b83' },
  { label: 'Lainnya', value: 36.2, color: '#a7c4b7' },
];
