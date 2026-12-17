const STORAGE_KEY = 'stayflow-dashboard-settings';

export const defaultDashboardSettings = {
  compactStats: false,
  showRecentReservations: true,
  prioritizePendingReservations: false,
};

export function readDashboardSettings() {
  try {
    const savedSettings = localStorage.getItem(STORAGE_KEY);

    return savedSettings
      ? { ...defaultDashboardSettings, ...JSON.parse(savedSettings) }
      : { ...defaultDashboardSettings };
  } catch {
    return { ...defaultDashboardSettings };
  }
}

export function saveDashboardSettings(settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}
