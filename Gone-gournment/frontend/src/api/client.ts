import axios from 'axios';
import { BrandDto, LocationDto, UnavailableItemDto } from './types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const http = axios.create({
  baseURL: BASE_URL,
  timeout: 15000
});

export async function fetchBrands(): Promise<BrandDto[]> {
  const { data } = await http.get<BrandDto[]>('/api/brands');
  return data;
}

export async function fetchCities(brandCode: string): Promise<string[]> {
  const { data } = await http.get<string[]>(`/api/brands/${encodeURIComponent(brandCode)}/cities`);
  return data;
}

export async function fetchLocations(brandCode: string, city?: string): Promise<LocationDto[]> {
  const params = city ? `?city=${encodeURIComponent(city)}` : '';
  const { data } = await http.get<LocationDto[]>(`/api/brands/${encodeURIComponent(brandCode)}/locations${params}`);
  return data;
}

export async function fetchUnavailableByCity(brandCode: string, city: string): Promise<UnavailableItemDto[]> {
  const { data } = await http.get<UnavailableItemDto[]>(`/api/unavailable/${encodeURIComponent(brandCode)}/city/${encodeURIComponent(city)}`);
  return data;
}

export async function fetchUnavailableByLocation(brandCode: string, locationCode: string): Promise<UnavailableItemDto[]> {
  const { data } = await http.get<UnavailableItemDto[]>(`/api/unavailable/${encodeURIComponent(brandCode)}/location/${encodeURIComponent(locationCode)}`);
  return data;
}

export async function fetchUnavailableBulk(brandCode: string, locationCodes: string[]): Promise<UnavailableItemDto[]> {
  const { data } = await http.post<UnavailableItemDto[]>(`/api/unavailable/${encodeURIComponent(brandCode)}/bulk`, { locationCodes });
  return data;
}

