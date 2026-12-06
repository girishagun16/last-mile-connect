export interface SavedBookmark {
  id: string;
  title: string;
  pickupLocation: string;
  dropLocation: string;
  cargoType: string;
  approxWeightKg: number;
  vehicleType: string;
  estimatedPrice: number;
  savedAt: string;
}

const STORAGE_KEY_BOOKMARKS = 'lmc_saved_bookmarks';
const STORAGE_KEY_SEARCH_HISTORY = 'lmc_search_history';

export const localHistoryService = {
  getBookmarks(): SavedBookmark[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY_BOOKMARKS);
      if (!data) {
        // Seed initial friendly examples for rural Maharashtra
        const initial: SavedBookmark[] = [
          {
            id: 'bm-1',
            title: 'Baramati Grape Packhouse to Gultekdi Mandi, Pune',
            pickupLocation: 'Baramati Agro Cluster, MIDC',
            dropLocation: 'Market Yard / Gultekdi Mandi, Pune',
            cargoType: 'Fresh Table Grapes (Boxes)',
            approxWeightKg: 850,
            vehicleType: 'Tata Ace (Chhota Hathi)',
            estimatedPrice: 2450,
            savedAt: new Date(Date.now() - 86400000 * 2).toISOString()
          },
          {
            id: 'bm-2',
            title: 'Indapur Dairy Farm to Hadapsar Processing Hub',
            pickupLocation: 'Indapur Milk Chilling Centre',
            dropLocation: 'Hadapsar Industrial Area, Pune',
            cargoType: 'Milk Cans (Cold Transit)',
            approxWeightKg: 1200,
            vehicleType: 'Mahindra Bolero Maxi Truck',
            estimatedPrice: 3100,
            savedAt: new Date(Date.now() - 86400000 * 5).toISOString()
          }
        ];
        localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(initial));
        return initial;
      }
      return JSON.parse(data);
    } catch {
      return [];
    }
  },

  saveBookmark(bookmark: Omit<SavedBookmark, 'id' | 'savedAt'>): SavedBookmark {
    const list = this.getBookmarks();
    const newEntry: SavedBookmark = {
      ...bookmark,
      id: 'bm-' + Date.now(),
      savedAt: new Date().toISOString()
    };
    const updated = [newEntry, ...list];
    try {
      localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(updated));
    } catch (e) {
      console.warn('Storage limit reached:', e);
    }
    return newEntry;
  },

  removeBookmark(id: string) {
    const list = this.getBookmarks().filter(b => b.id !== id);
    try {
      localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(list));
    } catch (e) {
      console.warn('Failed to update bookmarks:', e);
    }
    return list;
  },

  clearAllBookmarks() {
    try {
      localStorage.removeItem(STORAGE_KEY_BOOKMARKS);
    } catch (e) {
      console.warn('Failed to clear bookmarks:', e);
    }
  },

  getRecentSearches(): string[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY_SEARCH_HISTORY);
      if (!data) return ['Baramati to Pune', 'Satara to Kolhapur', 'Indapur to Hadapsar'];
      return JSON.parse(data);
    } catch {
      return [];
    }
  },

  addRecentSearch(term: string) {
    if (!term || !term.trim()) return;
    const clean = term.trim();
    const list = this.getRecentSearches().filter(s => s.toLowerCase() !== clean.toLowerCase());
    const updated = [clean, ...list].slice(0, 8);
    try {
      localStorage.setItem(STORAGE_KEY_SEARCH_HISTORY, JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save search history:', e);
    }
  },

  clearAllSearchHistory() {
    try {
      localStorage.removeItem(STORAGE_KEY_SEARCH_HISTORY);
    } catch (e) {
      console.warn('Failed to clear search history:', e);
    }
  }
};
