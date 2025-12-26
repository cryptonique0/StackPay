// Storage utilities for local data persistence

const STORAGE_KEYS = {
  WALLET_ADDRESS: 'stackpay_wallet_address',
  THEME: 'stackpay_theme',
  NETWORK: 'stackpay_network',
  RECENT_STREAMS: 'stackpay_recent_streams',
  FAVORITES: 'stackpay_favorites',
};

export const storage = {
  // Get item from localStorage
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from storage:', error);
      return null;
    }
  },

  // Set item in localStorage
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error writing to storage:', error);
      return false;
    }
  },

  // Remove item from localStorage
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from storage:', error);
      return false;
    }
  },

  // Clear all storage
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  },
};

export const saveWalletAddress = (address) => storage.set(STORAGE_KEYS.WALLET_ADDRESS, address);
export const getWalletAddress = () => storage.get(STORAGE_KEYS.WALLET_ADDRESS);

export const saveTheme = (theme) => storage.set(STORAGE_KEYS.THEME, theme);
export const getTheme = () => storage.get(STORAGE_KEYS.THEME) || 'light';

export const saveNetwork = (network) => storage.set(STORAGE_KEYS.NETWORK, network);
export const getNetwork = () => storage.get(STORAGE_KEYS.NETWORK) || 'testnet';

export const addRecentStream = (streamId) => {
  const recent = storage.get(STORAGE_KEYS.RECENT_STREAMS) || [];
  const updated = [streamId, ...recent.filter(id => id !== streamId)].slice(0, 10);
  storage.set(STORAGE_KEYS.RECENT_STREAMS, updated);
};

export const getRecentStreams = () => storage.get(STORAGE_KEYS.RECENT_STREAMS) || [];

export const toggleFavorite = (streamId) => {
  const favorites = storage.get(STORAGE_KEYS.FAVORITES) || [];
  const updated = favorites.includes(streamId)
    ? favorites.filter(id => id !== streamId)
    : [...favorites, streamId];
  storage.set(STORAGE_KEYS.FAVORITES, updated);
  return updated.includes(streamId);
};

export const getFavorites = () => storage.get(STORAGE_KEYS.FAVORITES) || [];
