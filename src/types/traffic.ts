export interface CountryTraffic {
  country: string;
  trafficCount?: number;
  total_vehicles?: string;
  avg_speed?: string;
  congestion_level?: string;
}

export interface VehicleDistribution {
  vehicleType: string;
  count: number;
}

export interface TrafficData {
  countryWiseTraffic: CountryTraffic[];
  vehicleDistribution: VehicleDistribution[];
} 