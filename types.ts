
export type HouseName = 'Summer' | 'Winter' | 'Spring' | 'Autumn';

export enum UserRole {
  ADMIN = 'Admin',
  STAFF = 'Staff'
}

export enum EventType {
  TRACK = 'Track',
  FIELD = 'Field',
  RELAY = 'Relay'
}

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  role: UserRole;
  passwordHash: string;
  mustChangePassword?: boolean;
}

export interface Student {
  grNo: string;
  name: string;
  grade: string;
  house: HouseName;
}

export interface Event {
  id: string;
  name: string;
  type: EventType;
  date: string;
  time: string;
  category: string;
  maxParticipants: number;
  isCompleted: boolean;
}

export interface Result {
  id: string;
  eventId: string;
  studentGrNo: string;
  studentName: string;
  house: HouseName;
  position: number;
  score: string;
  points: number;
}

export interface HouseStats {
  name: HouseName;
  points: number;
  rank: number;
  color: string;
}

export interface AppState {
  users: User[];
  students: Student[];
  events: Event[];
  results: Result[];
  currentUser: User | null;
}
