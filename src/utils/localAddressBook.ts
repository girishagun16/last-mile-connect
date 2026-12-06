import { SavedAddress } from '../types';

const STORAGE_KEY = 'lmc_saved_addresses_v1';

export const DEFAULT_SAVED_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr_1',
    label: 'Bhigwan Farm (Onion & Pomegranate)',
    type: 'pickup',
    districtId: 'pune',
    talukaId: 'indapur',
    villageOrCity: 'Bhigwan',
    addressLine: 'Gat No. 142, Near Bhigwan Sub-Mandi Yard',
    contactName: 'Ramesh Patil',
    contactPhone: '+91 98220 12345',
    hubId: 'hub_pune_02',
    createdAt: new Date().toISOString()
  },
  {
    id: 'addr_2',
    label: 'Gultekdi APMC Market Yard Shed 4',
    type: 'delivery',
    districtId: 'pune',
    talukaId: 'haveli',
    villageOrCity: 'Gultekdi Market Yard',
    addressLine: 'Fruit & Vegetable Commission Agent Gate 2, Gala 44',
    contactName: 'Wholesale Buyer Shinde',
    contactPhone: '+91 98221 55667',
    hubId: 'hub_pune_03',
    createdAt: new Date().toISOString()
  },
  {
    id: 'addr_3',
    label: 'Lasalgaon Onion Mandi Yard',
    type: 'delivery',
    districtId: 'nashik',
    talukaId: 'niphad',
    villageOrCity: 'Lasalgaon',
    addressLine: 'Main Onion Auction Platform No. 2',
    contactName: 'Kailas Borse (Trader)',
    contactPhone: '+91 94220 98765',
    hubId: 'hub_nashik_01',
    createdAt: new Date().toISOString()
  },
  {
    id: 'addr_4',
    label: 'Baramati Grape Pre-Cooling Center',
    type: 'pickup',
    districtId: 'pune',
    talukaId: 'baramati',
    villageOrCity: 'Malegaon Budruk',
    addressLine: 'Agro Export Packhouse, MIDC Road',
    contactName: 'Sachin Gaikwad',
    contactPhone: '+91 98224 55110',
    hubId: 'hub_pune_01',
    createdAt: new Date().toISOString()
  }
];

export const localAddressBook = {
  getAddresses(): SavedAddress[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SAVED_ADDRESSES));
        return DEFAULT_SAVED_ADDRESSES;
      }
      return JSON.parse(raw);
    } catch {
      return DEFAULT_SAVED_ADDRESSES;
    }
  },

  saveAddress(addr: Omit<SavedAddress, 'id' | 'createdAt'>): SavedAddress {
    const list = this.getAddresses();
    const newAddr: SavedAddress = {
      ...addr,
      id: `addr_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    list.unshift(newAddr);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('Failed to save address to localStorage', e);
    }
    return newAddr;
  },

  deleteAddress(id: string): void {
    const list = this.getAddresses().filter(a => a.id !== id);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('Failed to delete address', e);
    }
  }
};
