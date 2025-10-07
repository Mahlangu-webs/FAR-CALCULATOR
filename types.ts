export interface RouteDetails {
  distance: number;
  description: string;
  travelTime: string;
}

export interface TripHistoryItem extends RouteDetails {
  id: number;
  pickup: string;
  dropoff: string;
  price: number;
}