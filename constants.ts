
import { HouseName, UserRole, User } from './types';

export const HOUSE_CONFIG: Record<HouseName, { color: string; bg: string; border: string }> = {
  Summer: { color: '#EAB308', bg: 'bg-yellow-500', border: 'border-yellow-600' },
  Winter: { color: '#1E3A8A', bg: 'bg-blue-900', border: 'border-blue-950' },
  Spring: { color: '#15803D', bg: 'bg-green-700', border: 'border-green-800' },
  Autumn: { color: '#B91C1C', bg: 'bg-red-700', border: 'border-red-800' },
};

export const DEFAULT_POINTS = {
  1: 7,
  2: 5,
  3: 3,
  4: 1
};

export const INITIAL_ADMIN: User = {
  id: 'admin-001',
  username: 'admin',
  name: 'System Admin',
  email: 'admin@adiswathba.com',
  role: UserRole.ADMIN,
  passwordHash: '1234', // In production, use real hashing
  mustChangePassword: true
};
