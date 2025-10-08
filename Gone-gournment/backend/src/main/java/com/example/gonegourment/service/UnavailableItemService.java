package com.example.gonegourment.service;

import com.example.gonegourment.dto.UnavailableItemDto;

import java.util.List;

public interface UnavailableItemService {
    List<UnavailableItemDto> findByBrandAndLocation(String brandCode, String locationCode);
    List<UnavailableItemDto> findByBrandAndLocations(String brandCode, List<String> locationCodes);
    List<UnavailableItemDto> findByBrandAndCity(String brandCode, String city);
}

