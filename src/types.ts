export type Role = 'Volunteer' | 'NGO' | 'Citizen' | 'Admin';

export type RequestCategory = 'Food' | 'Shelter' | 'Medicine' | 'Water' | 'Clothing' | 'Other';

export type UrgencyLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type RequestStatus = 'Open' | 'Matching' | 'Assigned' | 'In Progress' | 'Completed';

export interface Location {
  lat: number;
  lng: number;
  address: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  location?: Location;
  avatar?: string;
}

export interface Volunteer extends User {
  role: 'Volunteer';
  skills: string[];
  availability: 'Available' | 'Busy' | 'Offline';
  verified: boolean;
}

export interface NGO extends User {
  role: 'NGO';
  organizationName: string;
  focusAreas: RequestCategory[];
  activeMissions: string[];
}

export interface AidRequest {
  id: string;
  title: string;
  description: string;
  category: RequestCategory;
  urgency: UrgencyLevel;
  status: RequestStatus;
  location: Location;
  requesterId: string;
  requesterName: string;
  createdAt: string;
  assignedVolunteerId?: string;
  assignedNgoId?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
  link?: string;
}

export interface MatchScore {
  volunteerId: string;
  score: number;
  distanceKm: number;
  skillMatch: string[];
}

export interface ResourceItem {
  id: string;
  name: string;
  category: RequestCategory;
  availableCount: number;
  location: Location;
  distanceKm: number;
  description?: string;
  image?: string;
}
