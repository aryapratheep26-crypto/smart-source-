import { AidRequest, Volunteer, NGO, Notification, Location, MatchScore, UrgencyLevel, RequestCategory, ResourceItem } from "../types";
import { formatDistanceToNow, subHours, subDays } from "date-fns";

// Simulated base location (e.g., Downtown area)
const BASE_LOCATION: Location = { lat: 40.7128, lng: -74.0060, address: "Central Hub" };

export const MOCK_RESOURCES: ResourceItem[] = [
  {
    id: "res1",
    name: "Food Packets",
    category: "Food",
    availableCount: 20,
    location: { lat: 40.7128, lng: -74.0060, address: "Indore, MP" },
    distanceKm: 2.4,
    description: "Standard nutrition packets for families."
  },
  {
    id: "res2",
    name: "Blankets",
    category: "Shelter",
    availableCount: 15,
    location: { lat: 40.7128, lng: -74.0060, address: "Indore, MP" },
    distanceKm: 3.1,
    description: "Warm wool blankets for winter."
  },
  {
    id: "res3",
    name: "Bottled Water",
    category: "Water",
    availableCount: 50,
    location: { lat: 40.7128, lng: -74.0060, address: "Indore, MP" },
    distanceKm: 2.2,
    description: "1L drinking water bottles."
  },
  {
    id: "res4",
    name: "Medical Kits",
    category: "Medicine",
    availableCount: 10,
    location: { lat: 40.7128, lng: -74.0060, address: "Indore, MP" },
    distanceKm: 4.3,
    description: "First-aid essentials and common medicines."
  }
];

export const MOCK_VOLUNTEERS: Volunteer[] = [
  {
    id: "v1",
    name: "Alex Johnson",
    email: "alex@example.com",
    role: "Volunteer",
    skills: ["First Aid", "Driving", "Cooking"],
    availability: "Available",
    verified: true,
    location: { lat: 40.73061, lng: -73.935242, address: "Queens, NY" },
    avatar: "https://i.pravatar.cc/150?u=v1"
  },
  {
    id: "v2",
    name: "Sarah Miller",
    email: "sarah@example.com",
    role: "Volunteer",
    skills: ["Nursing", "Medicine", "Languages"],
    availability: "Available",
    verified: true,
    location: { lat: 40.748817, lng: -73.985428, address: "Manhattan, NY" },
    avatar: "https://i.pravatar.cc/150?u=v2"
  },
  {
    id: "v3",
    name: "Michael Chen",
    email: "michael@example.com",
    role: "Volunteer",
    skills: ["Logistics", "Heavy Lifting"],
    availability: "Busy",
    verified: true,
    location: { lat: 40.678178, lng: -73.944158, address: "Brooklyn, NY" },
    avatar: "https://i.pravatar.cc/150?u=v3"
  }
];

export const MOCK_NGOS: NGO[] = [
  {
    id: "ngo1",
    name: "Global Relief",
    email: "contact@globalrelief.org",
    role: "NGO",
    organizationName: "Global Relief Network",
    focusAreas: ["Food", "Water", "Shelter"],
    activeMissions: ["Clean Water Initiative", "Winter Shelter Program"],
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=GR"
  },
  {
    id: "ngo2",
    name: "MedAction",
    email: "info@medaction.net",
    role: "NGO",
    organizationName: "Medical Emergency Action",
    focusAreas: ["Medicine"],
    activeMissions: ["Mobile Clinic A", "Vaccination Drive"],
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=MA"
  }
];

export const INITIAL_REQUESTS: AidRequest[] = [
  {
    id: "req1",
    title: "Urgent Food Need at Community Center",
    description: "Need 50 meals for displaced families in the local area.",
    category: "Food",
    urgency: "High",
    status: "Open",
    location: { lat: 40.7128, lng: -74.0060, address: "Lower Manhattan" },
    requesterId: "u1",
    requesterName: "Community Hub",
    createdAt: subHours(new Date(), 2).toISOString()
  },
  {
    id: "req2",
    title: "Medical Supplies for Elder Home",
    description: "Bandages, insulin, and standard first-aid kits needed.",
    category: "Medicine",
    urgency: "Critical",
    status: "Matching",
    location: { lat: 40.7589, lng: -73.9851, address: "Times Square Area" },
    requesterId: "u2",
    requesterName: "Grace Manor",
    createdAt: subHours(new Date(), 1).toISOString()
  },
  {
    id: "req3",
    title: "Blankets and Warm Clothing",
    description: "Sudden temperature drop, several families outside needing warmth.",
    category: "Clothing",
    urgency: "High",
    status: "Open",
    location: { lat: 40.6782, lng: -73.9442, address: "Brooklyn" },
    requesterId: "u3",
    requesterName: "Local Shelter",
    createdAt: subDays(new Date(), 1).toISOString()
  }
];

// Matching Logic Simulation
export function findBestMatches(request: AidRequest, volunteers: Volunteer[]): MatchScore[] {
  return volunteers
    .filter(v => v.availability === 'Available')
    .map(v => {
      // Haversine-ish distance
      const distance = Math.sqrt(
        Math.pow(v.location!.lat - request.location.lat, 2) + 
        Math.pow(v.location!.lng - request.location.lng, 2)
      ) * 111; // 1 degree lat approx 111km

      // Skill matching
      const skillsRequiredMap: Record<RequestCategory, string[]> = {
        Food: ["Cooking", "Driving", "Logistics"],
        Medicine: ["Nursing", "Medicine", "First Aid"],
        Shelter: ["Heavy Lifting", "Construction"],
        Water: ["Plumbing", "Logistics"],
        Clothing: ["Logistics"],
        Other: []
      };

      const requiredSkills = skillsRequiredMap[request.category] || [];
      const skillMatch = v.skills.filter(s => requiredSkills.includes(s));
      
      let score = 100;
      score -= distance * 5; // -5 points per km
      score += skillMatch.length * 20; // +20 points per skill match
      if (request.urgency === 'Critical') score += 50;

      return {
        volunteerId: v.id,
        score: Math.max(0, Math.round(score)),
        distanceKm: Math.round(distance * 10) / 10,
        skillMatch
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

export function generateNotification(userId: string, title: string, message: string, type: Notification['type'] = 'info'): Notification {
  return {
    id: Math.random().toString(36).substr(2, 9),
    userId,
    title,
    message,
    type,
    isRead: false,
    createdAt: new Date().toISOString()
  };
}
