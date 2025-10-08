export interface BrandDto {
  code: string;
  name: string;
}

export interface LocationDto {
  locationCode: string;
  name: string;
  city: string;
}

export interface UnavailableItemDto {
  itemCode: string;
  itemName: string;
  reason: string;
  reportedAt: string;
  locationCode: string;
  locationName: string;
  city: string;
}

